import {describe,it,expect} from 'vitest';
import {enquirySchema,buildWhatsAppUrl} from '@/lib/seafoods';
const buyer={kind:'BUYER',name:'Test Buyer',phone:'9876543210',city:'Vijayawada',product:'Vannamei Prawns',quantity:'100',message:'Fresh, 40 count & delivery'};
const seller={kind:'SELLER',name:'Test Seller',phone:'9876543210',city:'Bhimavaram',product:'Tiger Prawns',quantity:'250',size:'30 count',price:'450'};
describe('WhatsApp enquiries',()=>{
it('requires exactly 10 digits for phone numbers',()=>{for(const phone of ['123','98765432101','98765abc10','+919876543210'])expect(enquirySchema.safeParse({...buyer,phone}).success).toBe(false);expect(enquirySchema.safeParse(buyer).success).toBe(true)});
it('requires all buyer fields except message',()=>{for(const key of ['name','phone','city','product','quantity'])expect(enquirySchema.safeParse({...buyer,[key]:''}).success).toBe(false);expect(enquirySchema.safeParse({...buyer,message:''}).success).toBe(true)});
it('requires seller size and expected price',()=>{for(const key of ['name','phone','city','product','quantity','size','price'])expect(enquirySchema.safeParse({...seller,[key]:''}).success).toBe(false)});
it('rejects zero or invalid quantities and prices',()=>{for(const quantity of ['0','-1','abc'])expect(enquirySchema.safeParse({...buyer,quantity}).success).toBe(false);expect(enquirySchema.safeParse({...seller,price:'0'}).success).toBe(false)});
it('prefills every buyer detail to the correct WhatsApp number',()=>{const url=new URL(buildWhatsAppUrl(buyer));expect(url.origin+url.pathname).toBe('https://wa.me/919492677959');expect(url.searchParams.get('text')).toBe('BUYER\nName: Test Buyer\nPhone: 9876543210\nCity: Vijayawada\nProduct: Vannamei Prawns\nQuantity: 100 kg\nMessage: Fresh, 40 count & delivery')});
it('prefills every seller detail with SELLER prefix',()=>{const text=new URL(buildWhatsAppUrl(seller)).searchParams.get('text');expect(text).toBe('SELLER\nName: Test Seller\nPhone: 9876543210\nVillage / city: Bhimavaram\nProduct: Tiger Prawns\nQuantity: 250 kg\nSize / count: 30 count\nExpected price: ₹450 per kg')});
it('validates again before generating an external URL',()=>{expect(()=>buildWhatsAppUrl({...buyer,product:'Not seafood'})).toThrow()});
});
