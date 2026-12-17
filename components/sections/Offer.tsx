import { s15 } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { Cta, GUTTER, LEAD, Title } from "@/components/system/type";
import { FrameLabel } from "@/components/system/refine";

/**
 * Seção 15 — eixo vertical (58%). Campo: nome do produto e o preço em destaque, inteiro do
 * lado do campo (o eixo nunca corta dígitos). Bloco: parcelamento, o que está incluso e o CTA.
 * Sem caixa de oferta. Celular: página cheia branca, CTA em ink.
 */
export function Offer() {
  const checkout = siteConfig.checkoutUrl;
  return (
    <section id="oferta" data-section="15" className="relative isolate grid bg-field text-strong lg:grid-cols-[58%_1fr]">
      <FrameLabel className="top-7 right-5 left-5 text-accent sm:right-8 sm:left-8 lg:right-auto lg:left-[4vw]">12 MÓDULOS · 1 ANO DE ACESSO · 7 DIAS DE GARANTIA</FrameLabel>
      <div className={`${GUTTER} pt-[var(--space-section)] pb-10 lg:pb-[var(--space-section)]`}>
        <Title lead={s15.lead} impact={s15.product} leadClass="text-accent" />
        {/* Preço: valores em lib/site-config.ts (preço do primeiro mês). */}
        <p className="mt-8 flex flex-wrap items-baseline gap-x-5">
          <span className="block font-display text-[24vw] leading-[0.86] font-bold uppercase lg:text-[9vw]">{s15.price}</span>
          <span className={`${LEAD} text-accent`}>{s15.cashLabel}</span>
        </p>
      </div>

      <div className={`${GUTTER} pb-[var(--space-section)] lg:flex lg:flex-col lg:justify-end lg:bg-block lg:pt-[var(--space-section)] lg:text-on-block`}>
        <p className={`${LEAD} lg:text-[clamp(30px,2.6vw,42px)]`}>{s15.installments}</p>
        <p className="mt-6 max-w-[44ch] font-sans text-[17px] leading-relaxed font-bold lg:text-[18px]">{s15.included}</p>
        <Cta href={checkout ?? "#oferta"} tone="field" className="mt-8 w-full lg:bg-field lg:text-strong">
          {s15.cta}
        </Cta>
        {!checkout && (
          <p className="mt-3 font-ui text-xs" data-pending="checkout">
            [Pendente: link de checkout — lib/site-config.ts]
          </p>
        )}
      </div>
    </section>
  );
}
