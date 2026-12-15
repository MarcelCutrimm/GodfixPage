import { site, isTodo } from "@/data/site";

// Só entram campos realmente preenchidos em site.ts.
export function JsonLd() {
  const redes = Object.values(site.redes).filter((r) => !isTodo(r));
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.nome,
    description: site.descricao,
    areaServed: { "@type": "City", name: site.cidade },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.cidade,
      addressRegion: site.estado,
      addressCountry: "BR",
      ...(isTodo(site.endereco) ? {} : { streetAddress: site.endereco }),
    },
    ...(isTodo(site.url) ? {} : { url: site.url, image: `${site.url.replace(/\/$/, "")}/logo.png` }),
    ...(isTodo(site.telefoneExibicao) ? {} : { telephone: site.telefoneExibicao }),
    ...(isTodo(site.mapaUrl) ? {} : { hasMap: site.mapaUrl }),
    ...(redes.length ? { sameAs: redes } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
