export type RestorationPhase =
  | "concluido"
  | "fase-2-criar"
  | "fase-3-podar";

export interface RestorationCluster {
  id: string;
  topic: string;
  category: string;
  archivedUrls: number;
  phase: RestorationPhase;
  action: string;
  targetPath?: string;
  note: string;
}

/**
 * Inventário real extraído das capturas públicas do Wayback Machine (2020–2026).
 */
export const RESTORATION_INVENTORY = {
  totalArchivedRows: 3000,
  uniqueRootSlugs: 1721,
  nestedAndPaginationUrls: 1121,
  taxonomyAndSystemUrls: 148,
  institutionalUrls: 8,
  assetUrls: 2,
};

export const restorationClusters: RestorationCluster[] = [
  // Concluídos (Lotes 1 e 2 — 30 artigos pilares publicados + 142 redirects 301 diretos)
  {
    id: "meli-base",
    topic: "Meliponicultura essencial (jataí, uruçu-capixaba, mandaçaia, caixas INPA, ninhos-isca, própolis)",
    category: "Meliponicultura",
    archivedUrls: 16,
    phase: "concluido",
    action: "7 guias pilares + 9 redirects 301",
    targetPath: "/meliponario",
    note: "Cobertura completa com fontes Embrapa, AMECAP-ES e diretório comparativo de espécies e pasto meliponícola.",
  },
  {
    id: "camomila-melissa",
    topic: "Camomila, erva-doce, capim-limão e melissa (infusões calmantes)",
    category: "Chás",
    archivedUrls: 28,
    phase: "concluido",
    action: "1 pilar + 27 redirects 301",
    targetPath: "/post/7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    note: "Unificado sem alegações médicas exageradas e com receita escalável.",
  },
  {
    id: "camellia",
    topic: "Chá branco, verde, vermelho e Earl Grey (Camellia sinensis)",
    category: "Chás",
    archivedUrls: 7,
    phase: "concluido",
    action: "2 pilares + 5 redirects 301",
    targetPath: "/post/cha-branco-ou-cha-verde-descubra-qual-e-a-melhor-opcao-para-a-saude",
    note: "Comparativo de oxidação, cafeína, temperatura e preparo sem amargor.",
  },
  {
    id: "hibisco",
    topic: "Chá de hibisco (Hibiscus sabdariffa) e preparo cold brew",
    category: "Chás",
    archivedUrls: 10,
    phase: "concluido",
    action: "1 pilar + 9 redirects 301",
    targetPath: "/post/aprenda-o-segredo-como-preparar-o-cha-de-hibisco-perfeito",
    note: "Cerca-viva ornamental de hibisco foi mantida separada para a Fase 2 (paisagismo).",
  },
  {
    id: "hortela",
    topic: "Hortelã-comum, hortelã-pimenta e combinações digestivas",
    category: "Chás",
    archivedUrls: 11,
    phase: "concluido",
    action: "1 pilar + 10 redirects 301",
    targetPath: "/post/cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    note: "Reúne hortelã com gengibre, abacaxi, manjericão e cuidados em vaso isolado.",
  },
  {
    id: "boldo",
    topic: "Boldo-do-chile (Peumus boldus) vs boldo-brasileiro (Plectranthus barbatus)",
    category: "Chás",
    archivedUrls: 9,
    phase: "concluido",
    action: "1 pilar + 8 redirects 301",
    targetPath: "/post/cha-de-boldo-segredos-para-usar-a-seu-favor-e-beneficios",
    note: "Inclui alertas oficiais da ANVISA sobre gestação, lactação e cálculos biliares.",
  },
  {
    id: "gengibre-curcuma",
    topic: "Gengibre, cúrcuma (açafrão-da-terra) e pimenta-preta",
    category: "Chás",
    archivedUrls: 12,
    phase: "concluido",
    action: "1 pilar + 11 redirects 301",
    targetPath: "/post/cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    note: "Decocção correta dos rizomas, piperina e distinção do açafrão verdadeiro.",
  },
  {
    id: "espinheira-carqueja",
    topic: "Espinheira-santa (Monteverdia ilicifolia) e carqueja (Baccharis trimera)",
    category: "Chás",
    archivedUrls: 10,
    phase: "concluido",
    action: "1 pilar + 9 redirects 301",
    targetPath: "/post/cha-de-espinheira-santa-e-carqueja-guia-digestivo-renisus",
    note: "Baseado na lista RENISUS/RENAME e Farmacopeia Brasileira.",
  },
  {
    id: "canela-cravo",
    topic: "Canela-do-ceilão vs Cássia, cravo, maçã e louro",
    category: "Chás",
    archivedUrls: 10,
    phase: "concluido",
    action: "1 pilar + 9 redirects 301",
    targetPath: "/post/cha-de-canela-e-cravo-ceilao-vs-cassia-e-cuidados",
    note: "Limites de cumarina e alerta para não confundir com canela-de-velho.",
  },
  {
    id: "dente-cavalinha",
    topic: "Dente-de-leão (Taraxacum officinale) e cavalinha (Equisetum arvense)",
    category: "Chás",
    archivedUrls: 9,
    phase: "concluido",
    action: "1 pilar + 8 redirects 301",
    targetPath: "/post/cha-de-dente-de-leao-e-cavalinha-preparo-e-cuidados",
    note: "Precauções renais, colheita urbana segura e uso ocasional.",
  },
  {
    id: "alecrim-baleeira-lavanda-aroeira",
    topic: "Alecrim, erva-baleeira (RENISUS), lavanda/alfazema e aroeira (RENISUS)",
    category: "Plantas e Flores",
    archivedUrls: 18,
    phase: "concluido",
    action: "4 pilares + 14 redirects 301",
    targetPath: "/post/aroeira-beneficios-naturais-e-cuidados-essenciais-para-seu-uso",
    note: "Quatro espécies centrais de jardim medicinal, aromático e pasto apícola.",
  },
  {
    id: "babosa-receitas",
    topic: "Babosa (Aloe vera) pura, retirada da aloína, guaco/mulungu e cosméticos naturais",
    category: "Receitas Naturais",
    archivedUrls: 11,
    phase: "concluido",
    action: "3 pilares + 8 redirects 301",
    targetPath: "/post/beneficios-e-cuidados-para-cultivar-babosa-em-casa",
    note: "Inclui alerta ANVISA contra ingestão caseira de babosa com aloína.",
  },
  {
    id: "paisagismo-horta-base",
    topic: "Paisagismo sazonal, bokashi/minhocário, hotel de polinizadores, jardins comestíveis, ora-pro-nóbis e frutíferas",
    category: "Paisagismo",
    archivedUrls: 21,
    phase: "concluido",
    action: "6 pilares + 15 redirects 301",
    targetPath: "/post/jabuticaba-pitanga-e-acerola-frutiferas-brasileiras-no-quintal",
    note: "Cobre adubação orgânica, jabuticaba, pitanga, acerola, acelga e PANCs.",
  },

  // Fase 2 — Novos pilares temáticos (NÃO redirecionados por serem plantas/assuntos distintos!)
  {
    id: "canela-de-velho",
    topic: "Canela-de-velho (Miconia albicans): uso tradicional, riscos e evidências",
    category: "Plantas e Flores",
    archivedUrls: 3,
    phase: "fase-2-criar",
    action: "Criar 1 artigo pilar + 2 redirects",
    note: "Mantida separada da canela especiaria (Cinnamomum) para precisão botânica e segurança.",
  },
  {
    id: "bora-e-eventos-meli",
    topic: "Abelha borá (Tetragona clavipes), eventos (CONBRAPI) e projetos escolares de meliponicultura",
    category: "Meliponicultura",
    archivedUrls: 4,
    phase: "fase-2-criar",
    action: "Criar 2 artigos pilares",
    note: "Pautas raras e originais do arquivo Naturalizou sobre espécies regionais e educação ambiental.",
  },
  {
    id: "matcha-oolong-kombucha",
    topic: "Matcha, oolong, chá mate tostado e fermentação caseira de kombucha",
    category: "Chás",
    archivedUrls: 14,
    phase: "fase-2-criar",
    action: "Criar 2 artigos pilares + redirects",
    note: "Aprofunda chás especiais e fermentados naturais com higiene segura.",
  },
  {
    id: "arnica-calendula-assapeixe",
    topic: "Arnica, calêndula, assa-peixe, sálvia e manjericão medicinal",
    category: "Plantas e Flores",
    archivedUrls: 12,
    phase: "fase-2-criar",
    action: "Criar 3 artigos pilares + redirects",
    note: "Atenção especial à diferença entre arnica-verdadeira e arnica-brasileira (uso externo).",
  },
  {
    id: "orquideas-suculentas-samambaias",
    topic: "Orquídeas, suculentas, samambaias e cerca-viva de hibisco",
    category: "Paisagismo",
    archivedUrls: 16,
    phase: "fase-2-criar",
    action: "Criar 3 artigos pilares + redirects",
    note: "Forte demanda de busca residencial sem competir com chás medicinais.",
  },
  {
    id: "maracuja-abacate-frutas",
    topic: "Maracujá (Passiflora), abacate, limão, laranja-amarga e manga no quintal",
    category: "Frutas e Horta",
    archivedUrls: 24,
    phase: "fase-2-criar",
    action: "Criar 3 artigos pilares + redirects",
    note: "Unifica benefícios reais e cultivo em solo brasileiro, removendo listas genéricas.",
  },
  {
    id: "receitas-sucos-temperos",
    topic: "Sucos naturais, leites vegetais, sais aromáticos e conservas artesanais",
    category: "Receitas Naturais",
    archivedUrls: 48,
    phase: "fase-2-criar",
    action: "Criar 5 artigos pilares + redirects",
    note: "Consolida receitas dispersas em guias práticos com ingredientes escaláveis.",
  },
  {
    id: "saude-habitos-naturais",
    topic: "Rotinas de sono, respiração, hidratação e autocuidado baseado em evidências",
    category: "Chás",
    archivedUrls: 96,
    phase: "fase-2-criar",
    action: "Criar 6 pilares YMYL + redirects",
    note: "Revisão rigorosa contra alegações clínicas sem fonte antes de republicar.",
  },

  // Fase 3 — Podar definitivamente (404 / 410 — zero redirects enganosos!)
  {
    id: "off-topic-poda",
    topic: "Temas fora do nicho (IA para empresas, moda, decoração de cozinha branca, feiras de papelaria)",
    category: "Fora do foco",
    archivedUrls: 384,
    phase: "fase-3-podar",
    action: "Manter 404 / 410 (noindex)",
    note: "Preserva a autoridade tópica do domínio segundo o Google Site Focus e políticas contra spam.",
  },
  {
    id: "nested-system-urls",
    topic: "Paginação, feeds RSS, tags, autores, URLs aninhadas e arquivos de mídia antigos",
    category: "Estrutura técnica",
    archivedUrls: 1279,
    phase: "fase-3-podar",
    action: "Fora do sitemap · Bloqueio limpo",
    note: "Nunca redirecionar paginação ou feeds antigos para a Home (evita soft-404).",
  },
];
