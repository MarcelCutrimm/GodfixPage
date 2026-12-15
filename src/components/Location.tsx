import { site, isTodo } from "@/data/site";
import { mapsLink } from "@/lib/whatsapp";

export function Location() {
  return (
    <section id="onde-estamos">
      <div className="section grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="mt-3 font-display text-lg text-zinc-200 font-bold">Onde estamos</h2>
          <p className="mt-3 font-display text-lg text-zinc-200 font-bold">
            {isTodo(site.endereco) ? `${site.cidade} - ${site.estado} (endereço completo pelo WhatsApp)` : `${site.endereco}, ${site.cidade} - ${site.estado}`}
          </p>
          <a href={mapsLink()} target="_blank" rel="noopener noreferrer" className="btn-blue mt-6">Como chegar</a>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-brand-deep">Horário de atendimento</h3>
          <ul className="mt-3 divide-y divide-zinc-200 rounded-2xl border border-zinc-200">
            {site.horarios.map((h) => (
              <li key={h.dias} className="flex justify-between gap-4 p-4 mt-3 font-display text-lg text-zinc-200 font-bold">
                <span className="font-semibold">{h.dias}</span>
                <span>{isTodo(h.horas) ? "Consulte no WhatsApp" : h.horas}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
