import type { CSSProperties } from "react";
import Image from "next/image";
import { MapPin, ShieldCheck } from "lucide-react";
import { GoogleIcon, StarRow } from "@/components/layout/Icons";
import { WhatsAppCta } from "@/components/layout/WhatsAppCta";
import { Parallax } from "@/components/motion/ScrollMotion";
import { HeroFrame } from "@/components/sections/HeroFrame";
import { hero } from "@/lib/content";
import { photos } from "@/lib/images";
import { reviewProfile } from "@/lib/reviews";
import { site } from "@/lib/site";

// hero-anima (app/globals.css, bloco "Abertura"): soma ao atraso de cada peça o da abertura, que ocupa a primeira visita
const enter = "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 motion-reduce:animate-none hero-anima";

export function Hero() {
  return (
    <section aria-labelledby="hero-titulo" className="on-dark clip-hero bg-deep relative isolate overflow-hidden text-ivory xl:h-[clamp(42rem,calc(100svh-var(--spacing-header)),50rem)]">
      {/* Fundo do ofício: a sala real do escritório, escurecida, desfocada e tingida de marinho, só atrás do retrato.
          A própria foto some por máscara antes do texto (o texto fica sobre o marinho liso, contraste AA) e no celular
          ela se apaga de cima para baixo, deixando o título no liso. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent_35%,black)] xl:left-auto xl:w-1/2 xl:[mask-image:linear-gradient(to_right,transparent,black_55%)]"
      >
        <Image
          src={photos.escritorio.src}
          alt=""
          fill
          sizes="(min-width: 1280px) 50vw, 100vw"
          className="scale-110 object-cover object-[75%_40%] opacity-20 mix-blend-luminosity brightness-[.55] blur-[5px] xl:opacity-35"
        />
      </div>
      {/* Abaixo de xl, a primeira tela segue o modelo do celular do estúdio (gmv.adv.br): tudo centralizado,
          selo, título, filete, texto em primeira pessoa, botão largo e a nota do Google logo abaixo. */}
      <div className="shell relative z-10 flex h-full flex-col items-center justify-center pt-10 pb-10 text-center xl:items-start xl:pt-0 xl:pb-notch xl:text-left">
        {/* O nome do João abre o hero (01/12/2026): a marca é ele. Antes, no computador, aqui ficava a nota do Google,
            que agora fica sob o botão em todas as larguras. O filete repete a assinatura da apresentação. */}
        <p className={`${enter} flex items-center gap-3 text-body font-semibold text-gold`}>
          <span aria-hidden="true" className="h-0.5 w-10 bg-gold" />
          {site.brand}
        </p>
        <h1 id="hero-titulo" className="mt-3 text-hero">
          {hero.title.map((line, index) => (
            <span key={line} className="-mb-2 block overflow-hidden pb-2">
              <span
                style={{ "--atraso": `${index * 110}ms` } as CSSProperties}
                className="hero-anima block motion-safe:animate-line-up sm:whitespace-nowrap"
              >
                {line}
              </span>
            </span>
          ))}
        </h1>
        <span aria-hidden="true" className="mt-7 h-px w-full max-w-lg bg-linear-to-r from-transparent via-ivory/40 to-transparent xl:bg-navy-line xl:bg-none" />
        <p className={`${enter} mt-6 max-w-lg text-lead delay-150`}>{hero.supporting}</p>
        <WhatsAppCta label={hero.action} className={`${enter} mt-8 w-full max-w-sm justify-between delay-200 xl:w-auto xl:max-w-none`} />
        <a
          href={reviewProfile.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${enter} mt-4 inline-flex min-h-11 items-center gap-2 text-small transition-colors delay-300 hover:text-gold`}
        >
          Nota {reviewProfile.rating} no
          <GoogleIcon className="size-4.5" />
          <span className="sr-only">Google</span>
          <StarRow className="text-gold" />
        </a>
        <p className={`${enter} mt-5 hidden items-start gap-3 delay-300 xl:flex`}>
          <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-gold" />
          {hero.location}
        </p>
      </div>

      {/* Retrato recortado: passa da base do hero, que o corta, e assim a descida do parallax nunca mostra o fim da foto. */}
      <Parallax className="relative mx-auto max-w-md xl:absolute xl:top-4 xl:right-[6%] xl:mx-0 xl:aspect-[1581/2159] xl:h-[106%] xl:max-w-none">
        {/* luz de recorte: separa o terno marinho do fundo marinho */}
        <span aria-hidden="true" className="bg-halo absolute inset-x-[-15%] top-[-8%] h-[85%]" />
        <HeroFrame className="absolute top-[36%] left-1/2 w-[108%] -translate-x-1/2 -translate-y-1/2" />
        <Image
          src={photos.hero.src}
          alt={photos.hero.alt}
          width={photos.hero.width}
          height={photos.hero.height}
          sizes="(min-width: 1280px) 46rem, (min-width: 640px) 28rem, 100vw"
          loading="eager"
          fetchPriority="high"
          className="relative block h-auto w-full xl:h-full"
        />
        <p className="absolute bottom-16 left-gutter flex items-center gap-3 rounded-full bg-navy-raised py-2 pr-5 pl-2 xl:top-[60%] xl:bottom-auto xl:left-[-6%]">
          <span className="flex size-9 items-center justify-center rounded-full bg-navy-line">
            <ShieldCheck aria-hidden="true" className="size-5 text-gold" />
          </span>
          {site.registry.body} {site.registry.number}
        </p>
      </Parallax>
    </section>
  );
}
