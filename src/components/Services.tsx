import { site } from "@/data/site";

function Preco({ valor }: { valor: number | null }) {
  if (valor === null) return <span className="text-sm font-semibold text-zinc-600">Valor sob orçamento</span>;
  return (
    <span className="text-right">
      <span className="block text-xs text-zinc-600">a partir de</span>
      <span className="font-display text-xl font-bold text-brand-dark">R$ {valor.toLocaleString("pt-BR")}</span>
    </span>
  );
}

export function Services() {
  return (
    <section id="servicos" className="bg-silver-soft">
      <div className="section">
        <h2 className="mt-8 font-display text-4xl text-zinc-700 font-bold">Serviços e preços</h2>
        <p className="mt-3 max-w-2xl text-zinc-700">
          Valores de mão de obra a partir do que está indicado. A peça é cobrada à parte e o valor final depende do orçamento e da peça.
        </p>
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {site.servicos.map((grupo) => (
            <div key={grupo.titulo}>
              <h3 className="mb-4 font-display text-2xl font-bold text-brand-deep">{grupo.titulo}</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {grupo.itens.map((s) => (
                  <li key={s.nome} className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-200 border-l-4 border-l-brand bg-white p-4">
                    <span className="font-semibold text-zinc-900">{s.nome}</span>
                    <Preco valor={s.preco} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
