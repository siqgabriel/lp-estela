import { s17 } from "@/lib/content";
import { photos } from "@/lib/photos";
import { PhotoWord } from "@/components/system/PhotoWord";
import { Cta, GUTTER, LEAD, PHOTO_WORD } from "@/components/system/type";

/**
 * Seção 17 — foto em letra nº 3 (SEU., ft2). Papel branco com o título (linha de entrada +
 * palavra com foto, reduzida) e a base encostando na faixa ink, que leva só o CTA
 * (pacote de dezembro: as duas frases saíram).
 */
export function FinalCTA() {
  return (
    <section data-section="17" className="bg-paper text-paper-ink">
      <h2 className={`${GUTTER} pt-[var(--space-section)] lg:flex lg:items-baseline lg:gap-[2vw]`}>
        <span className={`${LEAD} mb-2 text-paper-accent lg:mb-0`}>{s17.lead}</span>{" "}
        <PhotoWord
          word={s17.word}
          photo={photos.ft2}
          position="50% 42%"
          overlay="linear-gradient(90deg, rgba(0,0,0,0) 30%, rgba(0,0,0,0.5) 62%, rgba(0,0,0,0.62) 100%)"
          className={PHOTO_WORD}
        />
      </h2>
      <div className={`${GUTTER} bg-ink-band py-10 pb-[max(var(--space-block),96px)] lg:py-[var(--space-block)]`}>
        <Cta href="#oferta" tone="dark" className="w-full lg:w-auto lg:min-w-[34vw]">
          {s17.cta}
        </Cta>
      </div>
    </section>
  );
}
