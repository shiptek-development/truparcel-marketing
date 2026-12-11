// src/config/brand.ts
// Single source of truth for brand values on the TruParcel test site.
// Do not hardcode brand values in components — reference this config instead.

export interface BrandConfig {
  name: string
  shortName: string
  tagline: string
  logoPath: string
  /** Full-color logo for light backgrounds. */
  logoPathDark: string
  /** Logo for dark backgrounds. */
  logoPathLight: string
  /** Standalone icon — only where a compact mark is required. */
  iconPath: string
  /** Public contact address shown on the site (forwards to the ShipRx inbox). */
  email: string
  /** Shown when the careers form fails. */
  careersEmail: string
  /** Default booking link; VITE_CALENDLY_URL overrides it at build time. */
  calendlyUrl: string
  phone: string
  domain: string
  headquarters: string
  offices: string[]
  /** Empty string = no profile yet; links with no href are not rendered. */
  socialMedia: {
    linkedin: string
    twitterX: string
    instagram: string
    facebook: string
  }
}

// TruParcel and ShipRx are the same company: phone and offices are shared and leads
// go to the ShipRx inboxes, but every address a visitor sees is @truparcel.com. Social profiles are left empty
// until TruParcel has its own — linking to ShipRx's would give the test away.
const truParcelConfig: BrandConfig = {
  name: 'TruParcel',
  shortName: 'TruParcel',
  tagline: 'Stop overpaying for shipping.',
  logoPath: '/assets/truparcel-logo.png',
  logoPathDark: '/assets/truparcel-logo.png',
  logoPathLight: '/assets/truparcel-logo-dark-bg.png',
  iconPath: '/assets/truparcel-icon.png',
  email: 'info@truparcel.com',
  careersEmail: 'careers@truparcel.com',
  // TODO(docs/TODO.md): still Mike's ShipRx Calendly — swap for a TruParcel booking link.
  calendlyUrl: 'https://calendly.com/mike-shiprx',
  phone: '(844) 774-4779',
  domain: 'truparcel.com',
  headquarters: 'Minneapolis, MN',
  offices: ['Fullerton, CA', 'Minneapolis, MN', 'Boise, ID'],
  socialMedia: {
    linkedin: '',
    twitterX: '',
    instagram: '',
    facebook: '',
  },
}

export const brand: BrandConfig = truParcelConfig

export default brand
