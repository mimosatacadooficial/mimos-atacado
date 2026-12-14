import keywordsData from "./seo-keywords.json"

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.mimosatacado.com.br"

export const SEO_KEYWORDS: string[] = keywordsData

/**
 * Only the strongest terms go into <meta name="keywords">. Google ignores this
 * tag, and Bing treats a huge list as keyword stuffing, so 700+ terms there
 * hurt more than help. Rankings come from titles, headings and visible text.
 */
export const META_KEYWORDS: string[] = SEO_KEYWORDS.slice(0, 30)

export const SITE_CONFIG = {
  name: "Mimos Atacado",
  legalName: "Mimos Atacado de Maquiagem e Cosméticos",
  alternateNames: [
    "Mimos Atacado Oficial",
    "Distribuidora Mimos Atacado",
    "Mimos Atacado Maquiagem",
    "Mimos Atacado Revenda",
  ],
  url: SITE_URL,
  logo: "https://pub-db4e48567ea54fc7b07ee1ddbc1f01eb.r2.dev/images/logo-mimo-atacado.png",
  ogImage: "https://pub-db4e48567ea54fc7b07ee1ddbc1f01eb.r2.dev/banners/banner-atacado.png",
  title: "Maquiagem no Atacado para Revenda | Mimos Atacado",
  description:
    "Maquiagem e cosméticos no atacado para revenda com preço de fábrica. Kits, pincéis e skincare com desconto progressivo, PIX e frete grátis para todo o Brasil.",
  email: "contato@mimosatacado.com.br",
}

/** Store categories (same slugs as the header menu) for internal links. */
export const STORE_CATEGORIES = [
  { slug: "maquiagem", name: "Maquiagem no atacado" },
  { slug: "pinceis-acessorios", name: "Pincéis e acessórios no atacado" },
  { slug: "skincare", name: "Skincare no atacado" },
  { slug: "cabelo", name: "Produtos para cabelo no atacado" },
  { slug: "unhas", name: "Produtos para unhas no atacado" },
  { slug: "perfumaria", name: "Perfumaria no atacado" },
]

/** Free shipping to all of Brazil, as shown in the checkout. */
export function getShippingDetailsSchema() {
  return {
    "@type": "OfferShippingDetails",
    shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "BRL" },
    shippingDestination: { "@type": "DefinedRegion", addressCountry: "BR" },
  }
}

/** Shortens text to a search-snippet-friendly length without cutting words. */
export function toMetaDescription(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  // Prefer ending on a full sentence when one ends late enough.
  const sentenceEnd = cut.lastIndexOf(". ")
  if (sentenceEnd >= 90) return cut.slice(0, sentenceEnd + 1)
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:–-]+$/, "")}…`
}

/**
 * Organization and WholesaleStore Schema for rich snippets in Google Search
 */
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["WholesaleStore", "OnlineBusiness", "Organization"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    alternateName: SITE_CONFIG.alternateNames,
    url: SITE_CONFIG.url,
    logo: SITE_CONFIG.logo,
    image: SITE_CONFIG.ogImage,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: SITE_CONFIG.email,
      areaServed: "BR",
      availableLanguage: "Portuguese",
    },
    currenciesAccepted: "BRL",
    paymentAccepted: "PIX",
    priceRange: "$$",
    areaServed: {
      "@type": "Country",
      name: "Brazil",
    },
    knowsAbout: SEO_KEYWORDS.slice(0, 20),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Catálogo de Produtos no Atacado",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Maquiagem no Atacado",
          description: "Bases, batons, sombras, blushes e kits para revenda",
        },
        {
          "@type": "OfferCatalog",
          name: "Pincéis e Acessórios",
          description: "Pincéis profissionais e esponjas beauty blender no atacado",
        },
        {
          "@type": "OfferCatalog",
          name: "Skincare no Atacado",
          description: "Séruns de vitamina C, protetor solar facial e cuidados com a pele",
        },
        {
          "@type": "OfferCatalog",
          name: "Perfumaria no Atacado",
          description: "Perfumes importados e fragrâncias para revenda",
        },
        {
          "@type": "OfferCatalog",
          name: "Produtos para Cabelo",
          description: "Óleos reparadores e tratamentos capilares",
        },
        {
          "@type": "OfferCatalog",
          name: "Produtos para Unhas",
          description: "Esmaltes e kits para manicure e nail designers",
        },
      ],
    },
  }
}

/**
 * WebSite schema with SearchAction for Sitelinks Searchbox in Google Search
 */
export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.alternateNames,
    description: SITE_CONFIG.description,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/buscar?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  }
}

/**
 * Frequently asked questions. Shown visibly on the home page AND emitted as
 * FAQPage schema there: Google only accepts FAQ markup that matches text the
 * visitor can see on the same page.
 */
export const FAQ_ITEMS = [
  {
    question: "Onde comprar maquiagem no atacado para revender?",
    answer:
      "Na Mimos Atacado você encontra maquiagem, cosméticos e produtos de beleza no atacado com preço de fábrica, desconto progressivo por quantidade e frete grátis para todo o Brasil.",
  },
  {
    question: "Qual o pedido mínimo para comprar no atacado?",
    answer:
      "A quantidade mínima é baixa e aparece na página de cada produto. Assim, revendedoras iniciantes e lojistas conseguem começar o próprio negócio de beleza com pouco investimento.",
  },
  {
    question: "Como funciona o desconto progressivo por quantidade?",
    answer:
      "Quanto mais unidades de um produto você compra, menor o preço de cada uma. As faixas de preço ficam na página do produto para você calcular sua margem de lucro na revenda.",
  },
  {
    question: "A Mimos Atacado entrega para todo o Brasil?",
    answer:
      "Sim. Enviamos maquiagem, cosméticos, skincare e produtos para cabelo e unhas para todos os estados do Brasil, com frete grátis.",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer:
      "O pagamento é feito por PIX, com aprovação imediata. Depois de finalizar o pedido você recebe o QR Code e o código PIX copia e cola.",
  },
]

export function getFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }
}
