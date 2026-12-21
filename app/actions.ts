'use server';
import { redirect } from 'next/navigation';
import { saveEnquiry,updateStatus } from '@/lib/enquiries';
import { cookies } from 'next/headers';
import crypto from 'crypto';
const clean=(v:FormDataEntryValue|null)=>typeof v==='string'?v.trim():'';
export async function submitEnquiry(form:FormData){const name=clean(form.get('name')),email=clean(form.get('email')),phone=clean(form.get('phone')),details=clean(form.get('details'));if(name.length<2||!email.includes('@')||phone.length<7||details.length<10)redirect('/request-quote?error=1');const item=await saveEnquiry({name,email,phone,details,company:clean(form.get('company')),product:clean(form.get('product')),type:clean(form.get('type'))||'Quotation'});redirect(`/request-quote?success=${item.id}`)}
const token=()=>crypto.createHmac('sha256',process.env.SESSION_SECRET||'development-only-change-me').update('stec-admin').digest('hex');
export async function login(form:FormData){if(clean(form.get('password'))===process.env.ADMIN_PASSWORD&&process.env.ADMIN_PASSWORD){(await cookies()).set('stec_admin',token(),{httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',maxAge:28800,path:'/'});redirect('/admin')}redirect('/admin/login?error=1')}
export async function logout(){(await cookies()).delete('stec_admin');redirect('/admin/login')}
export async function setStatus(form:FormData){if((await cookies()).get('stec_admin')?.value!==token())redirect('/admin/login');await updateStatus(clean(form.get('id')),clean(form.get('status')));redirect('/admin')}
export async function isAdmin(){return (await cookies()).get('stec_admin')?.value===token()}
