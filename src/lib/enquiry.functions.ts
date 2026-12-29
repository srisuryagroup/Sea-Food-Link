import { createServerFn } from '@tanstack/react-start';
import { enquirySchema, buildWhatsAppUrl } from './seafoods';
export const prepareEnquiry = createServerFn({method:'POST'}).inputValidator((input:unknown)=>enquirySchema.parse(input)).handler(({data})=>({url:buildWhatsAppUrl(data)}));
