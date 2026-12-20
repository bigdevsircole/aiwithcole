"use client";
import { useState, useEffect } from "react";
import Script from "next/script";
import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, inMemoryPersistence, setPersistence } from "firebase/auth";

type Widget = {render:(target:string,options:object)=>string;reset:()=>void};
function widget(){return (window as unknown as Window & {turnstile:Widget}).turnstile}
export default function Checkout(){
 const [token,setToken]=useState("");
 const [challenge,setChallenge]=useState("");
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const [status,setStatus]=useState<{checkoutReady:boolean;test:boolean}|null>(null);
 useEffect(()=>{fetch("/api/health",{cache:"no-store"}).then(r=>r.json()).then(setStatus).catch(()=>setStatus({checkoutReady:false,test:true}))},[]);
 const key=process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
 async function login(){
  setBusy(true);setMessage("");
  try{
   const app=getApps()[0]||initializeApp({apiKey:process.env.NEXT_PUBLIC_FIREBASE_API_KEY,authDomain:process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,projectId:process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,appId:process.env.NEXT_PUBLIC_FIREBASE_APP_ID});
   const auth=getAuth(app);
   await setPersistence(auth,inMemoryPersistence);
   const result=await signInWithPopup(auth,new GoogleAuthProvider());
   setToken(await result.user.getIdToken());
   setMessage("Signed in as "+result.user.email);
  }catch{setMessage("Sign-in failed. Allow pop-ups and try again.")}
  finally{setBusy(false)}
 }
 async function pay(){
  setBusy(true);
  try{
   const res=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token,challenge})});
   if(!res.ok)throw Error();
   const {url}=await res.json();
   location.assign(url);
  }catch{setBusy(false);setChallenge("");widget().reset();setMessage("Checkout unavailable. If charged, contact Cole before trying again.")}
 }
 return <main className="min-h-screen grid place-items-center bg-[#F5EFE4] text-[#3A2419] px-4">
 <div className="max-w-md w-full space-y-6 py-12">
 <a href="/" className="font-mono text-sm">← AI WITH COLE</a>
 <h1 className="font-bebas text-6xl mt-8">AI Filmmaking Masterclass</h1>
 <p>Total payable: ₦5,000 · Lifetime access</p><p>No additional Paystack fee at checkout.</p>
 <p>Use your Google account to link your purchase. We share your email with Paystack for checkout. Return in this browser to collect your private Telegram invite.</p>
 {!status?.checkoutReady?<p role="status">{status?"Paystack checkout is temporarily unavailable. You can sign in, but no payment will be taken.":"Checking payment availability…"}</p>:status.test?<p>Test checkout only. Do not enter real card details.</p>:null}
 {key?<><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={()=>{if(!document.querySelector("#check iframe"))widget().render("#check",{sitekey:key,action:"checkout",callback:setChallenge,"expired-callback":()=>setChallenge("")})}}/>
 <div id="check"/>
 <button className="bg-[#E3342A] text-white w-full py-4 font-bold disabled:opacity-50" disabled={busy||Boolean(token&&(!challenge||!status?.checkoutReady))} onClick={token?pay:login}>{busy?"Please wait…":token?status?.checkoutReady?"Continue to Paystack or recover access":"Checkout unavailable":"Sign in with Google"}</button></>:<p>Checkout is awaiting configuration.</p>}
 <p role="status">{message}</p>
 <a className="underline" href="https://wa.me/2348180402086">Need help? Contact Cole</a>
 </div></main>
}




