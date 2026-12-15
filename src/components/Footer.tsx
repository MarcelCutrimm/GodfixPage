import { site, isTodo } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

export function Footer() {
  const redes = [
    { nome: "Instagram", url: site.redes.instagram },
    { nome: "Facebook", url: site.redes.facebook },
  ].filter((r) => !isTodo(r.url));

  return (
    <footer className="bg-zinc-950 pb-24 text-zinc-300 md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl font-bold text-white">{site.nome}</p>
          <p className="text-sm">Assistência técnica em {site.cidade} - {site.estado}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-volt underline-offset-4 hover:underline">
            {isTodo(site.telefoneExibicao) ? "Chamar no WhatsApp" : site.telefoneExibicao}
          </a>
          {redes.map((r) => (
            <a key={r.nome} href={r.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">{r.nome}</a>
          ))}
        </div>
      </div>
      <p className="border-t border-zinc-800 py-4 text-center text-xs">© {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.</p>
    </footer>
  );
}
