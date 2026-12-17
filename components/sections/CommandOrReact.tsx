import { s6 } from "@/lib/content";
import { photos } from "@/lib/photos";
import { RevealPhoto } from "@/components/system/refine";
import { GUTTER, Prose, Title } from "@/components/system/type";

/**
 * Seção 6 — página cheia branca. Título no padrão único (dois pesos). Pacote de dezembro:
 * a foto lateral fica menor e o espaço vai para o texto.
 */
export function CommandOrReact() {
  return (
    <section data-section="6" className="bg-field text-strong">
      <div className={`${GUTTER} grid gap-10 pad-section lg:grid-cols-12 lg:gap-[3vw]`}>
        <div className="lg:col-span-8">
          <Title lead={s6.lead} impact={s6.impact} leadClass="text-accent" />
          <Prose paragraphs={s6.paragraphs} className="mt-8 max-w-[64ch]" />
        </div>
        <RevealPhoto
          photo={photos.ft9}
          sizes="(min-width: 1024px) 22vw, 70vw"
          objectPosition="75% 50%"
          className="aspect-[3/4] w-[70%] max-w-[340px] lg:col-span-3 lg:col-start-10 lg:w-full lg:max-w-none lg:self-end"
        />
      </div>
    </section>
  );
}
