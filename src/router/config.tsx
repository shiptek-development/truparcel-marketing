import { lazy } from "react";
import { Navigate } from "react-router-dom";
import type { RouteObject } from "react-router-dom";
const NotFound = lazy(() => import("../pages/NotFound"));
const Home = lazy(() => import("../pages/home/page"));
const RefundAuditing = lazy(() => import("../pages/services/refund-auditing/page"));
const ContractAnalysis = lazy(() => import("../pages/services/contract-analysis/page"));
const RateNegotiation = lazy(() => import("../pages/services/rate-negotiation/page"));
const ShippingStrategy = lazy(() => import("../pages/services/shipping-strategy/page"));
const CarrierGuidesIndex = lazy(() => import("../pages/resources/carrier-guides/page"));
const FedexCarrierGuide = lazy(() => import("../pages/resources/carrier-guides/fedex/page"));
const UpsCarrierGuide = lazy(() => import("../pages/resources/carrier-guides/ups/page"));
const UspsCarrierGuide = lazy(() => import("../pages/resources/carrier-guides/usps/page"));
const DhlCarrierGuide = lazy(() => import("../pages/resources/carrier-guides/dhl/page"));
const RegionalCarriersGuide = lazy(() => import("../pages/resources/carrier-guides/regional-carriers/page"));
const FreightCarrierGuide = lazy(() => import("../pages/resources/carrier-guides/freight/page"));
const GriReport = lazy(() => import("../pages/resources/gri-report/page"));
const CaseStudies = lazy(() => import("../pages/resources/case-studies/page"));
const AboutPage = lazy(() => import("../pages/about/page"));
const CareersPage = lazy(() => import("../pages/careers/page"));
const ContactPage = lazy(() => import("../pages/contact/page"));
const PrivacyPage = lazy(() => import("../pages/privacy/page"));
const ParcelAuditLP = lazy(() => import("../pages/lp/parcel-audit/page"));
const RateNegotiationLP = lazy(() => import("../pages/lp/rate-negotiation/page"));
const ContractAnalysisLP = lazy(() => import("../pages/lp/contract-analysis/page"));
const CompetitorLP = lazy(() => import("../pages/lp/competitor/page"));

const routes: RouteObject[] = [
  { path: "/", element: <Home /> },
  { path: "/about", element: <AboutPage /> },
  { path: "/careers", element: <CareersPage /> },
  { path: "/contact", element: <ContactPage /> },
  { path: "/privacy", element: <PrivacyPage /> },
  { path: "/services/refund-auditing", element: <RefundAuditing /> },
  { path: "/services/contract-analysis", element: <ContractAnalysis /> },
  { path: "/services/rate-negotiation", element: <RateNegotiation /> },
  { path: "/services/shipping-strategy", element: <ShippingStrategy /> },
  // Paid landing pages — noindex, no nav, conversion-focused
  { path: "/lp/parcel-audit", element: <ParcelAuditLP /> },
  { path: "/lp/rate-negotiation", element: <RateNegotiationLP /> },
  { path: "/lp/contract-analysis", element: <ContractAnalysisLP /> },
  { path: "/lp/competitor", element: <CompetitorLP /> },
  // Legacy paths — kept for backwards compatibility
  { path: "/savings-analysis", element: <Navigate to="/contact" replace /> },
  { path: "/resources/carrier-guides", element: <CarrierGuidesIndex /> },
  { path: "/resources/carrier-guides/fedex", element: <FedexCarrierGuide /> },
  { path: "/resources/carrier-guides/ups", element: <UpsCarrierGuide /> },
  { path: "/resources/carrier-guides/usps", element: <UspsCarrierGuide /> },
  { path: "/resources/carrier-guides/dhl", element: <DhlCarrierGuide /> },
  { path: "/resources/carrier-guides/regional-carriers", element: <RegionalCarriersGuide /> },
  { path: "/resources/carrier-guides/freight", element: <FreightCarrierGuide /> },
  { path: "/resources/gri-report", element: <GriReport /> },
  { path: "/resources/case-studies", element: <CaseStudies /> },
  { path: "*", element: <NotFound /> },
];

export default routes;
