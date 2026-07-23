/**
 * Zentrale Projekt-Konfiguration
 * ================================
 * Für jedes Kundenprojekt zuerst DIESE Datei anpassen.
 * Komponenten lesen von hier — keine Hardcodes in Navbar/Hero/Footer nötig.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface LegalEntity {
  /** Vollständiger Firmenname inkl. Rechtsform */
  companyName: string;
  /** Straße und Hausnummer */
  street: string;
  /** PLZ */
  zip: string;
  /** Ort */
  city: string;
  /** Land */
  country: string;
  email: string;
  phone: string;
  /** Vertretungsberechtigte Person(en) */
  representedBy: string;
  /** Registergericht, z. B. Amtsgericht München */
  registerCourt: string;
  /** Handelsregisternummer, z. B. HRB 123456 */
  registerNumber: string;
  /** USt-IdNr. */
  vatId: string;
  /** Verantwortlich für Inhalte (§ 18 Abs. 2 MStV) */
  contentResponsible: string;
  /** Stand der Rechtstexte (Anzeige) */
  lastUpdated: string;
}

export interface SiteConfig {
  /** Firmen- / Markenname (Logo-Text, Footer, Copyright) */
  brand: string;
  /** Kurzer Claim für Footer & SEO-Fallback */
  tagline: string;
  /** Sprache des HTML-Dokuments */
  lang: string;
  /** Open-Graph Locale, z. B. de_DE */
  locale: string;
  /** Canonical-Basis-URL (Produktion). Leer lassen → relative URLs lokal. */
  siteUrl: string;
  /** Standard-OG-Bild unter /public */
  ogImage: string;
  seo: {
    /** Seitentitel der Startseite */
    title: string;
    /** Meta-Description der Startseite */
    description: string;
  };
  navigation: NavLink[];
  cta: CtaLink;
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
  };
  footer: {
    legalLinks: NavLink[];
  };
  /** Angaben für Impressum / Datenschutz — vor Go-Live ersetzen */
  legal: LegalEntity;
}

/**
 * Platzhalter-Werte — vor Go-Live durch echte Firmendaten ersetzen.
 */
export const site: SiteConfig = {
  brand: 'Firmenname',
  tagline: 'Kurzbeschreibung der Firma — Leistung, Branche, Versprechen.',
  lang: 'de',
  locale: 'de_DE',
  // Beispiel: 'https://www.kundenfirma.de'
  siteUrl: '',
  ogImage: '/og-image.svg',

  seo: {
    title: 'Firmenname — Leistungsversprechen in einem Satz',
    description:
      'Was die Firma tut, für wen, und warum — prägnant für Google & Social Previews.',
  },

  // /#… damit Links auch von Unterseiten zur Startseite springen
  navigation: [
    { label: 'Leistungen', href: '/#leistungen' },
    { label: 'Referenzen', href: '/#referenzen' },
    { label: 'Über uns', href: '/#ueber-uns' },
    { label: 'Kontakt', href: '/#kontakt' },
  ],

  cta: {
    label: 'Gespräch vereinbaren',
    href: '/#kontakt',
  },

  hero: {
    badge: 'Branche · Standort · Spezialisierung',
    headline: 'Deine Hauptüberschrift für den ersten Eindruck.',
    subheadline:
      'Ein bis zwei Sätze: Problem des Kunden, euer Lösungsversprechen, klar und konkret.',
    primaryCta: {
      label: 'Projekt starten',
      href: '/#kontakt',
    },
    secondaryCta: {
      label: 'Mehr erfahren',
      href: '/#leistungen',
    },
  },

  footer: {
    legalLinks: [
      { label: 'Impressum', href: '/impressum' },
      { label: 'Datenschutz', href: '/datenschutz' },
      { label: 'AGB', href: '/agb' },
    ],
  },

  legal: {
    companyName: 'Firmenname GmbH',
    street: 'Musterstraße 1',
    zip: '12345',
    city: 'Musterstadt',
    country: 'Deutschland',
    email: 'kontakt@firmenname.de',
    phone: '+49 123 456789',
    representedBy: 'Max Mustermann',
    registerCourt: 'Amtsgericht Musterstadt',
    registerNumber: 'HRB 000000',
    vatId: 'DE000000000',
    contentResponsible: 'Max Mustermann, Musterstraße 1, 12345 Musterstadt',
    lastUpdated: '23.07.2026',
  },
};
