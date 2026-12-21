import { promises as fs } from 'fs';
import path from 'path';
export type Enquiry={id:string;createdAt:string;status:string;type:string;name:string;company?:string;email:string;phone:string;details:string;product?:string};
const file=path.join(process.cwd(),'data','enquiries.json');
export async function listEnquiries():Promise<Enquiry[]>{try{return JSON.parse(await fs.readFile(file,'utf8'))}catch{return []}}
export async function saveEnquiry(input:Omit<Enquiry,'id'|'createdAt'|'status'>){const all=await listEnquiries();const now=new Date();const id=`STEC-${now.getFullYear()}-${String(Date.now()).slice(-6)}`;const item={...input,id,createdAt:now.toISOString(),status:'New'};await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,JSON.stringify([item,...all],null,2));return item}
export async function updateStatus(id:string,status:string){const all=await listEnquiries();const found=all.find(x=>x.id===id);if(found)found.status=status;await fs.writeFile(file,JSON.stringify(all,null,2));}
