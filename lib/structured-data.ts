import { SITE } from '@/content/site'

interface FaqItem {
  question: string
  answer: string
}

/**
 * JSON-LD structured data helpers.
 * Use in page components: <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
 */

export function localBusinessSchema(options?: {
  employees?: Array<{ '@type': string; '@id': string; name: string }>
}) {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'TattooParlor'],
    '@id': `${SITE.url}/#business`,
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    telephone: SITE.contact.phone,
    email: SITE.contact.email,
    priceRange: SITE.priceRange,
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Credit Card, Bank Transfer',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.location.street,
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.state,
      postalCode: SITE.location.postalCode,
      addressCountry: SITE.location.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.location.lat,
      longitude: SITE.location.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '11:00',
        closes: '19:00',
      },
    ],
    sameAs: [
      SITE.social.instagram,
      SITE.social.facebook,
      SITE.social.reddit,
      SITE.social.tattoodo,
      SITE.social.pinterest,
      SITE.social.gbp,
      SITE.social.bing,
    ],
    hasMap: SITE.location.mapsUrl,
    image: `${SITE.url}/og/default.jpg`, // TODO: real studio photo
    // No aggregateRating on purpose. Google's LocalBusiness reference says the
    // property "is only recommended for sites that capture reviews about other
    // local businesses" — an agency, not the business itself. Reviews a business
    // controls about itself are explicitly ineligible for the star feature, so
    // this markup could never produce stars; meanwhile it rode on all 121 pages
    // while no rating is visible on any of them, which is what the general
    // guidelines forbid ("Don't mark up content that is not visible"). The rating
    // Google actually shows comes from the Business Profile, and that is untouched.
    ...(options?.employees?.length ? { employee: options.employees } : {}),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/works?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

/**
 * Absolute URL of a path in a given locale. German sits at the root, the other
 * two under their prefix — the same rule the canonical tag follows, so schema
 * and canonical cannot drift apart.
 */
function localeUrl(path: string, locale: string): string {
  const prefix = locale === 'de' ? '' : `/${locale}`
  const clean = path === '/' ? '' : path
  return `${SITE.url}${prefix}${clean}`
}

export function serviceSchema({
  name,
  description,
  url,
  image,
  locale = 'de',
}: {
  name: string
  description: string
  url: string
  /** Absolute URL of a photo representing this service. Omitted rather than
   *  falling back to the site default — a generic image says nothing here. */
  image?: string
  locale?: string
}) {
  // The same trap breadcrumbSchema and articleSchema already guard against:
  // without the prefix, the Service on /en/ and /uk/ claims the German URL and
  // contradicts the page's own canonical.
  const pageUrl = localeUrl(url, locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: pageUrl,
    ...(image ? { image } : {}),
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${SITE.url}/#business`,
      name: SITE.name,
    },
    areaServed: {
      '@type': 'City',
      name: SITE.location.city,
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${SITE.url}/booking`,
      servicePhone: SITE.contact.phone,
    },
  }
}

/**
 * Pulls FAQ pairs out of an article body so blog posts can emit FAQPage
 * alongside BlogPosting. The bodies already contain the questions as `### `
 * headings — until now they reached Google as plain headings, which is the one
 * format AI Overview quotes almost verbatim.
 *
 * Deliberately strict, because marking non-questions up as Question is a
 * structured-data violation:
 * - only `### ` blocks whose text ends in `?` count. Older articles use `### `
 *   for ordinary subheadings ("Knie Tattoo Schmerzen", "Zweiter Punkt — Heilung").
 * - the closing CTA paragraph is skipped. It follows the last question with no
 *   heading in between, so it would otherwise be swallowed into that answer.
 */
export function faqFromArticleBody(body: string): FaqItem[] {
  const blocks = body.split('\n\n').map((b) => b.trim()).filter(Boolean)
  const items: FaqItem[] = []

  const toPlainText = (s: string) =>
    s
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // [text](url) -> text
      .replace(/^- /gm, '')
      .replace(/\s+/g, ' ')
      .trim()

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i]
    if (!block.startsWith('### ')) continue
    const question = block.slice(4).trim()
    if (!question.endsWith('?')) continue

    const answerBlocks: string[] = []
    for (let j = i + 1; j < blocks.length; j++) {
      const next = blocks[j]
      if (next.startsWith('##')) break // next heading of any level ends the answer
      if (next.includes('](/booking)')) continue // closing CTA, not part of the answer
      if (next.startsWith('![')) continue // photo between the paragraphs of an answer
      answerBlocks.push(next)
    }

    const answer = toPlainText(answerBlocks.join(' '))
    if (answer) items.push({ question, answer })
  }

  return items
}

