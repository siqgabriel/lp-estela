import { s2b } from "@/lib/content";
import { GUTTER, Prose, Title } from "@/components/system/type";

/**
 * Nova seção depois da 2 (pacote de dezembro): só tipográfica, sem foto.
 * Página cheia ink: título à esquerda, texto à direita apontando para ele.
 */
export function Recognize() {
  return (
    <section data-section="2b" className="bg-ink-band-deep text-paper">
      <div className={`${GUTTER} grid gap-10 pad-section lg:grid-cols-12 lg:gap-[3vw]`}>
        <Title lead={s2b.lead} impact={s2b.impact} className="lg:col-span-6" leadClass="text-lilac" />
        <Prose paragraphs={s2b.paragraphs} boldLast={false} className="max-w-[56ch] lg:col-span-5 lg:col-start-8 lg:self-end" />
      </div>
    </section>
  );
}
