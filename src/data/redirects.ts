import type { RedirectRule } from "../lib/redirects";

/**
 * Mapa único de redirecionamentos permanentes (301) — sem cadeias, ciclos nem duplos redirects.
 * Todo `toSlug` aponta DIRETAMENTE para um dos 30 artigos pilares canônicos publicados.
 * Slugs com escopo botânico distinto (ex.: canela-de-velho ≠ canela especiaria) NÃO são
 * redirecionados para destinos incorretos: constam no /plano-restauracao como novos pilares.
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

  // Paisagismo & Polinizadores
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

  // Frutas e Horta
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
  {
    fromSlug: "7-beneficios-da-jabuticaba-para-a-saude-e-como-usa-la-naturalizou",
    toSlug: "jabuticaba-pitanga-e-acerola-frutiferas-brasileiras-no-quintal",
    reason: "Consolidado no guia de frutíferas brasileiras em quintal e vaso.",
  },
  {
    fromSlug: "acerolas-frescas-geladas-sabor-saude-e-praticidade-em-cada-mordida",
    toSlug: "jabuticaba-pitanga-e-acerola-frutiferas-brasileiras-no-quintal",
    reason: "Unificado no pilar de jabuticaba, pitanga e acerola.",
  },
  {
    fromSlug: "acerolas-vibrantes-organicos-descubra-seus-beneficios",
    toSlug: "jabuticaba-pitanga-e-acerola-frutiferas-brasileiras-no-quintal",
    reason: "Unificado no pilar de jabuticaba, pitanga e acerola.",
  },
  {
    fromSlug: "beneficios-da-jabuticaba-uma-vez-que-antioxidante-procedente-que-voce-precisa-saber",
    toSlug: "jabuticaba-pitanga-e-acerola-frutiferas-brasileiras-no-quintal",
    reason: "Consolidado no guia de frutíferas brasileiras e casca rica em antocianinas.",
  },
  {
    fromSlug: "cha-de-pitanga-beneficios-surpreendentes-que-voce-precisa-conhecer-hoje",
    toSlug: "jabuticaba-pitanga-e-acerola-frutiferas-brasileiras-no-quintal",
    reason: "Incorporado à seção de chá aromático de folhas de pitanga.",
  },
  {
    fromSlug: "como-cultivar-um-bonsai-de-jabuticaba-dicas-e-cuidados-essenciais",
    toSlug: "jabuticaba-pitanga-e-acerola-frutiferas-brasileiras-no-quintal",
    reason: "Consolidado no guia de cultivo de jabuticaba em vaso.",
  },

  // Chás (Camellia sinensis)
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
  {
    fromSlug: "cha-verde-com-gengibre-descubra-os-beneficios-surpreendentes-e-naturais",
    toSlug: "cha-branco-ou-cha-verde-descubra-qual-e-a-melhor-opcao-para-a-saude",
    reason: "Unificado no pilar de Camellia sinensis e harmonizações.",
  },

  // Chás calmantes (camomila, erva-doce, capim-limão, melissa — 27 slugs reais)
  {
    fromSlug: "5-beneficios-da-erva-doce-para-a-sua-saude",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Mesclado ao guia prático de camomila, erva-doce e capim-limão.",
  },
  {
    fromSlug: "6-beneficios-da-erva-doce-para-a-saude-e-uma-vez-que-usa-la",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de erva-doce consolidada.",
  },
  {
    fromSlug: "cha-de-erva-doce-descubra-os-beneficios-e-como-usar-no-dia-a-dia",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de erva-doce consolidada.",
  },
  {
    fromSlug: "cha-de-erva-doce-descubra-seus-beneficios-incriveis",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de erva-doce consolidada.",
  },
  {
    fromSlug: "cha-de-erva-doce-para-colicas-menstruais",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Consolidado no guia completo de infusões suaves.",
  },
  {
    fromSlug: "cha-de-erva-doce-refrescante-beneficios-incriveis-para-a-saude",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de erva-doce consolidada.",
  },
  {
    fromSlug: "como-cultivar-erva-doce-e-fazer-o-cha-perfeito",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Consolidado no pilar de infusões calmantes.",
  },
  {
    fromSlug: "7-beneficios-da-erva-camomila-para-a-saude-e-como-usa-la",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Mesclado ao guia completo de infusões sem cafeína.",
  },
  {
    fromSlug: "5-chas-de-camomila-e-seus-beneficios-para-a-saude",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de camomila consolidada.",
  },
  {
    fromSlug: "as-5-propriedades-curativas-da-camomila",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de camomila consolidada.",
  },
  {
    fromSlug: "camomila-o-cha-dos-nervos-calmos-e-noites-tranquilas",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de camomila consolidada.",
  },
  {
    fromSlug: "cha-camomila-voce-conhece-todos-os-beneficios-dessa-infusao",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de camomila consolidada.",
  },
  {
    fromSlug: "cha-de-camomila-ajuda-na-ansiedade-conheca-seus-beneficios-e-propriedades",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de camomila consolidada.",
  },
  {
    fromSlug: "cha-de-camomila-beneficios-e-usos-incriveis",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de camomila consolidada.",
  },
  {
    fromSlug: "cha-de-camomila-beneficios-reais-que-talvez-voce-desconheca",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de camomila consolidada.",
  },
  {
    fromSlug: "cha-de-camomila-com-erva-cidreira-para-acalmar-e-relaxar",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de camomila e melissa consolidada.",
  },
  {
    fromSlug: "aprenda-a-plantar-camomila-e-tenha-calmaria-no-quintal",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Consolidado no guia completo de infusões calmantes.",
  },
  {
    fromSlug: "cha-de-capim-limao-com-gengibre-descubra-beneficios-e-como-preparar",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Consolidado no guia de capim-limão e combinações.",
  },
  {
    fromSlug: "cha-de-capim-limao-os-incriveis-beneficios-que-voce-precisa-saber",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de capim-limão consolidada.",
  },
  {
    fromSlug: "cha-de-capim-limao-para-aliviar-o-estresse",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de capim-limão consolidada.",
  },
  {
    fromSlug: "cha-de-melissa-beneficios-surpreendentes-para-seu-bem-estar",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de melissa consolidada.",
  },
  {
    fromSlug: "cha-de-melissa-descubra-os-beneficios-que-voce-nao-esperava",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de melissa consolidada.",
  },
  {
    fromSlug: "cha-de-melissa-emagrece-descubra-como-usar-corretamente-e-evitar-erros",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Unificado sem promessas exageradas de emagrecimento.",
  },
  {
    fromSlug: "cha-de-melissa-para-dormir-durma-melhor-hoje-com-7-truques-naturais",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de melissa consolidada.",
  },
  {
    fromSlug: "cha-de-melissa-para-que-serve-usos-beneficios-e-quando-tomar",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de melissa consolidada.",
  },
  {
    fromSlug: "cha-de-melissa-serve-para-que-7-beneficios-surpreendentes-e-como-usar",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de melissa consolidada.",
  },
  {
    fromSlug: "cha-melissa-beneficios-surpreendentes-para-seu-relaxamento-e-bem-estar-hoje",
    toSlug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    reason: "Duplicata temática de melissa consolidada.",
  },

  // Hibisco (cluster real — cerca-viva ornamental fica no plano como artigo separado)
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
  {
    fromSlug: "cha-de-hibisco-beneficios-e-receitas-que-voce-precisa-conhecer",
    toSlug: "aprenda-o-segredo-como-preparar-o-cha-de-hibisco-perfeito",
    reason: "Consolidado no guia completo de preparo e cold brew.",
  },
  {
    fromSlug: "cha-de-hibisco-beneficios-surpreendentes-que-voce-precisa-conhecer",
    toSlug: "aprenda-o-segredo-como-preparar-o-cha-de-hibisco-perfeito",
    reason: "Duplicata temática unificada em URL única.",
  },
  {
    fromSlug: "cha-de-hibisco-queima-gordura-ou-e-so-moda",
    toSlug: "aprenda-o-segredo-como-preparar-o-cha-de-hibisco-perfeito",
    reason: "Incorporado à seção de evidências sem promessas milagrosas.",
  },

  // Hortelã (cluster real completo)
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
  {
    fromSlug: "cha-de-hortela-para-acalmar-o-estomago-descubra-seus-beneficios-e-usos",
    toSlug: "cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-hortela-para-melhorar-a-digestao",
    toSlug: "cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-hortela-pimenta-para-digestao-e-alivio-de-gases",
    toSlug: "cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-hortela-puro-descubra-os-beneficios-incriveis-para-sua-saude",
    toSlug: "cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-manjericao-com-hortela-para-que-serve-descubra-seus-beneficios-incriveis",
    toSlug: "cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    reason: "Incorporado às combinações aromáticas de verão.",
  },

  // Erva-baleeira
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

  // Alecrim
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

  // Boldo (cluster real completo — 8 redirects diretos)
  {
    fromSlug: "7-beneficios-do-boldo-do-chile-para-a-saude-e-como-usa-lo",
    toSlug: "cha-de-boldo-segredos-para-usar-a-seu-favor-e-beneficios",
    reason: "Consolidado no comparativo boldo-do-chile vs boldo-brasileiro.",
  },
  {
    fromSlug: "7-beneficios-incriveis-do-cha-de-boldo-para-a-saude",
    toSlug: "cha-de-boldo-segredos-para-usar-a-seu-favor-e-beneficios",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "boldo-aborta-o-que-voce-precisa-saber-antes-de-considerar-o-uso",
    toSlug: "cha-de-boldo-segredos-para-usar-a-seu-favor-e-beneficios",
    reason: "Incorporado aos alertas oficiais de gravidez e lactação.",
  },
  {
    fromSlug: "boldo-do-chile-descubra-os-segredos-para-seu-uso-eficaz-hoje",
    toSlug: "cha-de-boldo-segredos-para-usar-a-seu-favor-e-beneficios",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "boldo-em-casa-tenha-alivio-digestivo-sempre-a-mao",
    toSlug: "cha-de-boldo-segredos-para-usar-a-seu-favor-e-beneficios",
    reason: "Incorporado à seção de cultivo do boldo-brasileiro em vaso.",
  },
  {
    fromSlug: "cha-de-boldo-aborta-entenda-os-mitos-e-verdades-sobre-sua-acao",
    toSlug: "cha-de-boldo-segredos-para-usar-a-seu-favor-e-beneficios",
    reason: "Unificado na seção de segurança gestacional (ANVISA).",
  },
  {
    fromSlug: "cha-de-boldo-aborta-entenda-os-riscos-e-efeitos-pouco-conhecidos",
    toSlug: "cha-de-boldo-segredos-para-usar-a-seu-favor-e-beneficios",
    reason: "Unificado na seção de segurança gestacional (ANVISA).",
  },
  {
    fromSlug: "cha-de-boldo-beneficios-surpreendentes-para-sua-saude-e-bem-estar",
    toSlug: "cha-de-boldo-segredos-para-usar-a-seu-favor-e-beneficios",
    reason: "Duplicata direta consolidada.",
  },

  // Gengibre, Cúrcuma & Açafrão-da-terra (11 redirects diretos)
  {
    fromSlug: "7-beneficios-do-acafrao-para-a-saude-e-como-usa-lo",
    toSlug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    reason: "Consolidado no guia de gengibre e cúrcuma (açafrão-da-terra).",
  },
  {
    fromSlug: "acafrao-da-terra-para-que-serve-descubra-seus-beneficios-surpreendentes",
    toSlug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-acafrao-emagrece-descubra-como-essa-bebida-poderosa-pode-ajudar",
    toSlug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    reason: "Unificado sem promessas milagrosas de emagrecimento.",
  },
  {
    fromSlug: "cha-de-acafrao-para-inflamacao-descubra-seus-beneficios-poderosos",
    toSlug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    reason: "Consolidado na seção de evidências da curcumina.",
  },
  {
    fromSlug: "cha-de-curcuma-com-limao-descubra-os-beneficios-para-desintoxicacao",
    toSlug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    reason: "Unificado no guia de decocção de rizomas com limão.",
  },
  {
    fromSlug: "cha-de-curcuma-descubra-os-8-beneficios-que-voce-nao-conhecia",
    toSlug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-gengibre-com-limao-para-resfriados-a-trato-originario-que-voce-precisa",
    toSlug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    reason: "Consolidado no guia completo com limão e aviso de saúde.",
  },
  {
    fromSlug: "cha-de-gengibre-descubra-beneficios-que-talvez-voce-nao-saiba",
    toSlug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-gengibre-para-aumentar-a-imunidade-no-inverno",
    toSlug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    reason: "Unificado sem exageros médicos.",
  },
  {
    fromSlug: "cha-gengibre-descubra-os-beneficios-surpreendentes-para-sua-saude",
    toSlug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    reason: "Duplicata direta consolidada.",
  },
  {
    fromSlug: "curcuma-com-pimenta-preta-beneficios-incriveis-em-2025",
    toSlug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    reason: "Incorporado à seção sobre piperina e biodisponibilidade.",
  },

  // Espinheira-santa & Carqueja (9 redirects diretos)
  {
    fromSlug: "carqueja-descubra-os-beneficios-surpreendentes-para-sua-saude",
    toSlug: "cha-de-espinheira-santa-e-carqueja-guia-digestivo-renisus",
    reason: "Consolidado no guia digestivo RENISUS.",
  },
  {
    fromSlug: "cha-de-carqueja-amargo-o-segredo-para-saude-e-bem-estar",
    toSlug: "cha-de-espinheira-santa-e-carqueja-guia-digestivo-renisus",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-carqueja-beneficios-surpreendentes-para-seu-bem-estar-diario",
    toSlug: "cha-de-espinheira-santa-e-carqueja-guia-digestivo-renisus",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-carqueja-com-limao-descubra-os-beneficios-surpreendentes-desse-detox",
    toSlug: "cha-de-espinheira-santa-e-carqueja-guia-digestivo-renisus",
    reason: "Unificado sem promessas de 'detox' milagroso.",
  },
  {
    fromSlug: "cha-de-carqueja-emagrece-quantos-quilos-descubra-a-verdade-agora",
    toSlug: "cha-de-espinheira-santa-e-carqueja-guia-digestivo-renisus",
    reason: "Incorporado à seção que esclarece mitos de emagrecimento.",
  },
  {
    fromSlug: "cha-de-espinheira-santa-beneficios-que-voce-talvez-nao-conheca",
    toSlug: "cha-de-espinheira-santa-e-carqueja-guia-digestivo-renisus",
    reason: "Consolidado no guia oficial de Monteverdia ilicifolia.",
  },
  {
    fromSlug: "cha-de-espinheira-santa-como-tomar-guia-pratico-para-aproveitar-beneficios-naturais",
    toSlug: "cha-de-espinheira-santa-e-carqueja-guia-digestivo-renisus",
    reason: "Consolidado no modo de preparo e posologia prudente.",
  },
  {
    fromSlug: "cha-de-espinheira-santa-para-gastrite-alivio-natural-que-voce-precisa-conhecer",
    toSlug: "cha-de-espinheira-santa-e-carqueja-guia-digestivo-renisus",
    reason: "Incorporado à seção sobre gastrite leve e investigação médica.",
  },
  {
    fromSlug: "cha-espinheira-santa-descubra-beneficios-que-poucos-conhecem",
    toSlug: "cha-de-espinheira-santa-e-carqueja-guia-digestivo-renisus",
    reason: "Duplicata direta consolidada.",
  },

  // Canela & Cravo (9 redirects diretos — canela-de-velho preservada para Fase 2!)
  {
    fromSlug: "beneficios-do-cha-de-canela-para-circulacao",
    toSlug: "cha-de-canela-e-cravo-ceilao-vs-cassia-e-cuidados",
    reason: "Consolidado no guia de canela-do-ceilão vs Cássia.",
  },
  {
    fromSlug: "cha-de-canela-aborta-o-que-diz-a-ciencia-sobre-seus-riscos",
    toSlug: "cha-de-canela-e-cravo-ceilao-vs-cassia-e-cuidados",
    reason: "Incorporado aos alertas de gestação e cumarina.",
  },
  {
    fromSlug: "cha-de-canela-aborta-o-que-dizem-estudos-e-especialistas-hoje",
    toSlug: "cha-de-canela-e-cravo-ceilao-vs-cassia-e-cuidados",
    reason: "Duplicata sobre riscos na gravidez consolidada.",
  },
  {
    fromSlug: "cha-de-canela-aborta-verdades-e-riscos-que-voce-precisa-entender",
    toSlug: "cha-de-canela-e-cravo-ceilao-vs-cassia-e-cuidados",
    reason: "Duplicata sobre riscos na gravidez consolidada.",
  },
  {
    fromSlug: "cha-de-canela-descubra-beneficios-e-como-preparar-em-casa",
    toSlug: "cha-de-canela-e-cravo-ceilao-vs-cassia-e-cuidados",
    reason: "Duplicata direta consolidada.",
  },
  {
    fromSlug: "cha-de-cravo-e-canela-propriedades-e-beneficios-que-voce-precisa-conhecer",
    toSlug: "cha-de-canela-e-cravo-ceilao-vs-cassia-e-cuidados",
    reason: "Consolidado na receita escalável de canela e cravo.",
  },
  {
    fromSlug: "cha-de-louro-e-canela-beneficios-incriveis-que-voce-precisa-conhecer-agora",
    toSlug: "cha-de-canela-e-cravo-ceilao-vs-cassia-e-cuidados",
    reason: "Incorporado às harmonizações aromáticas.",
  },
  {
    fromSlug: "cha-de-maca-com-canela-beneficios-incriveis-para-sua-saude-e-bem-estar",
    toSlug: "cha-de-canela-e-cravo-ceilao-vs-cassia-e-cuidados",
    reason: "Incorporado à variação natural com fatias de maçã.",
  },
  {
    fromSlug: "cha-de-maca-com-canela-para-que-serve-7-beneficios-que-voce-precisa-provar-hoje",
    toSlug: "cha-de-canela-e-cravo-ceilao-vs-cassia-e-cuidados",
    reason: "Duplicata temática consolidada.",
  },

  // Dente-de-leão & Cavalinha (8 redirects diretos)
  {
    fromSlug: "7-beneficios-da-planta-dente-de-leao-para-a-saude-e-como-usa-la",
    toSlug: "cha-de-dente-de-leao-e-cavalinha-preparo-e-cuidados",
    reason: "Consolidado no guia completo de dente-de-leão e cavalinha.",
  },
  {
    fromSlug: "cha-cavalinha-beneficios-surpreendentes-que-voce-talvez-nao-conheca",
    toSlug: "cha-de-dente-de-leao-e-cavalinha-preparo-e-cuidados",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-cavalinha-beneficios-que-voce-talvez-desconheca",
    toSlug: "cha-de-dente-de-leao-e-cavalinha-preparo-e-cuidados",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-cavalinha-beneficios-receita-e-efeitos-colaterais-que-voce-deve-conhecer",
    toSlug: "cha-de-dente-de-leao-e-cavalinha-preparo-e-cuidados",
    reason: "Incorporado às contraindicações renais e posologia curta.",
  },
  {
    fromSlug: "cha-de-dente-de-leao-beneficios-e-como-usar-para-saude",
    toSlug: "cha-de-dente-de-leao-e-cavalinha-preparo-e-cuidados",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-dente-de-leao-conheca-os-surpreendentes-beneficios",
    toSlug: "cha-de-dente-de-leao-e-cavalinha-preparo-e-cuidados",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-dente-de-leao-figado-descubra-seus-beneficios-surpreendentes-para-sua-saude",
    toSlug: "cha-de-dente-de-leao-e-cavalinha-preparo-e-cuidados",
    reason: "Unificado sem exageros terapêuticos.",
  },
  {
    fromSlug: "cha-dente-de-leao-para-que-serve-descubra-7-beneficios-reais-e-efeitos",
    toSlug: "cha-de-dente-de-leao-e-cavalinha-preparo-e-cuidados",
    reason: "Duplicata direta consolidada.",
  },

  // Lavanda & Alfazema (4 redirects diretos)
  {
    fromSlug: "cha-de-alfazema-beneficios-preparo-e-usos-para-saude-e-bem-estar",
    toSlug: "cha-de-lavanda-e-alfazema-aroma-sono-e-cultivo",
    reason: "Consolidado no pilar de Lavandula angustifolia e dentata.",
  },
  {
    fromSlug: "cha-de-alfazema-para-ansiedade-guia-pratico-para-aliviar-o-estresse-hoje",
    toSlug: "cha-de-lavanda-e-alfazema-aroma-sono-e-cultivo",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-lavanda-descubra-os-beneficios-e-curiosidades-que-vao-te-surpreender",
    toSlug: "cha-de-lavanda-e-alfazema-aroma-sono-e-cultivo",
    reason: "Duplicata temática consolidada.",
  },
  {
    fromSlug: "cha-de-lavanda-para-dormir-descubra-o-segredo-para-noites-mais-tranquilas",
    toSlug: "cha-de-lavanda-e-alfazema-aroma-sono-e-cultivo",
    reason: "Incorporado à receita de infusão noturna suave.",
  },

  // Aroeira (3 redirects diretos)
  {
    fromSlug: "cha-de-aroeira-beneficios-surpreendentes-que-voce-precisa-conhecer",
    toSlug: "aroeira-beneficios-naturais-e-cuidados-essenciais-para-seu-uso",
    reason: "Consolidado no guia oficial RENISUS de Schinus terebinthifolia.",
  },
  {
    fromSlug: "cha-de-aroeira-para-banho-de-assento-descubra-seus-incriveis-beneficios",
    toSlug: "aroeira-beneficios-naturais-e-cuidados-essenciais-para-seu-uso",
    reason: "Incorporado às orientações tópicas prudentes e contraindicações.",
  },
  {
    fromSlug: "cha-de-aroeira-para-infeccao-tratamento-natural-que-acelera-a-recuperacao",
    toSlug: "aroeira-beneficios-naturais-e-cuidados-essenciais-para-seu-uso",
    reason: "Revisado segundo diretrizes YMYL (avaliação médica indispensável).",
  },

  // Babosa & Receitas tópicas (8 redirects diretos)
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
  {
    fromSlug: "babosa-e-oleo-de-rosa-mosqueta-receita-para-hidratacao-profunda-e-firmeza",
    toSlug: "beneficios-e-cuidados-para-cultivar-babosa-em-casa",
    reason: "Consolidado no guia completo de Aloe vera pura e retirada de aloína.",
  },
  {
    fromSlug: "babosa-e-oleo-de-rosa-mosqueta-receita-para-hidratacao-profunda-e-firmeza-2",
    toSlug: "beneficios-e-cuidados-para-cultivar-babosa-em-casa",
    reason: "Duplicata com sufixo -2 redirecionada em salto único.",
  },
  {
    fromSlug: "babosa-mascara-regeneradora-e-cicatrizante-para-uma-pele-renovada",
    toSlug: "beneficios-e-cuidados-para-cultivar-babosa-em-casa",
    reason: "Consolidado no guia tópico seguro de babosa.",
  },
  {
    fromSlug: "babosa-na-limpeza-hidratacao-e-calma-para-sua-pele",
    toSlug: "beneficios-e-cuidados-para-cultivar-babosa-em-casa",
    reason: "Consolidado no guia tópico seguro de babosa.",
  },
  {
    fromSlug: "babosa-para-olheiras-como-aplicar-o-gel-para-refrescar-a-area-dos-olhos",
    toSlug: "beneficios-e-cuidados-para-cultivar-babosa-em-casa",
    reason: "Incorporado à seção de cuidados ao redor dos olhos.",
  },
  {
    fromSlug: "cha-de-babosa-beneficios-incriveis-e-como-usar-para-melhorar-sua-saude",
    toSlug: "beneficios-e-cuidados-para-cultivar-babosa-em-casa",
    reason: "Atualizado com alerta oficial da ANVISA contra ingestão caseira de aloína.",
  },
];
