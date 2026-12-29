import { createFileRoute } from '@tanstack/react-router';
import { z } from 'zod';
import { pageHead } from '@/lib/seafoods';
import { PageIntro } from '@/components/seafoods/site';
import { EnquiryForm } from '@/components/seafoods/enquiry-form';
export const Route=createFileRoute('/get-quote')({validateSearch:z.object({product:z.string().optional()}),head:()=>pageHead('Get a quote','Enquire for seafood sourcing and bulk supply across India and worldwide. AquaLink Seafoods welcomes international buyers, importers and export enquiries on WhatsApp.'),component:Quote});
function Quote(){const{product}=Route.useSearch();return <main><PageIntro eyebrow="FOR BUYERS & INTERNATIONAL IMPORTERS" title="Fresh supply starts here." text="Looking for fish, prawns or more? Buyers from all Indian states and cities and all countries worldwide are welcome. Share your bulk supply, global sourcing or export requirements."/><EnquiryForm kind="BUYER" initialProduct={product??''}/></main>}
