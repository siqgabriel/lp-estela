/**
 * Escala tipográfica (pacote de dezembro). TODOS os títulos de seção usam o mesmo par, no
 * tamanho de referência da Estela (o título da seção 8): linha de entrada em Bebas Regular
 * violeta + linha de impacto em Bebas Bold. Exceções maiores: VISIBILIDADE (hero) e as três
 * palavras com foto (CLAREZA, PORTAS, SEU), reduzidas.
 * - entrada 26–46 px · impacto 44–104 px · palavra com foto até ~144 px (10vw)
 * - texto corrido: Barlow 400/500, 17–18 px, cor forte, última frase em Bold
 * Entrelinha: a linha de impacto tem folga para os acentos (É, Ú) não tocarem a de entrada.
 */

export const LEAD = "block font-display font-normal uppercase leading-[1.05] text-[clamp(26px,3vw,46px)]";
export const IMPACT = "block font-display font-bold uppercase leading-[1] text-[clamp(44px,6.6vw,104px)]";
/** Palavra com foto (CLAREZA, PORTAS, SEU) — a única escala acima do impacto, além do hero. */
export const PHOTO_WORD = "block font-display font-bold uppercase leading-[0.86] text-[22vw] lg:text-[10vw]";
export const NUMERAL = "font-display font-bold leading-[0.85] text-[clamp(44px,4.6vw,72px)]";

type Tag = "h2" | "h3" | "p";

/** Título em dois pesos: linha de entrada (Regular) + linha de impacto (Bold). */
export function Title({
  lead,
  impact,
  as: As = "h2",
  className = "",
  leadClass = "",
  impactClass = "",
  leadFirst = true,
}: {
  lead?: string;
  impact: string;
  as?: Tag;
  className?: string;
  leadClass?: string;
  impactClass?: string;
  leadFirst?: boolean;
}) {
  const l = lead ? <span className={`${LEAD} ${leadClass}`}>{lead}</span> : null;
  // mt: folga entre as linhas (regra única para todos os títulos de duas linhas).
  const i = <span className={`${IMPACT} ${lead && leadFirst ? "mt-[0.14em]" : ""} ${impactClass}`}>{impact}</span>;
  return (
    <As className={className}>
      {leadFirst ? l : i}
      {lead ? " " : null}
      {leadFirst ? i : l}
    </As>
  );
}

/** Texto corrido: Barlow 17–19 px, alinhado ao eixo; a última frase do bloco vai em Bold. */
export function Prose({
  paragraphs,
  className = "",
  boldLast = true,
}: {
  paragraphs: readonly string[];
  className?: string;
  boldLast?: boolean;
}) {
  return (
    <div className={`space-y-4 font-sans text-[17px] leading-relaxed lg:text-[18px] ${className}`}>
      {paragraphs.map((p, i) => (
        <p key={p} className={boldLast && i === paragraphs.length - 1 ? "font-bold" : ""}>
          {p}
        </p>
      ))}
    </div>
  );
}

/** Botão retangular. `tone="dark"`: sobre superfície escura; `tone="field"`: sobre o campo do tema. */
export function Cta({
  href,
  children,
  tone = "field",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "field" | "dark" | "block";
  className?: string;
}) {
  const colors =
    // Utilitários (não a classe .btn-on-field) para que variantes lg: possam sobrescrever.
    tone === "dark" ? "bg-paper text-paper-ink" : tone === "block" ? "bg-field text-strong" : "bg-strong text-field";
  return (
    <a
      href={href}
      data-cta-inline
      className={`inline-block px-7 py-4 text-center font-ui text-sm font-semibold tracking-wider uppercase transition-opacity hover:opacity-90 ${colors} ${className}`}
    >
      {children}
    </a>
  );
}

/** Margens laterais padrão das seções (alinhadas ao header). */
export const GUTTER = "px-5 sm:px-8 lg:px-[4vw]";
