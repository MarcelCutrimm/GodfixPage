import Image from "next/image";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-900 bg-[#070A21]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <a href="#topo" aria-label={`${site.nome}: início`}>
          <Image src="/logo.png" alt={`Logo da ${site.nome}`} width={200} height={80} priority className="h-12 w-auto" />
        </a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-green !min-h-[44px] !px-4 !py-2 text-sm md:text-base">
          <WhatsAppIcon className="h-5 w-5" />
          WhatsApp
        </a>
      </div>
    </header>
  );
}
