import { s11, testimonials, testimonialVideoNames } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { GUTTER, Title } from "@/components/system/type";
import { FrameLabel } from "@/components/system/refine";
import { TestimonialVideo } from "./TestimonialVideo";

/**
 * Seção 11 — página cheia ink, só tipográfica (sem foto de banco perto das citações).
 * Citações literais em escala de leitura, desencontradas; vídeos em retângulos verticais secos.
 */
export function SocialProof() {
  return (
    <section data-section="11" className="relative bg-ink-band-deep text-paper">
      <div className={`${GUTTER} pad-section`}>
        {/* Celular: rótulo no fluxo (não encosta no título); desktop: no canto da seção. */}
        <FrameLabel className="mb-6 text-lilac max-lg:static lg:top-7 lg:right-[4vw] lg:mb-0 lg:text-right">
          JULIA MARQUES · SAMUEL GIACOMELLI · DANILO ANASTÁCIO · ILCA ÂNGELA
        </FrameLabel>
        <Title lead={s11.lead} impact={s11.impact} leadClass="text-lilac" />

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-[3vw]">
          {testimonials.map((t, i) => (
            <figure key={t.name} className={i === 0 ? "lg:col-span-6" : "lg:col-span-6 lg:col-start-7 lg:mt-[6vw]"}>
              <span aria-hidden="true" className="block font-display text-[96px] leading-[0.6] text-lilac">
                “
              </span>
              <blockquote className="mt-2 font-sans text-xl leading-relaxed font-medium lg:text-[22px]">
                {t.quote}
              </blockquote>
              <figcaption className="mt-5 font-ui text-sm font-semibold tracking-wider uppercase">
                {t.name}, {t.role}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* 4 vídeos: 2 × 2 no celular; uma fileira de 4 no desktop, encostada à direita. */}
        <ul className="mt-14 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-4 lg:mt-[4vw] lg:ml-auto lg:w-[70%] lg:gap-x-[1.2vw]">
          {testimonialVideoNames.map((name) => {
            const video = siteConfig.videos.testimonials[name];
            return (
              <li key={name}>
                {video ? (
                  <div className="aspect-[9/16] bg-ink-band">
                    <TestimonialVideo name={name} src={video.src} poster={video.poster} />
                  </div>
                ) : (
                  <div className="flex aspect-[9/16] items-end bg-ink-band p-4 ring-1 ring-paper/25 ring-inset">
                    <span className="font-ui text-xs text-lilac" data-pending="video-depoimento">
                      [Pendente: vídeo]
                    </span>
                  </div>
                )}
                <p className="mt-3 font-display text-[clamp(22px,1.7vw,28px)] leading-none font-bold uppercase">{name}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
