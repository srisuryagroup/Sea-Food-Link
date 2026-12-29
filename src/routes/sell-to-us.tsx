import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/seafoods';
import { PageIntro } from '@/components/seafoods/site';
import { EnquiryForm } from '@/components/seafoods/enquiry-form';
export const Route=createFileRoute('/sell-to-us')({head:()=>pageHead('Sell to us','Connect your seafood supply with buyers. Share product, size, quantity and expected price with AquaLink Seafoods on WhatsApp.'),component:Sell});
function Sell(){return <main><PageIntro eyebrow="FOR FARMERS & SEAFOOD SUPPLIERS" title="Your catch. The right connection." text="Have seafood to supply? Tell us about your product and we’ll discuss how to connect it with buyers."/><EnquiryForm kind="SELLER"/></main>}
