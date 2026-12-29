import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/seafoods';
import { PageIntro } from '@/components/seafoods/site';
import { EnquiryForm } from '@/components/seafoods/enquiry-form';
export const Route=createFileRoute('/sell-to-us')({head:()=>pageHead('Sell to us','Connect your seafood supply with buyers across India and worldwide. Suppliers and exporters can share seafood trading enquiries with AquaLink Seafoods on WhatsApp.'),component:Sell});
function Sell(){return <main><PageIntro eyebrow="FOR SUPPLIERS, FARMERS & EXPORTERS" title="Your catch. The right connection." text="Have seafood to supply? Farmers, suppliers and exporters across India and worldwide can share their product details and discuss domestic or international trading enquiries."/><EnquiryForm kind="SELLER"/></main>}
