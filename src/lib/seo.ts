import { site } from '../data/site';

export const OG_HOME = '/images/og-home.svg';
export const OG_DEFAULT = '/images/og-default.svg';

export const DEFAULT_DESCRIPTION =
  'Escritório de arquitetura especializado em projetos de edificações multifamiliares residenciais em João Pessoa, PB. Rigor técnico, prazos reais e transparência.';

export function buildTitle(pageTitle: string): string {
  if (pageTitle.includes(site.nome)) return pageTitle;
  return `${pageTitle} — ${site.nome}`;
}

export interface LocalBusinessSchema {
  '@context': string;
  '@type': string[];
  name: string;
  description: string;
  url: string;
  email: string;
  telephone: string;
  address: {
    '@type': string;
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
  areaServed: string;
}

export function buildLocalBusinessSchema(): LocalBusinessSchema {
  return {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    name: site.nome,
    description: DEFAULT_DESCRIPTION,
    url: site.url,
    email: site.email,
    telephone: site.whatsapp,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.cidade,
      addressRegion: site.estado,
      addressCountry: 'BR',
    },
    areaServed: 'Nordeste do Brasil',
  };
}
