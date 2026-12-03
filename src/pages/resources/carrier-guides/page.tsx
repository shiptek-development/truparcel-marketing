import NavBar from '../../home/components/NavBar';
import Footer from '../../home/components/Footer';
import PageHeader from './components/PageHeader';
import CarrierHubSection from './components/CarrierHubSection';
import WhyItMattersSection from './components/WhyItMattersSection';
import HowWeUseItSection from './components/HowWeUseItSection';
import CarrierGuidesCtaSection from './components/CarrierGuidesCtaSection';

const COLLECTION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'The TruParcel Carrier Guide Library',
  description:
    'In-depth guides covering surcharges, billing errors, refund claims, contract structures, and carrier strengths and weaknesses for FedEx, UPS, USPS, DHL, regional carriers, and freight.',
  url: 'https://truparcel.com/resources/carrier-guides',
  publisher: {
    '@type': 'Organization',
    name: 'TruParcel',
    url: 'https://truparcel.com',
  },
  hasPart: [
    { '@type': 'Article', name: 'FedEx Carrier Guide', url: 'https://truparcel.com/resources/carrier-guides/fedex' },
    { '@type': 'Article', name: 'UPS Carrier Guide', url: 'https://truparcel.com/resources/carrier-guides/ups' },
    { '@type': 'Article', name: 'USPS Carrier Guide', url: 'https://truparcel.com/resources/carrier-guides/usps' },
    { '@type': 'Article', name: 'DHL Carrier Guide', url: 'https://truparcel.com/resources/carrier-guides/dhl' },
    { '@type': 'Article', name: 'Regional Carriers Guide', url: 'https://truparcel.com/resources/carrier-guides/regional-carriers' },
    { '@type': 'Article', name: 'Freight Carrier Guide', url: 'https://truparcel.com/resources/carrier-guides/freight' },
  ],
};

export default function CarrierGuidesIndexPage() {
  return (
    <div className="overflow-x-hidden">
      <title>Carrier Guides — FedEx, UPS, USPS, DHL &amp; More | TruParcel</title>
      <meta
        name="description"
        content="Guides for business shippers on FedEx, UPS, USPS, DHL, regional carriers, and freight — surcharges, billing errors, contract terms, and how to optimize each."
      />
      <meta
        name="keywords"
        content="carrier guides, FedEx guide, UPS guide, USPS guide, DHL guide, parcel surcharges, carrier contracts, business shipping"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COLLECTION_SCHEMA) }}
      />
      <NavBar />
      <main>
        <PageHeader />
        <CarrierHubSection />
        <WhyItMattersSection />
        <HowWeUseItSection />
        <CarrierGuidesCtaSection />
      </main>
      <Footer />
    </div>
  );
}
