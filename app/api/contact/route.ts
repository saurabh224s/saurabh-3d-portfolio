import { NextResponse } from "next/server";
import { z } from "zod";
const schema=z.object({name:z.string().trim().min(2).max(80),email:z.string().email().max(254),message:z.string().trim().min(10).max(4000)});
export async function POST(request:Request){
 try{
  const parsed=schema.safeParse(await request.json());
  if(!parsed.success)return NextResponse.json({error:"Please check your details and try again."},{status:400});
  const {name,email,message}=parsed.data;
  const key=process.env.RESEND_API_KEY, to=process.env.CONTACT_EMAIL, from=process.env.RESEND_FROM_EMAIL;
  if(!key||!to||!from)return NextResponse.json({error:"Contact delivery is not configured yet. Please email saurabh224s@gmail.com directly."},{status:503});
  const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({from,to,reply_to:email,subject:`Portfolio message from ${name}`,text:`Name: ${name}\nEmail: ${email}\n\n${message}`})});
  if(!response.ok)return NextResponse.json({error:"Message delivery failed. Please try again or email me directly."},{status:502});
  return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:"Invalid request. Please try again."},{status:400});}
}
