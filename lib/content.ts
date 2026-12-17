/**
 * Fonte da copy: content/PAGINA DE VENDAS_PERPETUO GESTAO_21-08-26.pdf, mais o pacote de
 * copy de dezembro aprovado pela Estela (2026-12-17), que prevalece nos pontos que altera
 * (ver CLAUDE.md). Não parafrasear, não inventar, não alterar preço/condições/depoimentos.
 * Preços ficam em lib/site-config.ts (preço do primeiro mês, vai mudar).
 */
import { siteConfig } from "./site-config";

export const moduleGroups = [
  {
    group: "Quem você é",
    items: [
      {
        title: "O Artista Idealizado",
        desc: "quem é você como artista, não a imagem que você acha que precisa entregar.",
      },
      {
        title: "Perfil e Monólogos",
        desc: "material que mostra quem você é, sem o risco de cair em rótulos e limitações de imagem.",
      },
    ],
  },
  {
    group: "Como você se apresenta",
    items: [
      {
        title: "Material de Trabalho",
        desc: "fotos, currículo e portfólio organizados pra comunicar, não confundir.",
      },
      {
        title: "Plataformas de Cadastro",
        desc: "como aparecer nos lugares certos, do jeito certo.",
      },
      {
        title: "Atores nas Redes Sociais",
        desc: "sua rede para relacionamento e expansão de imagem, não como feed aleatório.",
      },
    ],
  },
  {
    group: "Como você se posiciona",
    items: [
      {
        title: "Artista Empreendedor",
        desc: "pensar a própria carreira como um negócio, sem perder a arte.",
      },
      {
        title: "Mercado",
        desc: "entender como decisões de elenco realmente acontecem.",
      },
    ],
  },
  {
    group: "Como você se relaciona com quem decide",
    items: [
      {
        title: "Comunicação com Diretores de Elenco",
        desc: "como se aproximar sem parecer estar implorando uma chance.",
      },
      {
        title: "Comunicação com Agências",
        desc: "construir uma relação profissional que dura.",
      },
      {
        title: "Teste de Elenco",
        desc: "o que faz diferença no teste presencial e virtual.",
      },
    ],
  },
  {
    group: "Para onde sua carreira pode crescer",
    items: [
      {
        title: "Teatro Musical",
        desc: "uma frente a mais de trabalho, com regras próprias.",
      },
      {
        title: "Projetos Culturais",
        desc: "criar movimento quando ninguém está te chamando.",
      },
    ],
  },
] as const;

export const comparisonRows = [
  {
    reacting: "Você espera validação externa pra saber se está no caminho certo",
    deciding: "Você constrói critério próprio pra decidir o que faz sentido",
  },
  {
    reacting: "Aceita rótulos que não são seus só pra caber em alguma vaga",
    deciding: "Se apresenta a partir da sua identidade artística real",
  },
  {
    reacting: "Escolhe projetos no escuro — sem saber bem por quê nem com quem",
    deciding: "Escolhe com clareza sobre o que quer construir",
  },
  {
    reacting: "Depende de um único tipo de oportunidade aparecer",
    deciding: "Tem várias frentes possíveis ao mesmo tempo",
  },
  {
    reacting: "A carreira estagna e ninguém sabe muito bem por que",
    deciding: "A carreira tem direção — mesmo nos períodos de silêncio",
  },
] as const;

export const culturalFormats = [
  "Espetáculo",
  "Curta",
  "Longa",
  "Série",
  "Exposição",
  "Livro",
  "Podcast",
  "Festival",
  "Residência artística",
  "Circulação",
] as const;

export const testimonials = [
  {
    quote:
      "Agradeço pela escuta afinada, pela precisão e cuidado no material apresentado. Foi importante reconhecer e reorganizar esse lugar enquanto artista. Sei que agora posso desenrolar as ferramentas necessárias pra seguir de um modo mais potente na minha carreira.",
    name: "Kécia Prado",
    role: "atriz",
  },
  {
    quote:
      "Todos os aspectos técnicos que você apresenta são importantes e aplicáveis no agora. Foi um resgate do meu Eu artista. Eu estava acostumada a cursos de atuação sempre com uma visão de 'o que me falta' — com você, tive a visão de 'o que eu tenho pra oferecer'. Saí produzindo conteúdo pras minhas redes e recebendo retorno de gente que nem sabia do meu trabalho como artista.",
    name: "Lira",
    role: "atriz",
  },
] as const;

