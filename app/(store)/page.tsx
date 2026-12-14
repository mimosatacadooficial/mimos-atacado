import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { HeroBanner } from "@/components/hero-banner"
import { ProductCard } from "@/components/product-card"
import { getActiveBanners } from "@/lib/queries/banners"
import { getAllActiveProducts, getFeaturedProducts } from "@/lib/queries/products"
import { FAQ_ITEMS, STORE_CATEGORIES, getFaqSchema } from "@/lib/seo"

export const revalidate = 60

export const metadata: Metadata = {
  // Home uses the full site title without the "| Mimos Atacado" template.
  title: { absolute: "Maquiagem no Atacado para Revenda com Preço de Fábrica | Mimos Atacado" },
  alternates: {
    canonical: "/",
  },
}

export default async function HomePage() {
  const [banners, allProducts, featuredProducts] = await Promise.all([
    getActiveBanners(),
    getAllActiveProducts(),
    getFeaturedProducts(8),
  ])
  const bestSellers = allProducts.slice(0, 8)

  return (
    <div className="flex flex-col gap-14 py-8 md:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getFaqSchema()) }}
      />

      {banners[0] && <HeroBanner banner={banners[0]} priority={true} />}

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 md:px-6">
      <div className="-mt-6 flex flex-col gap-1 text-center md:-mt-4">
        <h1 className="font-heading text-xl font-semibold text-foreground text-balance md:text-2xl">
          Maquiagem e cosméticos no atacado para revenda
        </h1>
        <p className="text-sm text-muted-foreground text-pretty">
          Preço de fábrica, desconto progressivo por quantidade e frete grátis para todo o Brasil.
        </p>
      </div>

      <section className="flex flex-col gap-6">
        <div className="flex items-baseline justify-between">
          <h2 className="font-heading text-xl font-semibold text-foreground md:text-2xl">Mais vendidos</h2>
          <Link
            href="/produtos"
            className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Ver tudo
            <ArrowRight className="size-4" data-icon="inline-end" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
      </div>

      {banners[1] && <HeroBanner banner={banners[1]} />}

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 md:px-6">
      <section className="flex flex-col gap-6">
        <div className="flex items-baseline justify-between">
          <h2 className="font-heading text-xl font-semibold text-foreground md:text-2xl">Ofertas em destaque</h2>
          <Link
            href="/produtos"
            className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Ver tudo
            <ArrowRight className="size-4" data-icon="inline-end" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="categorias-atacado">
        <h2
          id="categorias-atacado"
          className="font-heading text-xl font-semibold text-foreground md:text-2xl"
        >
          Compre por categoria
        </h2>
        <ul className="flex flex-wrap gap-2">
          {STORE_CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/categoria/${c.slug}`}
                className="inline-flex rounded-full border border-border/80 bg-card px-4 py-2 text-sm font-medium text-foreground hover:border-primary hover:text-primary"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-10 md:grid-cols-2" aria-labelledby="sobre-mimos-atacado">
        <div className="flex flex-col gap-3">
          <h2
            id="sobre-mimos-atacado"
            className="font-heading text-xl font-semibold text-foreground md:text-2xl"
          >
            Fornecedor de maquiagem no atacado para revendedoras e lojistas
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            A Mimos Atacado é uma distribuidora de maquiagem e cosméticos para quem quer revender
            com lucro. No nosso catálogo você encontra kits de maquiagem para revenda, pincéis,
            esponjas, cílios postiços, skincare, produtos para cabelo, unhas e perfumaria, todos
            com preço de atacado.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Cada produto tem desconto progressivo: quanto mais unidades você leva, menor o preço
            de cada uma. A quantidade mínima é baixa, ideal para começar a revender maquiagem com
            pouco investimento ou para abastecer sua loja, salão ou estúdio de beleza.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            O pagamento é por PIX com aprovação imediata e o frete é grátis para todos os
            estados do Brasil.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-heading text-xl font-semibold text-foreground md:text-2xl">
            Perguntas frequentes
          </h2>
          <div className="flex flex-col divide-y divide-border/60 rounded-xl border border-border/80 bg-card">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="group px-4 py-3">
                <summary className="cursor-pointer list-none text-sm font-medium text-foreground marker:hidden">
                  {item.question}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      </div>
    </div>
  )
}
