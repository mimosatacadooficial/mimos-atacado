import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProductGrid } from "@/components/product-grid"
import { getProductsByCategorySlug, getAllCategories } from "@/lib/queries/products"
import { SITE_URL, toMetaDescription } from "@/lib/seo"

export const revalidate = 60

export async function generateStaticParams() {
  const categories = await getAllCategories()
  return categories.map((c) => ({ slug: c.slug }))
}

function categoryIntro(name: string) {
  return (
    `Compre ${name.toLowerCase()} no atacado com preço de fábrica para revender com lucro. ` +
    `Desconto progressivo por quantidade, pagamento no PIX e frete grátis para todo o Brasil.`
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const { category } = await getProductsByCategorySlug(slug)
  if (!category) return {}
  const title = `${category.name} no Atacado para Revenda`
  const description = toMetaDescription(
    category.description
      ? `${category.description} Preço de fábrica, desconto progressivo, PIX e frete grátis para todo o Brasil.`
      : categoryIntro(category.name)
  )
  const name = category.name.toLowerCase()
  return {
    title,
    description,
    keywords: [
      `${name} atacado`,
      `${name} no atacado`,
      `${name} para revenda`,
      `${name} para revender`,
      `${name} atacado barato`,
      `fornecedor de ${name}`,
      `distribuidora de ${name}`,
    ],
    alternates: {
      canonical: `/categoria/${slug}`,
    },
    openGraph: {
      title: `${title} | Mimos Atacado`,
      description,
      url: `${SITE_URL}/categoria/${slug}`,
      images: category.imageUrl ? [category.imageUrl] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Mimos Atacado`,
      description,
      images: category.imageUrl ? [category.imageUrl] : [],
    },
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { category, products } = await getProductsByCategorySlug(slug)

  if (!category) notFound()

  const categoryUrl = `${SITE_URL}/categoria/${category.slug}`

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: category.name,
          item: categoryUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${category.name} no Atacado para Revenda`,
      url: categoryUrl,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: products.length,
        itemListElement: products.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/produto/${p.slug}`,
          name: p.name,
        })),
      },
    },
  ]

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:px-6 md:py-10">
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div>
        <h1 className="font-heading text-2xl font-semibold text-foreground md:text-3xl">
          {category.name} no atacado
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          {category.description || categoryIntro(category.name)}
        </p>
      </div>
      <ProductGrid products={products} />
    </div>
  )
}
