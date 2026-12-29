import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { pageHead } from '@/lib/seafoods';
import { PageIntro } from '@/components/seafoods/site';
import { EnquiryForm } from '@/components/seafoods/enquiry-form';
export const Route=createFileRoute('/get-quote')({validateSearch:z.object({product:z.string().optional()}),head:()=>pageHead('Get a quote','Enquire for bulk fish and prawns from AquaLink Seafoods in Andhra Pradesh. Share your requirements directly on WhatsApp.'),component:Quote});
function Quote(){const{product}=Route.useSearch();return <main><PageIntro eyebrow="FOR SEAFOOD BUYERS" title="Fresh supply starts here." text="Looking for fish, prawns or more? Share your requirements and let’s find the right supply for your business."/><EnquiryForm kind="BUYER" initialProduct={product??''}/></main>}
