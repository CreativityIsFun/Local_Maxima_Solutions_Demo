import {sign} from '../_otp.js';
// Placeholder form: replace with your real fields
const FORM=`<h1>Healthcare enquiry</h1><p>Demo form. Do not enter real patient data.</p>
<form onsubmit="event.preventDefault();this.innerHTML='Demo only: nothing was saved.'">
<label>Organisation<input required></label><label>Contact person<input required></label>
<label>Process you want to automate<textarea rows="4"></textarea></label><button>Submit enquiry</button></form>`;
export async function onRequestPost({request,env}){
  const {token='',code=''}=await request.json();
  const [exp,sig]=token.split('.');
  if(Date.now()>Number(exp)) return Response.json({error:'OTP expired. Reload and request a new one.'});
  if(sig!==await sign(env.OTP_SECRET,code.trim()+exp)) return Response.json({error:'That OTP does not match.'});
  return Response.json({html:FORM});
}
