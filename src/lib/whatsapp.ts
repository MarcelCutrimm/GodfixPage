import { site, isTodo } from "@/data/site";

/** Link wa.me com mensagem opcional já codificada. Sem número cadastrado, abre o WhatsApp para escolher o contato. */
export function waLink(mensagem?: string): string {
  const numero = isTodo(site.whatsapp) ? "" : site.whatsapp.replace(/\D/g, "");
  const texto = mensagem ?? `Olá, ${site.nome}! Gostaria de pedir um orçamento.`;
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

export function mapsLink(): string {
  if (!isTodo(site.mapaUrl)) return site.mapaUrl;
  const q = `${site.nome} ${site.cidade} ${site.estado}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
