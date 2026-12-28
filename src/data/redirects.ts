import type { RedirectRule } from "../lib/redirects";

/**
 * Mapa único de redirecionamentos permanentes (301) — sem cadeias nem duplos redirects.
 * Todo `toSlug` aponta DIRETAMENTE para um dos 21 artigos pilares canônicos publicados.
 */
export const redirectRules: RedirectRule[] = [
  // Meliponicultura -> destinos canônicos diretos
  {
    fromSlug: "a-importancia-dos-cavaletes-protegendo-suas-colmeias-de-umidade-e-pragas",
    toSlug: "caixas-racionais-o-guia-para-escolher-o-lar-perfeito-para-suas-abelhas",
    reason: "Incorporado ao guia completo de caixas racionais e cavaletes.",
  },
  {
    fromSlug: "as-5-melhores-especies-de-abelhas-nativas-para-quem-esta-comecando",
    toSlug: "abelha-jatai-tetragonisca-angustula-o-guia-definitivo-da-abelha-dos-iniciantes",
    reason: "Consolidado no guia da abelha jataí e no diretório /meliponario.",
  },
  {
    fromSlug: "geopropolis-da-melipona-capixaba-ciencia-e-biodiversidade",
    toSlug: "mulheres-na-meliponicultura-conectando-sustentabilidade-empreendedorismo-e-empoderamento-feminino",
    reason: "Unificado no especial da uruçu-capixaba (Melipona capixaba).",
  },
  {
    fromSlug: "atrativo-para-abelhas-nativas-vale-a-pena-em-2025",
    toSlug: "como-fazer-e-instalar-ninhos-isca-para-capturar-enxames-naturalmente",
    reason: "Consolidado no guia de ninhos-isca e loção atrativa natural.",
  },
  {
    fromSlug: "colmeias-fortes-como-triunfar-na-meliponicultura-em-2025",
    toSlug: "como-fazer-e-instalar-ninhos-isca-para-capturar-enxames-naturalmente",
    reason: "Unificado no guia prático de atração ética e consolidação de colônias.",
  },
  {
    fromSlug: "a-incrivel-sociedade-das-abelhas-castas-ciclo-de-vida-e-comunicacao",
    toSlug: "apicultura-e-meliponicultura-entenda-as-principais-diferencas-e-vantagens",
    reason: "Incorporado à seção de castas e organização social.",
  },
  {
    fromSlug: "de-alvado-a-sambura-o-dicionario-essencial-do-meliponicultor",
    toSlug: "apicultura-e-meliponicultura-entenda-as-principais-diferencas-e-vantagens",
    reason: "Incorporado ao dicionário essencial de meliponicultura.",
  },
  {
    fromSlug: "10-motivos-pelos-quais-a-meliponicultura-pode-mudar-sua-relacao-com-a-natureza",
    toSlug: "apicultura-e-meliponicultura-entenda-as-principais-diferencas-e-vantagens",
    reason: "Consolidado no comparativo entre apicultura e meliponicultura.",
  },
  {
    fromSlug: "as-ferramentas-indispensaveis-para-o-manejo-seguro-do-seu-meliponario",
    toSlug: "apicultura-e-meliponicultura-entenda-as-principais-diferencas-e-vantagens",
    reason: "Unificado na lista de kit básico de manejo.",
  },

  // Paisagismo & Polinizadores -> destinos canônicos diretos
  {
    fromSlug: "como-projetar-um-jardim-que-suporte-o-ciclo-de-vida-dos-polinizadores-e-ajude-a-natureza",
    toSlug: "como-construir-um-hotel-para-insetos-polinizadores-e-ajudar-seu-jardim",
    reason: "Consolidado no guia de hotel de insetos e jardim para polinizadores.",
  },
  {
    fromSlug: "como-criar-um-jardim-para-atrair-beija-flores-e-valorizar-seu-espaco",
    toSlug: "como-construir-um-hotel-para-insetos-polinizadores-e-ajudar-seu-jardim",
    reason: "Incorporado à seção de flores tubulares para abelhas e beija-flores.",
  },
  {
    fromSlug: "adubo-bokashi-plus-o-melhor-para-suas-plantas-em-2025",
    toSlug: "adubacao-organica-em-paisagismo-dicas-para-um-jardim-mais-saudavel",
    reason: "Integrado ao guia de adubação orgânica, bokashi e minhocário.",
  },
  {
    fromSlug: "aprenda-a-fazer-um-minhocario-sustentavel-e-transforme-residuos-organicos-em-adubo-de-qualidade",
    toSlug: "adubacao-organica-em-paisagismo-dicas-para-um-jardim-mais-saudavel",
    reason: "Incorporado ao pilar de solo vivo e compostagem doméstica.",
  },
  {
    fromSlug: "como-fazer-compostagem-de-folhas-para-adubo-organico-passo-a-passo-facil",
    toSlug: "adubacao-organica-em-paisagismo-dicas-para-um-jardim-mais-saudavel",
    reason: "Consolidado no guia de compostagem aeróbia e húmus.",
  },
  {
    fromSlug: "controle-de-pragas-em-jardins-paisagisticos-dicas-para-proteger-suas-plantas",
    toSlug: "cronograma-manutencao-para-paisagismo-residencial",
    reason: "Incorporado à seção de controle ecológico sem venenos.",
  },
  {
    fromSlug: "cronograma-de-manutencao-de-jardim-para-cada-estacao-do-ano-cuide-sem-errar",
    toSlug: "cronograma-manutencao-para-paisagismo-residencial",
    reason: "Mesclado ao cronograma sazonal principal de paisagismo.",
  },

  // Frutas e Horta -> destinos canônicos diretos
  {
    fromSlug: "acelga-arco-iris-descubra-como-cultivar-e-cuidar-dessa-hortalica-colorida",
    toSlug: "2024-o-ano-dos-jardins-comestiveis",
    reason: "Consolidado no guia de jardins comestíveis de sol pleno.",
  },
  {
    fromSlug: "as-melhores-hortalicas-para-cultivar-sob-sol-pleno-em-sua-horta",
    toSlug: "2024-o-ano-dos-jardins-comestiveis",
    reason: "Unificado no guia de canteiros elevados e hortaliças de sol pleno.",
  },

  // Chás (Camellia sinensis) -> destino canônico direto
  {
    fromSlug: "cha-branco-emagrece-descubra-como-essa-bebida-pode-acelerar-seu-metabolismo",
    toSlug: "cha-branco-ou-cha-verde-descubra-qual-e-a-melhor-opcao-para-a-saude",
    reason: "Unificado para evitar duplicação e alegações exageradas.",
  },
  {
    fromSlug: "cha-branco-descubra-os-incriveis-beneficios-para-sua-saude-e-pele",
    toSlug: "cha-branco-ou-cha-verde-descubra-qual-e-a-melhor-opcao-para-a-saude",
    reason: "Consolidado no guia comparativo de Camellia sinensis.",
  },
  {
    fromSlug: "cha-vermelho-beneficios-como-fazer-e-para-que-serve",
    toSlug: "cha-branco-ou-cha-verde-descubra-qual-e-a-melhor-opcao-para-a-saude",
    reason: "Integrado à tabela de oxidação entre branco, verde e vermelho.",
  },
  {
    fromSlug: "cha-branco-gelado-refrescancia-e-saude-em-um-copo",
    toSlug: "cha-branco-ou-cha-verde-descubra-qual-e-a-melhor-opcao-para-a-saude",
    reason: "Consolidado no guia principal de preparo e temperatura.",
  },

  // Chás calmantes -> destino canônico direto
  {
    fromSlug: "5-beneficios-da-erva-doce-para-a-sua-saude",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Mesclado ao guia prático de camomila, erva-doce e capim-limão.",
  },
  {
    fromSlug: "7-beneficios-da-erva-camomila-para-a-saude-e-como-usa-la",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Mesclado ao guia completo de infusões sem cafeína.",
  },

  // Hibisco (cluster real de 7 duplicatas) -> destino canônico direto
  {
    fromSlug: "beneficios-do-cha-de-hibisco-para-o-coracao-voce-sabia",
    toSlug: "aprenda-o-segredo-como-preparar-o-cha-de-hibisco-perfeito",
    reason: "Consolidado no guia completo de Hibiscus sabdariffa.",
  },
  {
    fromSlug: "cha-hibisco-beneficios-surpreendentes-para-seu-corpo-e-bem-estar",
    toSlug: "aprenda-o-segredo-como-preparar-o-cha-de-hibisco-perfeito",
    reason: "Consolidado para evitar canibalização de palavras-chave.",
  },
  {
    fromSlug: "cha-hibisco-para-que-serve-descubra-beneficios-surpreendentes-e-reais",
    toSlug: "aprenda-o-segredo-como-preparar-o-cha-de-hibisco-perfeito",
    reason: "Unificado no guia canônico de hibisco com avisos de saúde.",
  },
  {
    fromSlug: "cha-hibisco-descubra-beneficios-surpreendentes-para-sua-saude",
    toSlug: "aprenda-o-segredo-como-preparar-o-cha-de-hibisco-perfeito",
    reason: "Duplicata temática unificada em URL única.",
  },
  {
    fromSlug: "cha-de-hibisco-grings-beneficios-e-sabor-em-2025",
    toSlug: "aprenda-o-segredo-como-preparar-o-cha-de-hibisco-perfeito",
    reason: "Mesclado ao guia sem foco em marca específica.",
  },
  {
    fromSlug: "cha-de-hibisco-descubra-os-beneficios-que-voce-nao-sabia",
    toSlug: "aprenda-o-segredo-como-preparar-o-cha-de-hibisco-perfeito",
    reason: "Duplicata temática unificada em URL única.",
  },

  // Hortelã (cluster real de 5 duplicatas) -> destino canônico direto
  {
    fromSlug: "6-beneficios-da-planta-hortela-para-a-saude-e-como-usa-la",
    toSlug: "cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    reason: "Consolidado no guia de Mentha spicata e Mentha piperita.",
  },
  {
    fromSlug: "beneficios-do-cha-de-hortela-com-gengibre-para-sua-digestao",
    toSlug: "cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    reason: "Incorporado à seção de combinações digestivas.",
  },
  {
    fromSlug: "cha-de-casca-de-abacaxi-com-hortela-descubra-os-segredos-e-beneficios",
    toSlug: "cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    reason: "Incorporado às combinações aromáticas de hortelã.",
  },
  {
    fromSlug: "cha-hortela-descubra-os-beneficios-surpreendentes-para-sua-saude-hoje",
    toSlug: "cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    reason: "Duplicata direta unificada em URL única.",
  },
  {
    fromSlug: "cha-hortela-pimenta-beneficios-surpreendentes-para-sua-saude-e-bem-estar",
    toSlug: "cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    reason: "Consolidado no comparativo hortelã-comum vs hortelã-pimenta.",
  },

  // Erva-baleeira (cluster real) -> destino canônico direto
  {
    fromSlug: "5-beneficios-da-erva-baleeira-para-a-saude-e-como-usa-la",
    toSlug: "cha-de-erva-baleeira-conheca-os-incriveis-beneficios-dessa-planta",
    reason: "Consolidado no guia oficial RENISUS de Varronia curassavica.",
  },
  {
    fromSlug: "cha-de-erva-baleeira-o-aliado-da-sua-saude",
    toSlug: "cha-de-erva-baleeira-conheca-os-incriveis-beneficios-dessa-planta",
    reason: "Duplicata temática unificada em URL única.",
  },

  // Alecrim (cluster real de 5 duplicatas) -> destino canônico direto
  {
    fromSlug: "cha-de-alecrim-beneficios-descubra-razoes-para-incluir-na-sua-rotina-hoje",
    toSlug: "cha-de-alecrim-beneficios-surpreendentes-e-como-usar-no-dia-a-dia",
    reason: "Duplicata direta consolidada no pilar de Salvia rosmarinus.",
  },
  {
    fromSlug: "cha-de-alecrim-beneficios-surpreendentes-que-voce-precisa-conhecer",
    toSlug: "cha-de-alecrim-beneficios-surpreendentes-e-como-usar-no-dia-a-dia",
    reason: "Consolidado para evitar repetição temática.",
  },
  {
    fromSlug: "cha-de-alecrim-pressao-alta-saiba-como-ele-pode-ajudar",
    toSlug: "cha-de-alecrim-beneficios-surpreendentes-e-como-usar-no-dia-a-dia",
    reason: "Incorporado à seção de cuidados responsáveis com hipertensão.",
  },
  {
    fromSlug: "cha-de-alecrim-para-o-cabelo-beneficios-surpreendentes-e-como-usar-hoje",
    toSlug: "cha-de-alecrim-beneficios-surpreendentes-e-como-usar-no-dia-a-dia",
    reason: "Incorporado à seção de enxágue capilar suave.",
  },
  {
    fromSlug: "cha-de-alecrim-com-cravo-beneficios-surpreendentes-para-sua-saude-e-bem-estar",
    toSlug: "cha-de-alecrim-beneficios-surpreendentes-e-como-usar-no-dia-a-dia",
    reason: "Mesclado às sugestões de preparo e harmonização.",
  },

  // Receitas tópicas duplicadas (-2) -> destino canônico direto
  {
    fromSlug: "babosa-mel-e-alfazema-guia-para-um-hidratante-cicatrizante-e-anti-idade",
    toSlug: "babosa-mel-e-alfazema-como-preparar-um-hidratante-cicatrizante",
    reason: "Duplicata exata unificada em única URL canônica.",
  },
  {
    fromSlug: "cacau-mel-e-azeite-como-preparar-um-hidratante-emoliente-para-o-rosto-2",
    toSlug: "babosa-mel-e-alfazema-como-preparar-um-hidratante-cicatrizante",
    reason: "Duplicata com sufixo -2 redirecionada diretamente ao guia tópico.",
  },
];
