/**
 * Generic JSON-LD renderer with XSS-safe serialization.
 * Escapes < and > so no user-derived string can terminate the script
 * element early (defends against `</script>` injection in structured data).
 */
export function JsonLd({ data }: { data: unknown }) {
  const html = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
