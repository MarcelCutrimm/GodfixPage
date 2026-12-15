const passos = [
  { t: "Orçamento", d: "Você descreve o defeito pelo WhatsApp ou traz o aparelho na loja." },
  { t: "Diagnóstico", d: "Analisamos o aparelho para achar a causa real do problema." },
  { t: "Aprovação", d: "Passamos o valor e o prazo. Só seguimos se você autorizar." },
  { t: "Conserto", d: "Fazemos o reparo e testamos tudo antes de entregar." },
  { t: "Retirada", d: "Avisamos quando estiver pronto. Você retira com garantia." },
];

export function HowItWorks() {
  return (
    <section id="como-funciona">
      <div className="section">
        <h2 className="h2">Como funciona</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {passos.map((p, i) => (
            <li key={p.t} className="rounded-2xl border border-zinc-200 p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-dark font-display font-bold text-white">{i + 1}</span>
              <h3 className="mt-3 font-display text-lg text-zinc-200 font-bold">{p.t}</h3>
              <p className="mt-1 text-sm text-zinc-500">{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
