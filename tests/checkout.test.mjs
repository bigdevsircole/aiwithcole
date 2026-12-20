import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {createHmac} from 'node:crypto'
import worker,{matches,signed,verifyWebhook} from '../backend/worker.mjs'
test('payment checks',()=>{
 const o={ref:'ref',mode:'live',amount:500000}
 const d={reference:'ref',id:9,domain:'live',status:'success',amount:500000,currency:'NGN'}
 assert.ok(matches(o,d))
 for(const diff of [{amount:10},{currency:'USD'},{domain:'test'},{status:'pending'},{reference:'other'}])assert.equal(matches(o,{...d,...diff}),false)
})
test('webhook signatures',async()=>{
 const sig=createHmac('sha512','sample').update('ok').digest('hex')
 assert.ok(await signed('sample','ok',sig))
 assert.equal(await signed('sample','changed',sig),false)
})
test('mock checkout, webhook and recovery',async t=>{
 const db=new DatabaseSync(':memory:')
 db.exec(readFileSync('migrations/0001.sql','utf8'))
 const e={MODE:'test',ORIGIN:'https://example.org',PAYSTACK_SECRET:'sk_test_sample',TELEGRAM_TOKEN:'mock',TEST_CHAT_ID:'mock',DB:{prepare(q){
 const st=db.prepare(q)
 return {bind:(...args)=>({first:()=>st.get(...args),run:()=>st.run(...args)})}
 }}}
 let id,invites=0
 const email='student@example.org'
 t.mock.method(globalThis,'fetch',async(url,opt)=>{
 const body=JSON.parse(opt.body||'{}')
 if(url.includes('siteverify'))return Response.json({success:true,hostname:'example.org',action:'checkout'})
 if(url.includes('accounts:lookup'))return Response.json({users:[{email,emailVerified:true,localId:'one'}]})
 if(url.endsWith('/initialize')){id=body.reference;return Response.json({data:{authorization_url:'https://checkout.paystack.com/demo'}})}
 if(url.endsWith('/verify/'+id))return Response.json({status:true,data:{status:'success',id:1,amount:500000,domain:'test',reference:id,currency:'NGN',customer:{email}}})
 if(url.includes('createChatInviteLink')){invites++;return Response.json({ok:true,result:{invite_link:'https://t.me/mock'}})}
 throw Error('unexpected')
 })
 const send=(path,data,cookie='',sig='')=>worker.fetch(new Request(e.ORIGIN+'/api/'+path,{method:'POST',headers:{origin:e.ORIGIN,'content-type':'application/json',cookie,'x-paystack-signature':sig},body:JSON.stringify(data)}),e)
 const input={token:'x'.repeat(50),challenge:'mock'}
 assert.equal((await send('checkout',{...input,amount:1})).status,400)
 const response=await send('checkout',input)
 assert.equal(response.status,200)
 const cookie=response.headers.get('set-cookie').split(';')[0]
 const claim={reference:id}
 assert.equal((await send('claim-access',claim)).status,403)
 const event={event:'charge.success',data:claim}
 assert.equal((await send('paystack',event)).status,401)
 const sig=createHmac('sha512',e.PAYSTACK_SECRET).update(JSON.stringify(event)).digest('hex')
 assert.equal((await send('paystack',event,'',sig)).status,200)
 for(let i=0;i<2;i++)assert.equal((await (await send('claim-access',claim,cookie)).json()).inviteLink,'https://t.me/mock')
 assert.equal(invites,1)
 assert.match((await (await send('checkout',input)).json()).url,/success/)
 for(let i=0;i<3;i++)await send('checkout',input)
 assert.equal((await send('checkout',input)).status,429)
 db.close()
})

test('timestamped webhook, rotation, stale delivery and no downgrade',async()=>{
 const e={PAYSTACK_WEBHOOK_SECRET:'whsec_fixture',PAYSTACK_SECRET:'sample'}
 const raw='{"event":"charge.success"}'
 const now=Math.floor(Date.now()/1000)
 function headers(t){
  const sig=createHmac('sha512',e.PAYSTACK_WEBHOOK_SECRET).update(t+'.'+raw).digest('hex')
  return new Headers({'Paystack-Signature':'t='+t+',v1=whk_old:bad,v1=whk_new:'+sig,'x-paystack-signature':createHmac('sha512','sample').update(raw).digest('hex')})
 }
 assert.equal(await verifyWebhook(e,raw,headers(now)),true)
 assert.equal(await verifyWebhook(e,raw,headers(now-360)),false)
 assert.equal(await verifyWebhook(e,raw+' ',headers(now)),false)
 assert.equal(await verifyWebhook(e,raw,headers(now+360)),false)
})
test('customer-paid fees must fully reconcile to the exact course price',()=>{
 const o={amount:500000,ref:'order',mode:'live'}
 const d={status:'success',domain:'live',reference:'order',currency:'NGN',id:5,amount:517767,requested_amount:500000,fees:17767,fees_breakdown:[{type:'paystack',amount:17767}]}
 assert.equal(matches(o,d),true)
 for(const delta of [{amount:499999},{amount:517768},{fees:0},{requested_amount:undefined},{requested_amount:499000},{fees_breakdown:[]},{fees_breakdown:[{type:'other',amount:17767}]},{amount:500000,requested_amount:480000}]){
 assert.equal(matches(o,{...d,...delta}),false)
 }
})
