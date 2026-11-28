import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { WhatsAppCta } from "@/components/layout/WhatsAppCta";
import { network, subjectMessage } from "@/lib/content";

// Blocos com filete e aba lateral, como os diferenciais da referência Gustavo Vicelli.
// Cada bloco é um <details> nativo: abre no clique, funciona no teclado sem JavaScript
// e o texto fica no HTML para o Google mesmo com o bloco fechado.
export function Network() {
  return (
    <section aria-labelledby="rede-titulo" data-reveal-group className="shell py-section">
      <SectionHeading id="rede-titulo" title={network.title} intro={network.intro} />
      <ul className="mt-10 grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {network.areas.map((area) => (
          <li key={area.name} data-reveal>
            <details className="group relative rounded-sm border border-navy/25 bg-paper transition-colors open:border-navy/50">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-4 pr-4 pl-6 font-semibold [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="absolute top-7 -left-px h-8 w-1.5 -translate-y-1/2 rounded-r-sm bg-navy" />
                <h3 className="text-base">{area.name}</h3>
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-navy text-gold transition-transform duration-300 group-open:rotate-45">
                  <Plus aria-hidden="true" className="size-3.5" />
                </span>
              </summary>
              <p className="pr-4 pb-5 pl-6 text-sm text-navy-soft">{area.text}</p>
            </details>
          </li>
        ))}
      </ul>
      <div data-reveal className="mt-10 flex justify-center">
        <WhatsAppCta label={network.action} message={subjectMessage(network.topic)} />
      </div>
    </section>
  );
}
