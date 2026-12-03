import Image from "next/image";
import { WhatsAppCta } from "@/components/layout/WhatsAppCta";
import { contact } from "@/lib/content";
import { photos } from "@/lib/images";

// Chamada final, curta: uma pergunta, uma linha e o botão. Telefone e Instagram ficam só no rodapé, logo abaixo.
// Fundo: a sala do escritório (03/12/2026), escurecida e desfocada como no hero. Antes era a foto do João lendo, que
// nesta faixa baixa cortava o rosto no nariz no computador. A foto tem uma pessoa de costas junto à porta de vidro, sem
// confirmação de quem é: por isso fica desfocada, como no hero. Enquadramento em 35% da altura: de 375 a 2560 px a
// silhueta não é cortada na cabeça (seção de ~340–370 px).
export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" data-reveal-group className="on-dark relative isolate overflow-hidden bg-navy py-16 text-ivory lg:py-20">
      <Image src={photos.escritorio.src} alt="" fill sizes="100vw" className="-z-20 scale-105 object-cover object-[50%_35%] blur-[3px] saturate-50" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/85" />
      <div className="shell flex flex-col items-center text-center">
        <h2 id="contato-titulo" data-reveal className="text-head">
          {contact.title}
        </h2>
        <p data-reveal className="mt-3 max-w-[56ch] text-mist">
          {contact.text}
        </p>
        <WhatsAppCta label={contact.action} className="mt-8" />
      </div>
    </section>
  );
}