/** Answers may carry [text](/path) links for the page; schema wants the plain text. */
function stripLinks(text: string): string {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
}

export function faqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: stripLinks(item.answer),
      },
    })),
  }
}

export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>,
  locale = 'de',
) {
  // Same trap articleSchema already documents: without the locale prefix the
  // trail on /en/ and /uk/ points at the German URLs, so the breadcrumb
  // describes a different document than the page it sits on.
  const prefix = locale === 'de' ? '' : `/${locale}`
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      // '/' is the locale root, not a path to append to it
      item: item.url === '/' ? `${SITE.url}${prefix || '/'}` : `${SITE.url}${prefix}${item.url}`,
    })),
  }
}

export function articleSchema({
  title,
  excerpt,
  publishedAt,
  updatedAt,
  slug,
  coverImage,
  locale = 'de',
  canonicalPath,
}: {
  title: string
  excerpt: string
  publishedAt: string
  updatedAt?: string
  slug: string
  coverImage: string
  locale?: string
  /** Set when the article canonicalises to another page — the schema must follow it. */
  canonicalPath?: string
}) {
  // The schema must describe the page it sits on. Without the locale prefix every
  // EN and UK article claimed the German URL, contradicting its own canonical tag.
  const pageUrl = `${SITE.url}${locale === 'de' ? '' : `/${locale}`}${canonicalPath ?? `/blog/${slug}`}`
  // Schema.org requires an absolute image URL; encodeURI covers filenames with
  // characters like parentheses, which are legal on disk but not in a raw URL.
  const imageUrl = coverImage.startsWith('http')
    ? coverImage
    : `${SITE.url}${encodeURI(coverImage)}`

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: excerpt,
    datePublished: publishedAt,
    dateModified: updatedAt ?? publishedAt,
    inLanguage: locale,
    url: pageUrl,
    image: imageUrl,
    author: {
      '@type': 'Person',
      '@id': `${SITE.url}/#person-kisha`,
      name: 'Kisha',
      url: SITE.url,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
  }
}

/**
 * Person schema — for About/Team pages and AI entity recognition (GEO/AEO).
 * Helps Google and AI systems (ChatGPT, Perplexity) understand each artist as a distinct entity.
 * Defaults describe Kisha — pass options to describe another artist (unique @id via slug).
 */
export function personSchema(options?: {
  slug?: string
  name?: string
  alternateName?: string
  jobTitle?: string
  description?: string
  image?: string
  sameAs?: string[]
  skills?: string[]
}) {
  const {
    slug = 'kisha',
    name = 'Kisha',
    alternateName = 'KishaTattoo',
    jobTitle = 'Tattoo Artist',
    description = 'Tattoo-Künstlerin in München — Japanisches Irezumi, Grafik-Tattoo, Linework.',
    image = `${SITE.url}/og/default.jpg`,
    sameAs = [SITE.social.instagram, SITE.social.facebook, SITE.social.reddit, SITE.social.tattoodo, SITE.social.pinterest, SITE.social.gbp, SITE.social.bing],
    skills = ['Japanese Irezumi', 'Graphic Tattoo', 'Linework', 'Blackwork', 'Fineline'],
  } = options ?? {}

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE.url}/#person-${slug}`,
    name,
    alternateName,
    jobTitle,
    description,
    url: SITE.url,
    image,
    sameAs,
    knowsLanguage: ['de', 'en', 'uk'],
    worksFor: { '@type': 'LocalBusiness', '@id': `${SITE.url}/#business`, name: SITE.name },
    hasOccupation: {
      '@type': 'Occupation',
      name: jobTitle,
      occupationLocation: { '@type': 'City', name: 'München', addressCountry: 'DE' },
      skills,
    },
  }
}

/**
 * VideoObject schema — for YouTube videos embedded or linked on page.
 * Enables video rich results in Google Search.
 */
export function videoObjectSchema(videos: Array<{
  name: string
  description: string
  youtubeId: string
  uploadDate: string   // ISO 8601 e.g. '2017-04-01'
  duration?: string    // ISO 8601 e.g. 'PT2M30S'
}>) {
  return videos.map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.name,
    description: v.description,
    thumbnailUrl: `https://img.youtube.com/vi/${v.youtubeId}/maxresdefault.jpg`,
    uploadDate: v.uploadDate.includes('T') ? v.uploadDate : `${v.uploadDate}T00:00:00Z`,
    ...(v.duration ? { duration: v.duration } : {}),
    contentUrl: `https://www.youtube.com/watch?v=${v.youtubeId}`,
    embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
    },
  }))
}

