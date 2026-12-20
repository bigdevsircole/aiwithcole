import {z} from 'zod'
const ref=z.string().uuid()
const checkout=z.object({token:z.string().min(30).max(8192),challenge:z.string().min(1).max(2048)}).strict()
const claim=z.object({reference:ref}).strict()
const enc=new TextEncoder()
const hash=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s))),v=>v.toString(16).padStart(2,'0')).join('')
const reply=(status,body={error:'Request could not be completed'})=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}})
async function call(url,options){
 const r=await fetch(url,{...options,redirect:'manual',signal:AbortSignal.timeout(8000)})
 if(!r.ok)throw Error('provider unavailable')
 return r.json()
}
const post=(url,data)=>call(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
const pay=(e,path,data)=>call('https://api.paystack.co/transaction/'+path,{
 headers:{Authorization:'Bearer '+e.PAYSTACK_SECRET,'Content-Type':'application/json'},
 ...(data?{method:'POST',body:JSON.stringify(data)}:{})})
const sql=(e,q,...args)=>e.DB.prepare(q).bind(...args)
function amountMatches(price,d){
 if(!Number.isSafeInteger(price)||price<=0||!Number.isSafeInteger(d.amount))return false
 if(d.requested_amount!=null&&d.requested_amount!==price)return false
 if(d.amount===price)return true
 // Accept customer-paid Paystack fees only when every kobo reconciles.
 return d.requested_amount===price && Number.isSafeInteger(d.fees) && d.fees>0 &&
  d.amount-price===d.fees && Array.isArray(d.fees_breakdown) && d.fees_breakdown.length===1 &&
  d.fees_breakdown[0]?.type==='paystack' && d.fees_breakdown[0].amount===d.fees
}
export function matches(o,d){
 return d?.status==='success' && d.domain===o.mode && d.reference===o.ref && amountMatches(o.amount,d) && d.currency==='NGN' && Number.isSafeInteger(d.id) && d.id>0
}
async function verify(e,o){
 if(o.state!=='pending')return o
 const r=await pay(e,'verify/'+o.ref)
 if(!r.status||!matches(o,r.data)||await hash(r.data.customer.email.toLowerCase())!==o.email_hash)return null
 await sql(e,"UPDATE orders SET state='paid', tx=? WHERE ref=? AND state='pending'",String(r.data.id),o.ref).run()
 return sql(e,'SELECT * FROM orders WHERE ref=?',o.ref).first()
}
export async function signed(secret,raw,sig){
 if(!/^[a-f0-9]{128}$/i.test(sig||''))return false
 const k=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-512'},false,['verify'])
 return crypto.subtle.verify('HMAC',k,Uint8Array.from(sig.match(/../g),x=>parseInt(x,16)),enc.encode(raw))
}
export async function verifyWebhook(e,raw,headers){
 const secret=e.PAYSTACK_WEBHOOK_SECRET
 if(!secret)return signed(e.PAYSTACK_SECRET,raw,headers.get('x-paystack-signature'))
 if(!secret.startsWith('whsec_'))return false
 const fields=(headers.get('paystack-signature')||'').split(',').map(v=>v.trim())
 const times=fields.filter(v=>/^t=[0-9]{10}$/.test(v))
 if(times.length!==1)return false
 const timestamp=times[0].slice(2)
 if(Math.abs(Math.floor(Date.now()/1000)-Number(timestamp))>300)return false
 for(const field of fields){
  const match=/^v1=[^:,]+:([a-f0-9]{128})$/i.exec(field)
  if(match&&await signed(secret,timestamp+'.'+raw,match[1]))return true
 }
 return false
}
async function handle(r,e){
 const u=new URL(r.url), path=u.pathname
 if(u.origin!==e.ORIGIN)return reply(403)
 if(path==='/api/health'&&r.method==='GET'){
  await e.DB.prepare('SELECT ref FROM orders LIMIT 1').first()
  return reply(200,{ok:true,checkoutReady:Boolean(e.PAYSTACK_SECRET?.startsWith('sk_'+e.MODE+'_') && e.TURNSTILE_SECRET && e.FIREBASE_API_KEY && e.TELEGRAM_TOKEN && (e.MODE==='test'?e.TEST_CHAT_ID:e.TELEGRAM_CHAT_ID) && e.TEST_CHAT_ID!==e.TELEGRAM_CHAT_ID),test:e.MODE==='test'})
 }
 if(!['/api/checkout','/api/claim-access','/api/paystack'].includes(path))return reply(404)
 if(r.method!=='POST')return reply(405)
 if(!/^application\/json(?:;|$)/i.test(r.headers.get('content-type')||''))return reply(415)
 if(!['test','live'].includes(e.MODE)||!e.PAYSTACK_SECRET?.startsWith('sk_'+e.MODE+'_'))return reply(503)
 const hook=path==='/api/paystack'
 if(!hook&&r.headers.get('Origin')!==e.ORIGIN)return reply(403)
 const max=hook?131072:12288
 if(Number(r.headers.get('content-length'))>max||!r.body)return reply(413)
 const reader=r.body.getReader(),decoder=new TextDecoder()
 let raw='',size=0
 while(true){
  const {value,done}=await reader.read()
  if(done)break
  if((size+=value.length)>max)return reply(413)
  raw+=decoder.decode(value,{stream:true})
 }
 raw+=decoder.decode()
 if(hook&&!await verifyWebhook(e,raw,r.headers))return reply(401)
 let data
 try{data=JSON.parse(raw)}catch{return reply(400)}
 if(hook){
  if(data?.event==='charge.success'&&ref.safeParse(data.data?.reference).success){
   const o=await sql(e,'SELECT * FROM orders WHERE ref=? AND mode=?',data.data.reference,e.MODE).first()
   if(o&&!await verify(e,o))return reply(503)
  }
  return reply(200,{ok:true})
 }
 const chat=e.MODE==='test'?e.TEST_CHAT_ID:e.TELEGRAM_CHAT_ID
 if(!e.TELEGRAM_TOKEN||!chat||e.TEST_CHAT_ID===e.TELEGRAM_CHAT_ID)return reply(503)
 const start=path==='/api/checkout'
 if(!(start?checkout:claim).safeParse(data).success)return reply(400)
 const minute=Math.floor(Date.now()/60000)
 const bucket=await hash(path+':'+minute+':'+r.headers.get('CF-Connecting-IP'))
 const limit=start?5:20
 const rate=await sql(e,'INSERT INTO limits VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 WHERE hits<? RETURNING hits',bucket,(minute+1)*60,limit).first()
 if(!rate)return reply(429)
 if(start){
  const check=await post('https://challenges.cloudflare.com/turnstile/v0/siteverify',{secret:e.TURNSTILE_SECRET,response:data.challenge})
  if(!check.success||check.hostname!==u.hostname||check.action!=='checkout')return reply(403)
  const user=(await post('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key='+encodeURIComponent(e.FIREBASE_API_KEY),{idToken:data.token})).users?.[0]
  if(!user?.emailVerified||user.disabled||!user.localId||!z.string().email().safeParse(user.email).success)return reply(401)
  const email=user.email.toLowerCase(),id=crypto.randomUUID(),session=crypto.randomUUID()
  const old=await sql(e,"SELECT * FROM orders WHERE uid=? AND mode=? AND state!='pending' LIMIT 1",user.localId,e.MODE).first()
  const cookie='__Host-cole='+session+'; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age=86400'
  if(old){
   await sql(e,'UPDATE orders SET session_hash=? WHERE ref=?',await hash(session),old.ref).run()
  }else{
   await sql(e,'INSERT INTO orders(ref,uid,email_hash,session_hash,amount,mode) VALUES(?,?,?,?,500000,?)',id,user.localId,await hash(email),await hash(session),e.MODE).run()
  }
  const url=old?e.ORIGIN+'/success?reference='+old.ref:(await pay(e,'initialize',{email,amount:500000,currency:'NGN',reference:id,callback_url:e.ORIGIN+'/success'})).data.authorization_url
  if(!old&&new URL(url).origin!=='https://checkout.paystack.com')return reply(502)
  const res=reply(200,{url});res.headers.set('Set-Cookie',cookie);return res
 }
 const session=r.headers.get('Cookie')?.match(/(?:^|;\s*)__Host-cole=([a-f0-9-]{36})(?:;|$)/)?.[1]
 if(!session)return reply(403)
 const row=await sql(e,'SELECT * FROM orders WHERE ref=? AND session_hash=? AND mode=?',data.reference,await hash(session),e.MODE).first()
 if(!row)return reply(403)
 const o=await verify(e,row)
 if(!o)return reply(409,{error:'payment_check'})
 const now=Math.floor(Date.now()/1000)
 if(o.state==='issued'&&o.expires>now)return reply(200,{inviteLink:o.invite})
 if(o.state!=='paid')return reply(409)
 
 const lock=await sql(e,"UPDATE orders SET state='issuing' WHERE ref=? AND state='paid' RETURNING ref",o.ref).first()
 if(!lock)return reply(409)
 try{
  const result=await post('https://api.telegram.org/bot'+e.TELEGRAM_TOKEN+'/createChatInviteLink',{chat_id:chat,member_limit:1,expire_date:now+3600})
  const link=result.result?.invite_link
  if(!result.ok||!link?.startsWith('https://t.me/'))throw Error()
  await sql(e,"UPDATE orders SET state='issued',invite=?,expires=? WHERE ref=?",link,now+3600,o.ref).run()
  return reply(200,{inviteLink:link})
 }catch{
  await sql(e,"UPDATE orders SET state='review' WHERE ref=?",o.ref).run()
  return reply(503)
 }
}
export default {
 async fetch(r,e){
  try{return await handle(r,e)}catch{console.error('API service error');return reply(503)}
 },
 async scheduled(_,e){
  await e.DB.batch(["DELETE FROM limits WHERE until<unixepoch()","UPDATE orders SET invite=NULL WHERE expires<unixepoch() AND invite IS NOT NULL","DELETE FROM orders WHERE state='pending' AND created<unixepoch()-2592000"].map(q=>e.DB.prepare(q)))
 }
}



