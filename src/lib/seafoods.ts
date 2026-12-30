import { z } from 'zod';
import seafoodAsset from '@/assets/fresh-seafood-selection.jpg.asset.json';
export const seafoodImage = seafoodAsset.url;
export const products = [
  {name:'Vannamei Prawns', category:'Prawns', detail:'Count per kg • On enquiry', icon:'prawn'},
  {name:'Tiger Prawns', category:'Prawns', detail:'Count per kg • On enquiry', icon:'prawn'},
  {name:'Rohu', category:'Fish', detail:'Size / weight • On enquiry', icon:'fish'},
  {name:'Catla', category:'Fish', detail:'Size / weight • On enquiry', icon:'fish'},
  {name:'Seer Fish', category:'Fish', detail:'Size / weight • On enquiry', icon:'fish'},
  {name:'Pomfret', category:'Fish', detail:'Size / weight • On enquiry', icon:'fish'},
  {name:'Crab', category:'Other seafood', detail:'Size / weight • On enquiry', icon:'crab'},
  {name:'Squid', category:'Other seafood', detail:'Size / weight • On enquiry', icon:'squid'},
] as const;
const text = (label:string,max=100) => z.string().trim().min(1,`${label} is required`).max(max,`Keep ${label.toLowerCase()} under ${max} characters`).refine(v => !/[\x00-\x1f\x7f]/.test(v),'Please remove special control characters');
const common = {name:text('Name'), phone:z.string().trim().regex(/^\d{10}$/,'Enter a 10-digit phone number'), city:text('City or village'), product:z.enum(products.map(p=>p.name),{error:'Please select a product'}), quantity:z.string().trim().regex(/^\d+(\.\d{1,2})?$/,'Enter a valid quantity in kg').refine(v=>Number(v)>0 && Number(v)<=1000000,'Quantity must be greater than 0 and no more than 1,000,000 kg')};
export const enquirySchema = z.discriminatedUnion('kind', [z.object({...common, kind:z.literal('BUYER'), message:z.string().trim().max(1000,'Keep your message under 1,000 characters')}), z.object({...common,kind:z.literal('SELLER'),size:text('Size / count'),price:z.string().trim().regex(/^\d+(\.\d{1,2})?$/,'Enter a valid expected price').refine(v=>Number(v)>0,'Expected price must be greater than 0')})]);
export type Enquiry = z.infer<typeof enquirySchema>;
export function buildWhatsAppUrl(input:unknown) {const data=enquirySchema.parse(input); const lines=[data.kind,`Name: ${data.name}`,`Phone: ${data.phone}`,`${data.kind==='SELLER'?'Village / city':'City'}: ${data.city}`,`Product: ${data.product}`,`Quantity: ${data.quantity} kg`]; if(data.kind==='BUYER') lines.push(`Message: ${data.message || 'Not provided'}`); else lines.push(`Size / count: ${data.size}`,`Expected price: ₹${data.price} per kg`); return `https://wa.me/919492677959?text=${encodeURIComponent(lines.join('\n'))}`;}
export function pageHead(title:string,description:string) {return {meta:[{title:`${title} | Sea Food Link`},{name:'description',content:description},{property:'og:title',content:`${title} | Sea Food Link`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};}
