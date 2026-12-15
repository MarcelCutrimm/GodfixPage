"use client";
import { useState } from "react";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

const tipos = ["Celular Android", "iPhone", "Notebook", "Computador (PC)"];
const campo = "mt-1 w-full rounded-xl border-2 border-zinc-300 bg-white px-4 py-3 text-base focus:border-brand-dark";

export function QuoteForm() {
  const [tipo, setTipo] = useState(tipos[0]);
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [defeito, setDefeito] = useState("");

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    const msg =
      `Olá, ${site.nome}! Quero um orçamento.\n\n` +
      `Aparelho: ${tipo}\nMarca: ${marca}\nModelo: ${modelo}\nDefeito: ${defeito}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="orcamento" className="bg-silver-soft">
      <div className="section max-w-3xl">
        <h2 className="mt-8 font-display text-2xl text-zinc-700 font-bold">Orçamento rápido</h2>
        <p className="mt-3 text-zinc-700">Preencha e toque no botão. A mensagem abre pronta no seu WhatsApp, nada é enviado por este site.</p>
        <form onSubmit={enviar} className="mt-8 grid gap-4 rounded-3xl border border-zinc-200 bg-white p-5 sm:grid-cols-2 md:p-8">
          <label className="font-semibold">Tipo de aparelho
            <select value={tipo} onChange={(e) => setTipo(e.target.value)} className={campo}>
              {tipos.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="font-semibold">Marca
            <input required value={marca} onChange={(e) => setMarca(e.target.value)} placeholder="Ex.: Samsung, Apple, Dell" className={campo} />
          </label>
          <label className="font-semibold sm:col-span-2">Modelo
            <input required value={modelo} onChange={(e) => setModelo(e.target.value)} placeholder="Ex.: Galaxy A15, iPhone 11, Inspiron 15" className={campo} />
          </label>
          <label className="font-semibold sm:col-span-2">Qual é o defeito?
            <textarea required rows={3} value={defeito} onChange={(e) => setDefeito(e.target.value)} placeholder="Ex.: não carrega, tela quebrada, não liga" className={campo} />
          </label>
          <button type="submit" className="btn-green sm:col-span-2">
            <WhatsAppIcon />
            Enviar pelo WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
