import { getOrganizationSchema, getWebSiteSchema } from "@/lib/seo"

/** Site-wide structured data (every page). Page-specific schemas live in each page. */
export function JsonLd() {
  const orgSchema = getOrganizationSchema()
  const webSiteSchema = getWebSiteSchema()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
    </>
  )
}