/** Exatamente 4 vídeos, nesta ordem (pacote de dezembro). Danilo Anastácio: exceção de 2026-11-25. */
export const testimonialVideoNames = ["Julia Marques", "Samuel Giacomelli", "Danilo Anastácio", "Ilca Ângela"] as const;

export const audienceQualifiers = [
  "desejam conhecer caminhos coerentes para o audiovisual;",
  "estão retornando ao mercado depois de um período de afastamento;",
  "querem orientações seguras para investir no eixo Rio-São Paulo;",
  "sentem que o preparo não está virando visibilidade na proporção que gostariam;",
  "estão cansados de moldar o próprio trabalho pra caber em rótulos que não escolheram;",
  "querem escolher e produzir os seus projetos de teatro e audiovisual;",
  "querem tomar decisões de carreira com critério, não no escuro;",
  "precisam organizar materiais, posicionamento e comunicação com o mercado;",
  "querem entender a comunicação necessária entre Plataformas de Elenco e Redes Sociais;",
  "querem saber como Diretores de Elenco e Agências escolhem atores;",
  "entendem que viver da profissão também é saber planejar e comandar a própria carreira.",
] as const;

export const deliverables = [
  { label: "12 módulos", desc: "o percurso completo do método." },
  { label: "+150 aulas gravadas", desc: "com material de apoio em PDF." },
  { label: "1 ano de acesso", desc: "pra assistir, rever, aplicar e voltar quando precisar." },
  { label: "Suporte via chat da plataforma", desc: "pra tirar dúvidas ao longo da jornada direto com a Estela." },
] as const;

export const bonuses = [
  {
    title: "Bônus — E-book Passo a Passo para a Carreira de Ator",
    desc: "Um material complementar pra consultar quando quiser e que transforma o que você aprendeu nos Módulos em passos mais firmes na sua carreira.",
  },
] as const;

