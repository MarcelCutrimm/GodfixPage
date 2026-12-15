import Image from "next/image";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Hero() {
  return (
    <section id="topo" className="board-bg">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-[1.2fr_1fr] md:py-20">
        <div>
          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-zinc-500 sm:text-5xl md:text-6xl">
            Celular ou computador com defeito? A gente resolve em {site.cidade}.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-zinc-100">
            Android, iPhone, notebook e PC. Mande o defeito pelo WhatsApp e saiba o valor antes de autorizar o conserto.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-green">
              <WhatsAppIcon />
              Pedir orçamento no WhatsApp
            </a>
            <a href="#servicos" className="btn-outline bg-white">Ver serviços</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-zinc-400">
            <li>Orçamento antes do conserto</li>
            <li>Garantia de {site.garantiaDias} dias</li>
            <li>Reparo de placa e reballing</li>
          </ul>
        </div>
        <div className="hidden justify-center md:flex ">
          <div className="rounded-3xl border border-zinc-900 bg-[#04081] p-8 shadow-xl">
            <Image src="/logo.png" alt={`Logo da ${site.nome}`} width={320} height={128} className="h-auto w-72" />
          </div>
        </div>
      </div>
    </section>
  );
}
