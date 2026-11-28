import { SectionHeading } from "@/components/layout/SectionHeading";
import { WhatsAppCta } from "@/components/layout/WhatsAppCta";
import { process } from "@/lib/content";

// Linha do tempo em toda a largura do site, sem foto: a foto do João vem logo abaixo, no Sobre.
export function Process() {
  return (
    <section id="como-funciona" aria-labelledby="como-funciona-titulo" data-reveal-group className="px-gutter py-section xl:px-20">
      <SectionHeading id="como-funciona-titulo" title={process.title} intro={process.intro} />
      {/* Etapas como num documento: filete fino, numeral em serifa e o texto. Sem círculos nem linha do tempo. */}
      <ol className="mx-auto mt-14 grid max-w-(--container-page) gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
        {process.steps.map((step, index) => (
          <li key={step.name} data-reveal className="border-t border-navy/20 pt-5">
            <span aria-hidden="true" className="font-display text-head leading-none text-gold-deep">
              {index + 1}
            </span>
            <h3 className="mt-4 text-lead">{step.name}</h3>
            <p className="mt-2 text-navy-soft">{step.text}</p>
          </li>
        ))}
      </ol>
      <div data-reveal className="mt-12 flex justify-center">
        <WhatsAppCta label="Começar pelo WhatsApp" />
      </div>
    </section>
  );
}
