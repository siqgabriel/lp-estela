import { s5 } from "@/lib/content";
import { GUTTER, Prose, Title } from "@/components/system/type";

/**
 * Seção 5 (pacote de dezembro; substitui "Viver de atuação também é viver de incerteza").
 * Página cheia ink, sem foto. Título na largura toda; embaixo, texto à esquerda e, à direita,
 * a lista com o nome de cada item em negrito e a descrição embaixo, separados por fios.
 */
export function SchoolGap() {
  return (
    <section data-section="5" className="bg-ink-band text-paper">
      <div className={`${GUTTER} grid gap-12 pad-section lg:grid-cols-12 lg:gap-[3vw]`}>
        <Title lead={s5.lead} impact={s5.impact} className="lg:col-span-12" leadClass="text-lilac" />
        <Prose paragraphs={[...s5.paragraphs, s5.closing]} className="max-w-[52ch] lg:col-span-5" />
        <ul className="lg:col-span-6 lg:col-start-7">
          {s5.items.map((item) => (
            <li key={item.name} className="border-t border-paper/20 py-4 first:border-t-0 first:pt-0">
              <p className="font-sans text-lg leading-snug font-bold lg:text-[19px]">{item.name}</p>
              <p className="mt-1 font-sans text-[17px] leading-relaxed lg:text-[18px]">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
