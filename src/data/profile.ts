export interface ContactLink {
  label: string;
  handle: string;
  href: string;
  category: 'primary' | 'academic' | 'social';
}

export interface VCardSocialProfile {
  type: string;
  url: string;
}

export interface VCardProfile {
  uid: string;
  firstName: string;
  lastName: string;
  fullName: string;
  title: string;
  role?: string;
  organization: string;
  city?: string;
  region?: string;
  country?: string;
  email: string;
  phone?: string;
  website: string;
  cvUrl?: string;
  resumeUrl?: string;
  socialProfiles?: VCardSocialProfile[];
  categories?: string[];
  photoPath?: string;
  note?: string;
}

export interface CardProfile extends VCardProfile {
  tagline: string;
  locationLabel: string;
  publicVcfPath: string;
  publicVcfUrl: string;
  links: ContactLink[];
}

export const PUBLIC_PROFILE: CardProfile = {
  uid: 'https://card.kutzen.org/kutzen.vcf',
  firstName: 'Dalton',
  lastName: 'Kutzen',
  fullName: 'Dalton Kutzen',
  title: 'Molecular Biology & Bioinformatics',
  role: 'Bioinformatics Researcher',
  organization: 'Brigham Young University',
  city: 'Provo',
  region: 'UT',
  country: 'United States',
  locationLabel: 'B.S. ’28 · Provo, UT',
  tagline: 'Bioinformatics research, reproducible pipelines, and leading life sciences IT support & automation at BYU.',
  email: 'dalton@kutzen.org',
  website: 'https://www.kutzen.org',
  cvUrl: 'https://cv.kutzen.org',
  resumeUrl: 'https://cv.kutzen.org/resume',
  photoPath: 'src/assets/headshot.jpg',
  publicVcfPath: '/kutzen.vcf',
  publicVcfUrl: 'https://card.kutzen.org/kutzen.vcf',
  categories: ['Bioinformatics', 'Molecular Biology', 'Research'],
  socialProfiles: [
    { type: 'github', url: 'https://github.com/dkutzen22' },
    { type: 'linkedin', url: 'https://linkedin.com/in/daltonkutzen' },
    { type: 'orcid', url: 'https://orcid.org/0009-0009-2643-8127' },
    { type: 'google-scholar', url: 'https://scholar.google.com/citations?user=CIkLbu4AAAAJ' },
  ],
  note: [
    'Bioinformatics research, reproducible pipelines, and leading life sciences IT support & automation at BYU.',
    'Website: https://www.kutzen.org',
    'Résumé: https://cv.kutzen.org/resume',
    'CV: https://cv.kutzen.org',
    'ORCID: 0009-0009-2643-8127',
  ].join('\n'),
  links: [
    {
      label: 'Email',
      handle: 'dalton@kutzen.org',
      href: 'mailto:dalton@kutzen.org',
      category: 'primary',
    },
    {
      label: 'Website',
      handle: 'www.kutzen.org',
      href: 'https://www.kutzen.org',
      category: 'primary',
    },
    {
      label: 'Résumé',
      handle: 'cv.kutzen.org/resume',
      href: 'https://cv.kutzen.org/resume',
      category: 'primary',
    },
    {
      label: 'Academic CV',
      handle: 'cv.kutzen.org',
      href: 'https://cv.kutzen.org',
      category: 'primary',
    },
    {
      label: 'GitHub',
      handle: '@dkutzen22',
      href: 'https://github.com/dkutzen22',
      category: 'social',
    },
    {
      label: 'LinkedIn',
      handle: 'in/daltonkutzen',
      href: 'https://linkedin.com/in/daltonkutzen',
      category: 'social',
    },
    {
      label: 'ORCID',
      handle: '0009-0009-2643-8127',
      href: 'https://orcid.org/0009-0009-2643-8127',
      category: 'academic',
    },
    {
      label: 'Google Scholar',
      handle: 'Dalton Kutzen',
      href: 'https://scholar.google.com/citations?user=CIkLbu4AAAAJ',
      category: 'academic',
    },
  ],
};

const PRIVATE_SLUG_RE = /^[a-zA-Z0-9_-]{16,}$/;

export interface PrivateVCardConfig {
  slug: string;
  profile: VCardProfile;
}

/**
 * Optional build-time private vCard configuration sourced from CI environment variables.
 * Returns null when PRIVATE_VCARD_SLUG is unset or invalid so no private route is emitted.
 */
export function getPrivateVCardConfig(): PrivateVCardConfig | null {
  const rawSlug = process.env.PRIVATE_VCARD_SLUG?.trim() ?? '';
  if (!rawSlug || !PRIVATE_SLUG_RE.test(rawSlug)) {
    return null;
  }

  const phone = process.env.PRIVATE_VCARD_PHONE?.trim() || undefined;
  const email = process.env.PRIVATE_VCARD_EMAIL?.trim() || PUBLIC_PROFILE.email;
  const note = process.env.PRIVATE_VCARD_NOTE?.trim() || PUBLIC_PROFILE.note;

  return {
    slug: rawSlug,
    profile: {
      uid: `https://card.kutzen.org/${rawSlug}.vcf`,
      firstName: PUBLIC_PROFILE.firstName,
      lastName: PUBLIC_PROFILE.lastName,
      fullName: PUBLIC_PROFILE.fullName,
      title: PUBLIC_PROFILE.title,
      role: PUBLIC_PROFILE.role,
      organization: PUBLIC_PROFILE.organization,
      city: PUBLIC_PROFILE.city,
      region: PUBLIC_PROFILE.region,
      country: PUBLIC_PROFILE.country,
      email,
      phone,
      website: PUBLIC_PROFILE.website,
      cvUrl: PUBLIC_PROFILE.cvUrl,
      resumeUrl: PUBLIC_PROFILE.resumeUrl,
      socialProfiles: PUBLIC_PROFILE.socialProfiles,
      categories: PUBLIC_PROFILE.categories,
      photoPath: PUBLIC_PROFILE.photoPath,
      note,
    },
  };
}
