/**
 * Alle klantgegevens op één plek.
 * Per klant: dit bestand invullen + src/styles/tokens.css aanpassen.
 */
export const site = {
  /** Volledige URL zonder slash op het einde (nodig voor sitemap en canonical links) */
  url: 'https://parochiezaalhorendonk.be',
  /** workers.dev-adres van de Worker; de automatische klikronde test hier zolang de site niet live is */
  previewUrl: 'https://parochiezaal-horendonk.nick-c6f.workers.dev',
  name: 'Parochiezaal Horendonk',
  /** Standaard SEO-omschrijving, per pagina te overschrijven */
  description: 'Multifunctionele zaal in Horendonk voor communiefeesten, doopfeesten, verjaardagsfeesten, fuiven en vergaderingen. Vraag hier je reservatie aan.',
  locale: 'nl-BE',
  /** Standaard deelafbeelding (1200×630) in /public */
  ogImage: '/og-image.jpg',

  contact: {
    email: 'info@parochiezaalhorendonk.be',
    phone: '+32 496 36 59 78',
    /** Laat leeg wat niet van toepassing is */
    address: {
      street: 'Dreveneind 3',
      postalCode: '',
      city: '',
      country: 'BE',
    },
    vat: '', // BE0123.456.789
    /** Rekeningnummer voor de betaling van reservaties */
    bank: 'KBC BE30 7380 4779 0811',
  },

  /** Hoofdmenu. Volgorde = volgorde in de header. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'De zaal', href: '/zaal/' },
    { label: 'Reserveren', href: '/reserveren/' },
  ],

  /** Knop rechts in de header (optioneel, zet op null om te verbergen) */
  headerCta: null as { label: string; href: string } | null,

  /** Downloads (footer en reserveringspagina). Bestanden staan in /public/downloads. */
  downloads: [
    { label: 'Tarieven', href: '/downloads/Tarievenlijst-2025.pdf' },
    { label: 'Reglement', href: '/downloads/Reglement-parochiezaal.pdf' },
  ],

  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },

  /** Contactformulier */
  form: {
    /** Waar de aanvragen naartoe gaan */
    to: 'info@parochiezaalhorendonk.be',
    /**
     * Hoe de mail verstuurd wordt:
     * - 'smtp':  via de eigen mailbox van de klant (bv. MXroute). Wachtwoord = Secret SMTP_PASSWORD.
     * - 'brevo': via Brevo. API-sleutel = Secret BREVO_API_KEY.
     */
    provider: 'smtp' as 'smtp' | 'brevo',
    /**
     * Afzender. Bij smtp: het adres van de mailbox zelf (anders faalt SPF/DKIM).
     * Bij brevo: een geverifieerde afzender in Brevo.
     */
    from: { email: 'website@parochiezaalhorendonk.be', name: 'Website Parochiezaal Horendonk' },
    smtp: {
      /** Bij MXroute: de servernaam uit het MXroute-panel (bv. xxx.mxrouting.net) */
      host: 'mail.billiebranding.be',
      /** 465 = TLS (aanbevolen), 587 = STARTTLS */
      port: 465,
      username: 'website@parochiezaalhorendonk.be',
      /** Naam van de mailprovider voor de privacyverklaring (bv. 'MXroute') */
      providerName: 'MXroute',
    },
    /**
     * Turnstile site key (publiek). Dit is de testsleutel van Cloudflare,
     * die altijd slaagt: vervangen door de echte sleutel per site.
     */
    turnstileSiteKey: '0x4AAAAAAG0B0cSFRZxlN9eU',
  },

  /**
   * Google Analytics 4. Leeg = geen tracking en geen cookiebanner.
   * Ingevuld = cookiebanner verschijnt, GA laadt pas na toestemming.
   */
  analytics: {
    ga4Id: '',
    /** Meta-pixel-id. Ook de CSP in public/_headers aanvullen (zie CookieBanner.astro). */
    metaPixelId: '',
  },

  /**
   * Privacyverklaring: wordt automatisch opgebouwd uit de instellingen hierboven.
   * Hier alleen aanvullen wat niet af te leiden is.
   */
  privacy: {
    /** Datum van de laatste wijziging (JJJJ-MM-DD) */
    updated: '2026-12-18',
    /** Hoe lang berichten via het formulier bewaard worden. Afstemmen met de klant. */
    retention: 'zolang nodig is om je vraag te behandelen en eventuele opvolging te verzorgen',
    /** Ingesloten inhoud via <Embed> (laadt pas na een klik): 'youtube' en/of 'maps' */
    embeds: [] as ('youtube' | 'maps')[],
    /** Extra diensten die persoonsgegevens verwerken (bv. een boekingstool, ingesloten YouTube-video's) */
    extraProcessors: [] as { name: string; purpose: string; url: string }[],
  },
};

export type Site = typeof site;
