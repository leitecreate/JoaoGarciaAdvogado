import Image from "next/image";
import { WhatsAppCta } from "@/components/layout/WhatsAppCta";
import { contact } from "@/lib/content";
import { photos } from "@/lib/images";

// Chamada final, curta: uma pergunta, uma linha e o botão. Telefone e Instagram ficam só no rodapé, logo abaixo.
export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" data-reveal-group className="on-dark relative isolate overflow-hidden bg-navy py-16 text-ivory lg:py-20">
      <Image src={photos.leitura.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/85" />
      <div className="shell flex flex-col items-center text-center">
        <h2 id="contato-titulo" data-reveal className="text-head font-semibold">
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
