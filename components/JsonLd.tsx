/** Structured data for search engines. The content is our own fixed data
 *  (lib/seo.ts), never user input; "<" is escaped so it can't close the tag. */
export default function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
