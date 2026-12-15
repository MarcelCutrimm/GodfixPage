import { site } from "@/data/site";

export function Warranty() {
  return (
    <section id="garantia" className="bg-brand-deep text-white">
      <div className="section flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-3xl font-bold md:text-4xl">Garantia de {site.garantiaDias} dias no serviço</h2>
          <p className="mt-3 max-w-xl text-sky-100">
            Se o defeito voltar dentro do prazo, a gente refaz. Aparelho molhado ou com mau uso pode ter garantia diferente; combinamos tudo no orçamento.
          </p>
        </div>
        <div className="shrink-0 rounded-2xl bg-volt px-8 py-5 text-center text-zinc-950">
          <span className="block font-display text-5xl font-bold">{site.garantiaDias}</span>
          <span className="font-semibold">dias de garantia</span>
        </div>
      </div>
    </section>
  );
}
