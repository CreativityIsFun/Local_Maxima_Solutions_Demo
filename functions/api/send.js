import {sign} from '../_otp.js';
const OWNER='localmaximasolutions@gmail.com', ALLOWED=[OWNER,'+917795475638'];
export async function onRequestPost({request,env}){
  const {contact=''}=await request.json();
  if(!ALLOWED.includes(contact.replace(/\s/g,'').toLowerCase())) return Response.json({error:'This email or number is not registered.'});
  if(!env.OTP_SECRET) return Response.json({error:'OTP_SECRET is not set.'});
  const code=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,'0');
  const exp=Date.now()+300000;
  const r=await fetch('https://api.resend.com/emails',{method:'POST',
    headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},
    body:JSON.stringify({from:'onboarding@resend.dev',to:OWNER,subject:'Your Local Maxima OTP',text:`Your OTP is ${code}. It expires in 5 minutes.`})});
  if(!r.ok) return Response.json({error:'The OTP email could not be sent. Check the Resend API key.'});
  return Response.json({token:`${exp}.${await sign(env.OTP_SECRET,code+exp)}`});
}
