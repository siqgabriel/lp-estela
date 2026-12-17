/**
 * Configuração do site e pendências externas.
 *
 * Tudo que depende de material do cliente fica aqui, com `null` como
 * placeholder explícito. `next.config.ts` lista os itens pendentes no build.
 */

export type TestimonialVideoFiles = { src: string; poster: string };
/** Vídeo próprio (não YouTube): arquivo e capa. Sem faixa de legendas. */
export type VideoFile = { src: string | null; poster: string | null };

export const siteConfig = {
  url: "https://lp-estela.vercel.app",
  name: "Gestão de Carreira | Estela Albani",
  shortName: "Gestão de Carreira",
  author: "Estela Albani",
  /** Headline e subheadline da seção 1 do PDF. */
  description:
    "Transforme seu preparo artístico em visibilidade no mercado. O caminho para o seu trabalho chegar até quem importa, sem depender de sorte.",
  locale: "pt_BR",

  /**
   * Preço (seção 15, JSON-LD). Pacote de dezembro: preço do primeiro mês, vai mudar.
   * `value` é o número do JSON-LD (à vista).
   */
  pricing: {
    cash: "R$ 197",
    value: "197",
    installments: "R$ 224",
    installmentsCount: 12,
  },

  /** Link de compra (seção 15). */
  checkoutUrl: null as string | null,

  /** WhatsApp (seção 18 e botão flutuante). Formato: só dígitos, com DDI. */
  whatsappNumber: null as string | null,

  videos: {
    /** Vídeo de vendas da seção 1: arquivo próprio (ex.: "/video/vendas.mp4") e capa (ex.: "/video/vendas.jpg"). */
    sales: { src: null, poster: null } as VideoFile,
    /** Vídeos de depoimento da seção 11 (exatamente 4, nesta ordem; pacote de dezembro). */
    testimonials: {
      "Julia Marques": { src: "/video/julia-marques.mp4", poster: "/video/julia-marques.jpg" } as TestimonialVideoFiles | null,
      "Samuel Giacomelli": { src: "/video/samuel-giacomelli.mp4", poster: "/video/samuel-giacomelli.jpg" } as TestimonialVideoFiles | null,
      "Danilo Anastácio": { src: "/video/danilo-anastacio.mp4", poster: "/video/danilo-anastacio.jpg" } as TestimonialVideoFiles | null,
      "Ilca Ângela": null as TestimonialVideoFiles | null,
    },
  },

  /** Dados legais do rodapé. */
  legal: {
    company: null as string | null,
    cnpj: null as string | null,
    termsUrl: null as string | null,
    privacyUrl: null as string | null,
  },
};

export function whatsappLink(): string | null {
  return siteConfig.whatsappNumber ? `https://wa.me/${siteConfig.whatsappNumber}` : null;
}

/** Itens ainda sem valor real, em português, para o aviso do build. */
export function pendingItems(): string[] {
  const items: string[] = [];
  if (!siteConfig.checkoutUrl) items.push("link de checkout (seção 15)");
  if (!siteConfig.whatsappNumber) items.push("número do WhatsApp (seção 18)");
  if (!siteConfig.videos.sales.src) items.push("vídeo de vendas: arquivo (seção 1)");
  if (!siteConfig.videos.sales.poster) items.push("vídeo de vendas: capa (seção 1)");
  for (const [name, video] of Object.entries(siteConfig.videos.testimonials)) {
    if (!video) items.push(`vídeo de depoimento: ${name} (seção 11)`);
  }
  for (const [key, value] of Object.entries(siteConfig.legal)) {
    if (!value) items.push(`dado legal do rodapé: ${key}`);
  }
  return items;
}