export const faqItems = [
  { q: "O curso é presencial ou online?", a: "100% online." },
  { q: "Por quanto tempo tenho acesso?", a: "1 ano." },
  {
    q: "Quantos módulos e aulas existem?",
    a: "12 módulos, com mais de 150 aulas gravadas e material de apoio em PDF.",
  },
  { q: "Existe suporte?", a: "Sim – chat de apoio direto na plataforma com a Estela." },
  {
    q: "Preciso ter experiência em atuação?",
    a: "Não. Embora algumas questões sejam melhor compreendidas por quem já teve experiências em teatro ou audiovisual, muitos dos conhecimentos apresentados no curso serão importantes justamente antes de você ingressar no mercado de trabalho. Ter essa preparação desde o início pode ajudar a construir uma trajetória profissional mais consciente e organizada.",
  },
  {
    q: "O curso garante testes, convites ou trabalhos?",
    a: "Não — e ninguém sério promete isso, porque essa decisão é do mercado. O Gestão de Carreira trabalha o que está sob o seu controle: como você se apresenta, se posiciona, se prepara e direciona os próprios movimentos.",
  },
  { q: "É possível parcelar?", a: "Sim, em até 12x." },
  {
    q: "E se eu perceber que o curso não é pra mim?",
    a: "Você tem 7 dias de garantia incondicional. Reembolso integral, sem perguntas.",
  },
  {
    q: "Como recebo o bônus?",
    a: "Ele já faz parte da oferta: o e-book Passo a Passo para a Carreira de Ator.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Seções reformuladas (etapa 4). Texto literal do PDF; a divisão em   */
/* linhas é tratamento visual e não altera palavras nem pontuação.     */
/* ------------------------------------------------------------------ */

/** Seção 1 — Hero. Headline: "TRANSFORME SEU PREPARO ARTÍSTICO EM VISIBILIDADE NO MERCADO." */
export const hero = {
  lead: "TRANSFORME SEU PREPARO ARTÍSTICO EM",
  word: "VISIBILIDADE",
  wordMobileLines: ["VISIBI", "LIDADE"],
  impact: "NO MERCADO.",
  subheadline: "O caminho para o seu trabalho chegar até quem importa, sem depender de sorte.",
  videoIntro: "Nesta aula você vai descobrir 3 coisas que fazem um ator ser lembrado.",
  /** Pacote de dezembro: o botão sob o vídeo leva o texto do CTA da oferta. */
  cta: "QUERO ENTRAR NO GESTÃO DE CARREIRA",
} as const;

/** Seção 4. Título: "O MERCADO PRECISA CONSEGUIR LER VOCÊ COM CLAREZA." */
export const marketClarity = {
  lead: "O MERCADO PRECISA CONSEGUIR",
  impact: "LER VOCÊ COM",
  word: "CLAREZA.",
  paragraphs: [
    "E é exatamente isso que o curso faz: as aulas ajudam você a traduzir o que você é artisticamente para uma linguagem que o mercado reconhece.",
    "Não é sobre mudar quem você é. É sobre deixar de esconder quem você é por trás de um material que não comunica, de uma presença que não chega, de um posicionamento que não existe.",
  ],
} as const;

/** Seção 7. */
export const comparison = {
  lead: "DUAS FORMAS DE",
  impact: "TRATAR A CARREIRA.",
  reactingHeader: "REAGINDO ÀS OPORTUNIDADES",
  decidingHeader: "DECIDINDO A PRÓPRIA CARREIRA",
  closing: [
    "As duas colunas descrevem a mesma profissão.",
    "A diferença é quem está no comando dela.",
  ],
  closingImpact: "O Gestão de Carreira é o que coloca você no comando.",
} as const;

/**
 * CTAs literais do PDF, por seção. O CTA fixo (celular) e o do header levam ao
 * #oferta e usam o texto do CTA da oferta, para a mesma ação ter o mesmo nome.
 */
export const ctas = {
  s1: "QUERO ENTRAR NO GESTÃO DE CARREIRA",
  s15: "QUERO ENTRAR NO GESTÃO DE CARREIRA",
  s17: "QUERO COMEÇAR AGORA",
} as const;

/* Seções 2–19 (reformulação). Texto literal do PDF. */

export const s2 = {
  lead: "VOCÊ SABE ATUAR.",
  impact: "MAS O MERCADO SABE QUEM VOCÊ É?",
  paragraphs: [
    "A maioria da classe foi preparada pra entrar em cena. Pouquíssimos foram preparados pra tudo que acontece fora dela.",
    "Como se apresentar. Como ser lembrado. Como fazer um diretor de elenco entender, em poucos minutos de material, o que você levou anos pra construir.",
    "Atores precisam, antes de tudo, reconhecer o valor que têm. Cada artista carrega uma combinação única de perfil, singularidade, linguagem própria e um espaço legítimo a ocupar no mercado. Essa singularidade é o ativo mais importante.",
    "Com essa clareza, é preciso aprender a sustentar a carreira com planejamento, posicionamento e autonomia. Essa autonomia nasce quando se constrói um mercado pessoal: desenvolvendo projetos, reconhecendo o seu público, ampliando oportunidades e se tornando visível numa continuidade crescente. O seu público é o segundo ativo mais importante.",
    "Essa parte da profissão também se aprende. Só nunca esteve no caminho que você já percorreu.",
    "O Gestão de Carreira foi criado exatamente pra preencher essa lacuna.",
  ],
} as const;

/** Nova seção depois da 2 (pacote de dezembro). */
export const s2b = {
  lead: "TALVEZ VOCÊ SE",
  impact: "RECONHEÇA AQUI.",
  paragraphs: [
    "Você se preparou. Investiu em conhecimento. Investiu em técnica. Tem projetos. Quer fazer ou já faz audiovisual. E mesmo assim, a carreira não se movimenta como você esperava.",
    "O mercado não lê somente seu potencial. Ele precisa de posicionamento e coerência. Se você está confuso sobre o que entrega, o mercado vai estar confuso sobre o que você oferece. E ninguém ensinou você a resolver isso.",
  ],
} as const;

export const s3 = {
  lead: "QUAL O CUSTO DE SE MOLDAR",
  impact: "PRA CABER?",
  paragraphs: [
    "Tem gente com anos de teatro e audiovisual nas costas que, mesmo assim, sente que não faz parte do meio de verdade.",
    "Na tentativa de agradar quem contrata, vai moldando o próprio trabalho. Aceita rótulos que não escolheu. Tenta virar “o tipo” que alguém está procurando naquele momento.",
    "E, sem perceber, isso deixa o trabalho parecido com o de qualquer outro nome na lista — mais fácil de esquecer.",
    "As escolhas de carreira acabam virando apostas no escuro — qual projeto topar, por que topar, com quem topar. Decididas na pressa, sem critério nenhum por trás.",
  ],
} as const;

/** Seção 5 (pacote de dezembro): substitui "Viver de atuação também é viver de incerteza". */
export const s5 = {
  lead: "O QUE NENHUMA",
  impact: "ESCOLA DE TEATRO ENSINA.",
  paragraphs: [
    "Estela Albani passou 18 anos do outro lado da mesa. Como Diretora de Elenco e Cultural no Rio de Janeiro, viu inúmeros atores perderem oportunidades porque seu material não comunicava o suficiente e eles não sabiam falar do seu diferencial.",
    "Entre materiais genéricos e perfis sem identidade, atores mandavam e-mails e mensagens para Diretores de Elenco sem nunca dar em nada.",
  ],
  closing: "Este Curso de Gestão de Carreira nasceu pra isso: pra traduzir o artista pro mercado e o mercado pro artista.",
  items: [
    { name: "Sua assinatura artística", desc: "Aquilo que só você entrega e que nenhum outro ator repete." },
    {
      name: "Como o mercado funciona",
      desc: "Entenda como Diretores de Elenco pensam, o que observam e como as decisões de elenco acontecem.",
    },
    { name: "Seu material de trabalho", desc: "Cada ponto de contato com o mercado precisa ter a mesma identidade." },
    {
      name: "Seu posicionamento profissional",
      desc: "Saiba escolher projetos, se comunicar com segurança, compreender seu valor e negociá-lo com profissionalismo.",
    },
    {
      name: "Projetos alinhados",
      desc: "Desenvolva projetos que expressem sua identidade e construam uma relação consistente com o público.",
    },
    {
      name: "Sua independência",
      desc: "Construa uma carreira que não dependa apenas de convites ou validações externas. Com clareza e intenção.",
    },
  ],
} as const;

/** "COMANDAR A CARREIRA OU SÓ REAGIR A ELA." em dois pesos, como os demais títulos. */
export const s6 = {
  lead: "COMANDAR A CARREIRA",
  impact: "OU SÓ REAGIR A ELA.",
  paragraphs: [
    "Existe uma diferença entre esperar ser escolhido e decidir, você mesmo, o próximo passo.",
    "Quando um ator assume a posição de quem conduz — e não só de quem reage — ele para de depender inteiramente da validação de quem está do outro lado da mesa. E começa a criar um percurso para o próprio mercado.",
    "Isso muda o tipo de trabalho que aparece.",
    "E muda também o espaço que a sua voz ocupa nele.",
    "É exatamente essa mudança de postura — de reativa pra ativa — que o curso treina, passo a passo.",
  ],
} as const;

export const s8 = {
  lead: "O CAMINHO DE QUEM DEIXA DE ESPERAR",
  impact: "E COMEÇA A CONDUZIR.",
  intro: "O Gestão de Carreira reúne 12 módulos — não como uma lista de aulas soltas, mas como um percurso.",
  /** Título sobre a lista de módulos (pacote de dezembro: só "CONTEÚDO"). */
  contentImpact: "CONTEÚDO",
} as const;

export const s9 = {
  lead: "VÁRIAS",
  word: "PORTAS,",
  impact: "NÃO UMA SÓ.",
  paragraphs: [
    "Repara: dentro do próprio método já existem caminhos diferentes — mercado tradicional de elenco, teatro musical, projetos culturais, redes sociais como uma emissora de valor.",
    "Cada módulo que você atravessa não é só conhecimento a mais. É mais um caminho pelo qual sua carreira pode acontecer.",
    "Quando você depende de uma porta só, cada “não” tem o peso da carreira inteira.",
    "Quando você constrói várias, nenhum “não” isolado consegue te parar.",
    "É isso que os módulos multiplicam, um a um.",
  ],
} as const;

export const s10 = {
  lead: "CRIATIVIDADE TAMBÉM É",
  impact: "ESTRATÉGIA.",
  opening: ["Você é o artista que faz acontecer?", "O mercado não está devendo oportunidades pra você.", "O mercado está esperando projetos."],
  ideas: "Todo artista acumula ideias. Mas poucos sabem transformar uma ideia em projeto viável — sem esperar aprovação, edital ou lei.",
  formatsLead: "Um bom projeto pode virar",
  /** "espetáculo. Curta. Longa. Série. Exposição. Livro. Podcast. Festival. Residência artística. Circulação." */
  formats: ["espetáculo.", "Curta.", "Longa.", "Série.", "Exposição.", "Livro.", "Podcast.", "Festival.", "Residência artística.", "Circulação."],
  paragraphs: [
    "Será que alguém precisa esperar a aprovação de um edital pra começar? Ou já pode criar motivos pro mercado olhar na sua direção?",
    "Enquanto uma aprovação não chega, também dá pra criar as próprias oportunidades — movimentar ideias, formar parcerias, fazer o mercado reparar no seu trabalho.",
    "Muitos artistas não esperam mais testes, editais ou convites. Eles escrevem, produzem, filmam, dirigem, se associam, inventam caminhos — e fazem projetos acontecerem.",
    "É esse tipo de movimento que o módulo de Projetos Culturais ajuda você a criar.",
  ],
} as const;

export const s11 = { lead: "QUEM JÁ PASSOU", impact: "POR AQUI." } as const;

export const s12 = {
  impact: "PRA QUEM É.",
  intro: "Para atores e atrizes, maiores de 18 anos, estudantes e profissionais de artes dramáticas.",
  closing: "Se isso te descreve, o Método Gestão foi construído pra você.",
  disclaimerTitle: "AVISO DE RESPONSABILIDADE",
  disclaimer:
    "O acesso à plataforma é destinado exclusivamente a maiores de 18 anos. A CONTRATADA não se responsabiliza pelo acesso ou utilização dos conteúdos por menores de idade, uma vez que não possui meios de controle sobre a identidade ou a faixa etária dos usuários que realizam a aquisição.",
} as const;

export const s13 = {
  lead: "TUDO QUE VAI ESTAR",
  impact: "NAS SUAS MÃOS.",
  bonusIntro: "E ainda tem um bônus:",
} as const;

export const s14 = {
  lead: "QUEM É",
  impact: "ESTELA ALBANI",
  paragraphs: [
    "Estela Albani trabalhou 18 anos como Diretora de Elenco e Cultural no Rio de Janeiro. Viu de perto como as decisões são tomadas. Quem é lembrado e por quê. Quem é descartado e por quê. O que faz um Diretor de Elenco parar no material de um ator ou passar pro próximo em minutos.",
    "Em 2002, criou o primeiro curso de Orientação de Imagem e Carreira para atores do Rio de Janeiro. Naquela época, ninguém falava sobre isso. Ator era preparado somente para atuar. Ela achou que isso não fazia sentido. E passou os últimos 25 anos construindo e comunicando formas pra resolver essa lacuna.",
    "Hoje é mentora, consultora de imagem e carreira, e terapeuta integrativa. Trabalha com o que está na superfície — material, posicionamento, estratégia — e com o que está embaixo: as crenças, os medos, os padrões emocionais que travam uma carreira mesmo quando o talento está ali.",
    "Não tem fórmula. Tem experiência dos dois lados da mesa. E um olhar que combina estratégia com sensibilidade, porque a carreira de um artista não se resolve só por um lado.",
  ],
} as const;

export const s15 = {
  lead: "GARANTA SEU ACESSO.",
  product: "GESTÃO DE CARREIRA",
  price: siteConfig.pricing.cash,
  cashLabel: "à vista",
  installments: `${siteConfig.pricing.installments} em ${siteConfig.pricing.installmentsCount}x`,
  included: "1 ano de acesso, 12 módulos, mais de 150 aulas, material de apoio, suporte com a Estela e o Bônus que você acabou de conhecer – tudo incluso.",
  cta: "QUERO ENTRAR NO GESTÃO DE CARREIRA",
} as const;

export const s16 = {
  lead: "7 DIAS DE GARANTIA.",
  impact: "100% DE REEMBOLSO.",
  paragraphs: [
    "Se apesar de tudo, você ainda tiver dúvida, saiba que você tem 7 dias de garantia incondicional. Se, nesse prazo, você sentir que não é pra você, é só avisar. Devolvemos 100% do valor, sem perguntas.",
  ],
  closing: "O risco é nosso.",
} as const;

export const s17 = {
  lead: "O PRÓXIMO PASSO É",
  word: "SEU.",
  cta: "QUERO COMEÇAR AGORA",
} as const;

export const s18 = {
  impact: "MAIS ALGUMA DÚVIDA?",
  paragraphs: ["Estamos prontos para responder qualquer pergunta.", "É só chamar a gente no botão do WhatsApp aqui do lado."],
} as const;

/** "FAQ - PERGUNTAS FREQUENTES": a quebra de linha substitui o hífen separador. */
export const s19 = { lead: "FAQ", impact: "PERGUNTAS FREQUENTES" } as const;

/** Faixas infinitas (texto do PDF: títulos dos módulos e itens da oferta). */
export const marqueeModules = moduleGroups.flatMap((g) => g.items.map((i) => i.title.toUpperCase()));
export const marqueeOffer = [
  "12 MÓDULOS",
  "+150 AULAS GRAVADAS",
  "1 ANO DE ACESSO",
  "SUPORTE VIA CHAT DA PLATAFORMA",
  "7 DIAS DE GARANTIA",
] as const;
