import { useState, useEffect } from 'react';
import NavBar from '../../home/components/NavBar';
import Footer from '../../home/components/Footer';
import CaseStudiesPageHeader from './components/CaseStudiesPageHeader';
import CaseStudiesGrid from './components/CaseStudiesGrid';
import AddYourStoryCta from './components/AddYourStoryCta';
import CaseStudiesFooterCta from './components/CaseStudiesFooterCta';
import type { IndustryTag } from '../../../mocks/case-studies';

const BREADCRUMB_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://truparcel.com/' },
    { '@type': 'ListItem', position: 2, name: 'Resources', item: 'https://truparcel.com/resources' },
    { '@type': 'ListItem', position: 3, name: 'Case Studies', item: 'https://truparcel.com/resources/case-studies' },
  ],
};

const COLLECTION_PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Client Case Studies — Real Savings. Real Businesses.',
  description:
    'See how TruParcel has helped companies across industries reduce parcel shipping costs through contract negotiation, refund auditing, and shipping strategy — with real savings figures.',
  url: 'https://truparcel.com/resources/case-studies',
  publisher: {
    '@type': 'Organization',
    name: 'TruParcel',
    url: 'https://truparcel.com',
  },
};

export default function CaseStudiesPage() {
  const [activeFilter, setActiveFilter] = useState<IndustryTag>('all');

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'case_study_page_viewed' });
  }, []);

  return (
    <div className="overflow-x-hidden bg-white" style={{ scrollBehavior: 'smooth' }}>
      <title>Client Case Studies — Real Savings. Real Businesses. | TruParcel</title>
      <meta
        name="description"
        content="See how TruParcel has helped companies across industries reduce parcel shipping costs through contract negotiation, refund auditing, and shipping strategy — with real savings figures."
      />
      <meta
        name="keywords"
        content="parcel shipping cost reduction, carrier contract negotiation results, TruParcel case studies, shipping audit savings, logistics optimization results"
      />
      <meta name="last-modified" content="2026-03-01" />
      <meta property="og:title" content="Client Case Studies — Real Savings. Real Businesses. | TruParcel" />
      <meta
        property="og:description"
        content="Real savings figures from real TruParcel engagements — contract negotiation, parcel auditing, and shipping strategy across multiple industries."
      />
      <meta property="og:type" content="website" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COLLECTION_PAGE_SCHEMA) }}
      />

      <NavBar />

      <main>
        <CaseStudiesPageHeader
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
        <CaseStudiesGrid activeFilter={activeFilter} />
        <AddYourStoryCta />
        <CaseStudiesFooterCta />
      </main>

      <Footer />
    </div>
  );
}