/**
 * Tattoo pricing schema — Service with Offer/PriceSpecification for rich results.
 * Shows prices directly in Google Search (price range snippets).
 */
export function tattooServicePricesSchema(locale = 'de') {
  const pageUrl = localeUrl('/tattoo-preise-muenchen', locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: 'Tattoo Preise München — KishaTattoo',
    description: 'Tattoo Kosten und Preise in München. Kleine Tattoos ab 150 €, Sleeve ab 2.500 €. Transparente Preisübersicht.',
    url: pageUrl,
    image: `${SITE.url}/og/tattoo-preise-muenchen.jpg`,
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${SITE.url}/#business`,
      name: SITE.name,
    },
    areaServed: { '@type': 'City', name: 'München', addressCountry: 'DE' },
    offers: [
      {
        '@type': 'Offer',
        name: 'Mini Tattoo bis 5 cm',
        description: 'Fineline, Schrift, Symbol — Handgelenk, Finger, Knöchel. Ca. 1–2 Stunden.',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '150',
          priceCurrency: 'EUR',
        },
      },
      {
        '@type': 'Offer',
        name: 'Kleines Tattoo 5–10 cm',
        description: 'Fineline, Grafik, Japanisch — Unterarm, Schlüsselbein, Rippen. Ca. 2–3 Stunden.',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '250',
          priceCurrency: 'EUR',
        },
      },
      {
        '@type': 'Offer',
        name: 'Mittleres Tattoo 10–20 cm',
        description: 'Alle Stile — komplexe Einzelmotive oder kleinere Kompositionen. Ca. 3–5 Stunden.',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '400',
          priceCurrency: 'EUR',
        },
      },
      {
        '@type': 'Offer',
        name: 'Oberarm / Halbärmel Tattoo',
        description: 'Irezumi, Grafik, Linework — typischerweise 2–4 Sitzungen. Ca. 5–7 Stunden pro Sitzung.',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '800',
          priceCurrency: 'EUR',
          referenceQuantity: {
            '@type': 'QuantitativeValue',
            value: '1',
            unitCode: 'E49',
            unitText: 'Sitzung',
          },
        },
      },
      {
        '@type': 'Offer',
        name: 'Full Sleeve Tattoo',
        description: 'Irezumi, Grafik — mehrere Sitzungen über 6–18 Monate, individuell kalkuliert. 15–30 Stunden gesamt.',
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: '2500',
          priceCurrency: 'EUR',
        },
      },
    ],
  }
}

/**
 * Awards page schema — Person with award list for AI entity recognition.
 * Defaults describe Kisha — pass slug/name to describe another artist (unique @id).
 */
export function awardsPageSchema(
  awards: Array<{ year: string; event: string; category: string }>,
  options?: { slug?: string; name?: string }
) {
  const { slug = 'kisha', name = 'Kisha' } = options ?? {}
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE.url}/#person-${slug}`,
    name,
    award: awards.map((a) => `${a.category} — ${a.event} ${a.year}`),
    worksFor: { '@type': 'LocalBusiness', '@id': `${SITE.url}/#business`, name: SITE.name },
  }
}

/**
 * Location-specific service schema — for suburb landing pages.
 */
export function locationServiceSchema({
  cityName,
  citySlug,
  travelMinutes,
  locale = 'de',
}: {
  cityName: string
  citySlug: string
  /** Only for pages that still describe the trip to Munich; without it the text names the area. */
  travelMinutes?: number
  locale?: string
}) {
  const pageUrl = localeUrl(`/tattoo-${citySlug}`, locale)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Tattoo ${cityName} — KishaTattoo München`,
    description: `KishaTattoo bietet professionelles Tatowieren für Kunden aus ${cityName}. ${
      travelMinutes ? `Erreichbar in ca. ${travelMinutes} Minuten nach München.` : 'Studio im Münchner Norden.'
    }`,
    url: pageUrl,
    provider: { '@type': 'LocalBusiness', '@id': `${SITE.url}/#business`, name: SITE.name },
    areaServed: [
      { '@type': 'City', name: 'München', addressCountry: 'DE' },
      { '@type': 'City', name: cityName, addressCountry: 'DE' },
    ],
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${SITE.url}/booking`,
      servicePhone: SITE.contact.phone,
    },
  }
}
