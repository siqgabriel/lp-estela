import { s3 } from "@/lib/content";
import { photos } from "@/lib/photos";
import { RevealPhoto } from "@/components/system/refine";
import { GUTTER, Prose, Title } from "@/components/system/type";

/**
 * Seção 3 — página cheia ink. Uma foto só, de tamanho moderado, à esquerda (pacote de
 * dezembro: menos fotos, menores); o título em pergunta e o texto à direita.
 */
export function CostOfFitting() {
  return (
    <section data-section="3" className="bg-ink-band text-paper">
      <div className={`${GUTTER} grid gap-10 pad-section lg:grid-cols-12 lg:gap-[3vw]`}>
        <RevealPhoto
          photo={photos.ft6}
          sizes="(min-width: 1024px) 26vw, 70vw"
          objectPosition="50% 22%"
          className="aspect-[4/5] w-[70%] max-w-[340px] lg:col-span-4 lg:w-full lg:max-w-none lg:self-start"
        />
        <div className="lg:col-span-7 lg:col-start-6">
          <Title lead={s3.lead} impact={s3.impact} leadClass="text-lilac" />
          <Prose paragraphs={s3.paragraphs} className="mt-8 max-w-[56ch]" />
        </div>
      </div>
    </section>
  );
}
