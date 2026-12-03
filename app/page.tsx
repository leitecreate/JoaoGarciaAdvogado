import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Services } from "@/components/sections/Services";
import { Reviews } from "@/components/sections/Reviews";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Office } from "@/components/sections/Office";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { faqJsonLd, jsonLdScript } from "@/lib/seo";

// Ordem de 03/12/2026 (posicionamento de escritório para empresas, pedido do Leite): o que faço → quem sou → como
// funciona → quem já foi atendido → dúvidas → onde atendo → contato. "Sobre" subiu para logo depois da Atuação (a marca é
// o João) e "Outras áreas do Direito" saiu da página (consumidor, família, bancário etc. davam a ideia de quem faz de
// tudo; a apresentação já diz que ele indica colegas para outras especialidades). A seção está no commit c600bb4.
// Fundos: claro e escuro se alternam; Avaliações e Atendimento (escuros, com entalhe) vêm sempre depois de uma seção clara.
export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Intro />
        <Services />
        <About />
        <Process />
        <Reviews />
        <Faq />
        <Office />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <RevealObserver />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd())} />
    </>
  );
}
