export interface ContactLink {
  label: string;
  handle: string;
  href: string;
  category: 'primary' | 'academic' | 'social';
}

export interface VCardProfile {
  firstName: string;
  lastName: string;
  fullName: string;
  title: string;
  organization: string;
  city?: string;
  region?: string;
  email: string;
  phone?: string;
  website: string;
  photoUrl?: string;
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
  firstName: 'Dalton',
  lastName: 'Kutzen',
  fullName: 'Dalton Kutzen',
  title: 'Molecular Biology & Bioinformatics',
  organization: 'Brigham Young University',
  city: 'Provo',
  region: 'UT',
  locationLabel: 'Provo, UT',
  tagline: 'A study in biology, code, and curiosity.',
  email: 'dalton@kutzen.org',
  website: 'https://www.kutzen.org',
  photoUrl: 'https://kutzen.org/assets/images/headshot_1.jpg',
  publicVcfPath: '/kutzen.vcf',
  publicVcfUrl: 'https://card.kutzen.org/kutzen.vcf',
  note: 'Website: https://www.kutzen.org | CV: https://cv.kutzen.org',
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
      label: 'CV & Résumé',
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

const PRIVATE_SLUG_RE = /^[a-zA-Z0-9_-]{8,}$/;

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
      firstName: PUBLIC_PROFILE.firstName,
      lastName: PUBLIC_PROFILE.lastName,
      fullName: PUBLIC_PROFILE.fullName,
      title: PUBLIC_PROFILE.title,
      organization: PUBLIC_PROFILE.organization,
      city: PUBLIC_PROFILE.city,
      region: PUBLIC_PROFILE.region,
      email,
      phone,
      website: PUBLIC_PROFILE.website,
      photoUrl: PUBLIC_PROFILE.photoUrl,
      note,
    },
  };
}
