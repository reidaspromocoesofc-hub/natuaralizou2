import { mediaAssets } from "../assets/media";
import { defaultAuthor, type Article } from "./articleTypes";

export const chasReceitasArticles: Article[] = [
  {
    id: "5",
    slug: "cha-earl-grey-descubra-os-segredos-e-beneficios-dessa-bebida-classica",
    title: "Chá Earl Grey: origem, benefícios reais e preparo sem amargor",
    subtitle: "Como a combinação de chá preto com óleo essencial de bergamota atua no paladar, na disposição e no ritual diário",
    excerpt:
      "Aromático e cítrico, o Earl Grey vai muito além de um clássico inglês. Aprenda a preparar a infusão na temperatura exata e descubra quem deve moderar o consumo.",
    category: "Chás",
    coverImage: mediaAssets.teaRitual,
    coverAlt: "Bule de vidro com infusão âmbar, xícaras de cerâmica e mel cru sobre linho natural",
    isoDate: "2026-08-29",
    reviewedDate: "2026-08-29",
    author: defaultAuthor,
    tags: ["Chás", "Earl Grey", "Bergamota", "Camellia sinensis", "Cafeína"],
    scientificNames: ["Camellia sinensis", "Citrus bergamia"],
    healthNotice:
      "O Earl Grey contém cafeína natural do chá preto (aprox. 40–70 mg por xícara). Pessoas com insônia, ansiedade acentuada ou sensibilidade à cafeína devem limitar o consumo ao período da manhã.",
    openingParagraph:
      "Entre os blends mais conhecidos do mundo, o chá Earl Grey conquista pelo equilíbrio raro entre a robustez terrosa do chá preto e o perfume cítrico vibrante da bergamota (Citrus bergamia). Diferente do que muitos imaginam, ele não é uma espécie botânica isolada, mas uma receita tradicional criada sobre folhas de Camellia sinensis aromatizadas com óleo natural extraído da casca da fruta.",
    quote: {
      text: "Na infusão bem-feita, a tampa do bule guarda o perfume cítrico que a água fervendo por tempo demais rapidamente dissiparia.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 2,
      servingLabel: "xícaras",
      method: "Infusão",
      temperature: "92–95 °C",
      duration: "3–4 min abafado",
      yieldLabel: "2 xícaras (400 mL)",
      ingredients: [
        { item: "Água filtrada", amount: 400, unit: "mL" },
        { item: "Chá preto Earl Grey em folhas soltas", amount: 2, unit: "colheres de chá" },
        { item: "Tira fina de casca de laranja-baía ou limão-siciliano", amount: 1, unit: "tira" },
        { item: "Mel cru de jataí ou silvestre (apenas ao morno)", amount: 2, unit: "colheres de chá" },
      ],
      steps: [
        "Aqueça a água filtrada até formar pequenas bolhas no fundo da chaleira (92–95 °C).",
        "Pré-aqueça o bule passando um pouco de água quente e descarte-a.",
        "Adicione as folhas soltas de Earl Grey e a tira fina de casca cítrica sem a parte branca amarga.",
        "Despeje a água quente, tampe imediatamente e cronometre de 3 a 4 minutos. Não deixe as folhas além de 5 minutos para evitar amargor excessivo.",
        "Coe para as xícaras. Se desejar adoçar, aguarde amornar antes de acrescentar o mel cru.",
      ],
      caution:
        "O óleo de bergamota em excesso pode incomodar estômagos sensíveis em jejum. Prefira consumir após uma refeição leve.",
    },
    sections: [
      {
        id: "origem-e-composicao",
        heading: "A base de Camellia sinensis e o papel da bergamota",
        paragraphs: [
          "As folhas usadas no Earl Grey tradicional passam por oxidação completa, o que confere cor âmbar-escura à infusão e transforma parte das catequinas originais em teaflavinas e tearubiginas — compostos polifenólicos estudados por sua ação antioxidante. Já o óleo essencial de bergamota adiciona compostos aromáticos como limoneno e linalol, responsáveis pela sensação refrescante logo no primeiro gole.",
          "Hoje existem versões de Earl Grey preparadas também sobre chá verde ou oolong para quem busca menor adstringência. Ao comprar, leia o rótulo e dê preferência a folhas inteiras ou soltas aromatizadas com óleo natural de bergamota em vez de essências artificiais.",
        ],
      },
      {
        id: "beneficios-com-equilibrio",
        heading: "Benefícios possíveis dentro de uma rotina equilibrada",
        paragraphs: [
          "Por combinar cafeína moderada com o aminoácido L-teanina — naturalmente presente na Camellia sinensis —, o Earl Grey tende a oferecer um estado de alerta mais suave e prolongado do que o café expresso, com menos picos de agitação para muitas pessoas. Seus polifenóis também contribuem para a ingestão diária de antioxidantes e podem auxiliar na digestão após o almoço.",
          "Vale reforçar que nenhum chá substitui alimentação variada, sono regular ou tratamento médico. O prazer sensorial da pausa — sentar com a xícara quente por cinco minutos longe das telas — costuma ser um dos benefícios mais imediatos do hábito.",
        ],
      },
      {
        id: "como-variar-preparo",
        heading: "Variações simples: gelado cítrico ou versão com leite vegetal",
        paragraphs: [
          "Nos dias quentes, o Earl Grey aceita muito bem a extração a frio (cold brew): coloque 2 colheres de chá em 500 mL de água filtrada gelada dentro de uma jarra fechada e deixe na geladeira por 6 a 8 horas antes de coar. Esse método extrai menos taninos e resulta em uma bebida naturalmente mais adocicada e perfumada.",
          "Para tardes frias, a clássica combinação inspirada no London Fog mistura infusão forte de Earl Grey com leite vaporizado (ou bebida vegetal de aveia) e uma pitada mínima de baunilha natural.",
        ],
      },
      {
        id: "historia-conservacao-e-harmonizacao",
        heading: "História, conservação correta e combinações naturais na xícara",
        paragraphs: [
          "A receita ganhou fama na Inglaterra do século XIX e leva o título do conde Charles Grey, que ocupou o cargo de primeiro-ministro britânico nos anos 1830. A fruta responsável pelo aroma inconfundível — a bergamota — é cultivada principalmente no sul da Itália, especialmente na Calábria, cuja casca concentra óleos aromáticos delicados que se perdem facilmente quando ficam expostos à luz e ao calor.",
          "Por essa razão, nunca guarde seu chá Earl Grey em potes transparentes próximos ao fogão ou à janela. Prefira latas metálicas opacas ou vidros âmbar com vedação firme, longe de temperos muito fortes como cravo, canela ou café moído, pois as folhas secas absorvem odores do ambiente em poucos dias.",
          "Na hora de servir, evite exagerar no açúcar refinado para não encobrir as notas cítricas. Uma pequena gota de mel silvestre ou mel de abelha nativa (sempre adicionado quando a bebida já estiver morna), uma fatia fina de gengibre fresco ou um pequeno ramo de alecrim criam harmonizações sutis que dialogam muito bem com bolos simples de laranja, pães de fermentação natural ou frutas secas no lanche da tarde.",
        ],
      },
    ],
    references: [
      {
        title: "Arquivo Naturalizou — Chá Earl Grey",
        source: "naturalizou.com.br",
        note: "Base editorial original sobre benefícios e preparo da bebida clássica.",
      },
      {
        title: "Polifenóis, oxidação e cafeína em Camellia sinensis",
        source: "Literatura de nutrição e ciência de alimentos",
        note: "Comparativos de temperatura, tempo de extração e teor de cafeína.",
      },
    ],
  },
  {
    id: "6",
    slug: "cha-branco-ou-cha-verde-descubra-qual-e-a-melhor-opcao-para-a-saude",
    title: "Chá branco, verde e vermelho: diferenças, oxidação e temperatura ideal",
    subtitle: "Guia definitivo sobre as famílias da Camellia sinensis consolidando antioxidantes, cafeína e erros comuns no preparo",
    excerpt:
      "Todas essas variedades nascem da mesma planta, mas o grau de oxidação muda tudo na xícara. Descubra qual se adapta melhor ao seu paladar e à sua rotina.",
    category: "Chás",
    coverImage: mediaAssets.teaLeavesComparison,
    coverAlt: "Três tigelas de cerâmica com chá branco, chá verde e chá preto ao lado de bergamota fresca sobre linho",
    isoDate: "2026-08-22",
    reviewedDate: "2026-08-22",
    author: defaultAuthor,
    tags: ["Chá branco", "Chá verde", "Chá vermelho", "Camellia sinensis", "Antioxidantes"],
    scientificNames: ["Camellia sinensis"],
    healthNotice:
      "Evite alegações milagrosas: nenhum chá isoladamente promove emagrecimento rápido. O consumo diário deve ser equilibrado, especialmente para gestantes, lactantes e pessoas com anemia ferropriva (não consumir junto às principais refeições).",
    openingParagraph:
      "Quem visita a seção de chás de uma feira natural costuma ficar em dúvida diante de tantos nomes: chá branco, chá verde, chá vermelho (Pu-erh) e chá preto. A primeira surpresa é que todos vêm exatamente da mesma árvore: a Camellia sinensis. O que transforma brotos prateados em bebidas florais, herbáceas ou encorpadas é o momento da colheita e o grau de oxidação enzimática aplicado após a coleta.",
    quote: {
      text: "Água fervente demais queima a delicadeza das folhas jovens; respeitar 75 °C revela a doçura natural do chá branco e do verde.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "oxidacao-define-o-cha",
        heading: "Como a oxidação cria sabores e perfis químicos distintos",
        paragraphs: [
          "Assim como uma maçã escurece depois de cortada, as folhas da Camellia sinensis reagem com o oxigênio do ar. No chá branco, colhem-se apenas os brotos jovens cobertos por uma penugem clara; eles murcham e secam naturalmente com mínima intervenção (0% a 5% de oxidação). No chá verde, um choque térmico rápido (vapor ou chapa quente) interrompe a ação das enzimas logo no início, preservando o tom esverdeado e o frescor vegetal.",
          "Já o chá vermelho ocidental geralmente se refere ao Pu-erh, que passa por fermentação microbiana controlada e adquire notas terrosas e amadeiradas. (Atenção: o popular rooibos sul-africano, também avermelhado, não é Camellia sinensis e não contém cafeína.)",
        ],
        factTable: [
          { label: "Chá Branco", value: "70–80 °C · 4–6 min · 15–30 mg cafeína · Floral suave" },
          { label: "Chá Verde", value: "70–80 °C · 2–3 min · 20–45 mg cafeína · Herbal fresco" },
          { label: "Chá Vermelho (Pu-erh)", value: "90–100 °C · 3–5 min · Moderada/alta · Terroso" },
          { label: "Chá Preto / Earl Grey", value: "92–95 °C · 3–5 min · 40–70 mg cafeína · Encorpado" },
        ],
      },
      {
        id: "antioxidantes-e-pele",
        heading: "Antioxidantes, metabolismo e a verdade sobre promessas rápidas",
        paragraphs: [
          "Por sofrerem menos oxidação, os chás branco e verde preservam teores elevados de catequinas — especialmente a epigalocatequina galato (EGCG) —, compostos amplamente estudados pela ação antioxidante contra o estresse oxidativo celular. Estudos observacionais associam o consumo regular de chás sem açúcar à hidratação diária e ao apoio suave à saúde cardiovascular e cutânea.",
          "Entretanto, é essencial manter o pé no chão diante de manchetes sensacionalistas: nenhum chá 'derrete gordura' sozinho. Seu papel positivo no peso corporal é discreto e só faz sentido quando acompanha alimentação equilibrada, sono adequado e prática de exercícios.",
        ],
      },
      {
        id: "erros-comuns-preparo",
        heading: "Três erros que deixam o chá verde ou branco amargo",
        paragraphs: [
          "Grande parte das pessoas que dizem não gostar de chá verde provou uma xícara preparada com água fervendo e tempo excessivo. O calor próximo de 100 °C extrai rapidamente taninos adstringentes, encobrindo as notas herbais e adocicadas.",
        ],
        bullets: [
          "Desligue o fogo antes da fervura forte ou espere 3 minutos com a chaleira destampada antes de despejar no chá branco/verde.",
          "Não deixe o saquinho ou infusor mergulhado indefinidamente na caneca: retire no tempo indicado.",
          "Evite consumir chás de Camellia sinensis imediatamente junto com o almoço ou jantar, pois polifenóis podem reduzir a absorção de ferro vegetal.",
          "Se você compra folhas soltas de boa qualidade, experimente uma segunda infusão no mesmo dia aumentando o tempo em cerca de 30 a 60 segundos.",
        ],
      },
      {
        id: "como-escolher-e-armazenar",
        heading: "Qual variedade escolher em cada momento e como conservar as folhas",
        paragraphs: [
          "Na prática, a escolha não precisa ser excludente. O chá branco (como o Silver Needle ou o Bai Mudan) entrega suavidade quase doce e teor menor de cafeína, combinando bem com o meio da manhã ou com quem está começando a trocar bebidas açucaradas por infusões puras. O chá verde (sencha ou bancha) traz vigor herbáceo e é uma opção leve para o intervalo após o café da manhã. Já o chá vermelho Pu-erh costuma agradar após refeições mais pesadas pelo perfil encorpado e amadeirado.",
          "Fique atento à aparência na hora da compra: folhas inteiras quebradas o mínimo possível preservam melhor óleos aromáticos e antioxidantes do que o pó fino encontrado em sachês econômicos. Ao abrir a embalagem, transfira o conteúdo para lata opaca ou vidro escuro hermético e consuma idealmente em até 6 meses, mantendo sempre longe da umidade da cozinha.",
          "Vale lembrar que a água também influencia o resultado final. Águas muito cloradas alteram o perfume floral do chá branco; usar água filtrada fresca — aquecida apenas uma vez, sem referver a água velha da chaleira — garante uma xícara limpa, brilhante e equilibrada.",
          "Para quem deseja reduzir refrigerantes ou café no fim da tarde sem abrir mão de uma bebida aromática, alternar um chá verde pela manhã com infusões naturalmente livres de cafeína — como rooibos, camomila ou hibisco — após as 15h constrói um ritmo diário muito mais gentil para o sono e a hidratação.",
        ],
      },
    ],
    references: [
      {
        title: "Arquivo Naturalizou — Consolidação das pautas de Chá Branco, Verde e Vermelho",
        source: "naturalizou.com.br",
        note: "Pilar unificado substituindo variações repetidas para evitar duplicação de conteúdo.",
      },
      {
        title: "Composição química de Camellia sinensis e catequinas",
        source: "Publicações de nutrição e fitoquímica",
        note: "Referência para faixas médias de cafeína, temperatura e tempo de extração.",
      },
    ],
  },
  {
    id: "7",
    slug: "7-chas-calmantes-para-reduzir-a-ansiedade-naturalmente",
    title: "Camomila, erva-doce e capim-limão: guia prático de infusões calmantes",
    subtitle: "Como escolher e combinar plantas sem cafeína para a rotina noturna preservando aroma e compostos voláteis",
    excerpt:
      "Sem cafeína e fáceis de cultivar em vasos, camomila, capim-limão, melissa e erva-doce formam a base de infusões aromáticas para desacelerar no fim do dia.",
    category: "Chás",
    coverImage: mediaAssets.chamomileLemongrassTea,
    coverAlt: "Xícara de cerâmica fumegante com flores de camomila, talos frescos de capim-limão e sementes de erva-doce sobre pedra clara",
    isoDate: "2026-08-18",
    reviewedDate: "2026-08-18",
    author: defaultAuthor,
    tags: ["Infusões", "Camomila", "Capim-limão", "Erva-doce", "Rotina noturna"],
    scientificNames: ["Matricaria chamomilla", "Cymbopogon citratus", "Melissa officinalis", "Pimpinella anisum"],
    healthNotice:
      "Infusões calmantes auxiliam no bem-estar e no relaxamento leve, mas não substituem acompanhamento psicológico ou psiquiátrico em quadros de ansiedade persistente ou insônia crônica.",
    openingParagraph:
      "Ao cair da tarde, substituir bebidas estimulantes por infusões de flores e folhas aromáticas sem cafeína é um hábito simples e acolhedor. Espécies familiares no Brasil — como camomila, capim-limão, erva-doce e melissa (erva-cidreira verdadeira) — oferecem óleos essenciais suaves que tornam o fim do dia mais calmo, especialmente quando preparadas em recipiente devidamente abafado.",
    quote: {
      text: "Desacelerar começa na cozinha: cinco minutos abafando folhas frescas criam uma fronteira clara entre o ritmo do trabalho e o descanso.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 2,
      servingLabel: "xícaras",
      method: "Infusão",
      temperature: "90–95 °C",
      duration: "8–10 min abafado",
      yieldLabel: "2 xícaras (400 mL)",
      ingredients: [
        { item: "Água filtrada", amount: 400, unit: "mL" },
        { item: "Talos frescos de capim-limão amassados", amount: 2, unit: "colheres de sopa" },
        { item: "Flores secas de camomila", amount: 1.5, unit: "colher de sopa" },
        { item: "Sementes de erva-doce levemente maceradas", amount: 1, unit: "colher de chá" },
      ],
      steps: [
        "Amasse levemente o capim-limão e aperte as sementes de erva-doce no pilão para expor os óleos aromáticos.",
        "Despeje a água quente (logo antes da fervura forte) sobre as ervas em bule de vidro ou cerâmica.",
        "Tampe imediatamente e mantenha abafado por 8 a 10 minutos.",
        "Coe e sirva morno cerca de 40 minutos antes de dormir.",
      ],
      caution:
        "Pessoas alérgicas a plantas da família Asteraceae (margarida, girassol) devem ter cautela com a camomila. Gestantes devem confirmar com o obstetra o uso frequente de ervas.",
    },
    sections: [
      {
        id: "quatro-plantas-para-noite",
        heading: "Perfil das quatro principais ervas calmantes da horta",
        paragraphs: [
          "A camomila (Matricaria chamomilla) concentra apigenina e bisabolol nos pequenos capítulos florais amarelos, entregando aroma adocicado e suavidade digestiva. O capim-limão (Cymbopogon citratus) traz frescor cítrico graças ao citral, sendo excelente tanto quente quanto gelado.",
          "Já a erva-doce (Pimpinella anisum) é tradicionalmente utilizada após o jantar para aliviar gases e desconforto leve, enquanto a melissa verdadeira (Melissa officinalis) possui perfume herbal de limão e cresce muito bem em vasos de meia-sombra em varandas urbanas.",
        ],
        factTable: [
          { label: "Camomila", value: "Flores · Infusão 8–10 min · Sabor floral suave" },
          { label: "Capim-limão", value: "Folhas/talos · Infusão 8–10 min · Cítrico fresco" },
          { label: "Erva-doce", value: "Sementes · Amassar + infusão 10 min · Adocicado" },
          { label: "Melissa", value: "Folhas frescas · Infusão 6–8 min · Herbal cítrico" },
        ],
      },
      {
        id: "cultivar-ervas-para-cha",
        heading: "Como ter um pequeno canto de chás em vasos",
        paragraphs: [
          "Com apenas três vasos de barro de 25 a 30 cm de boca e boa drenagem no fundo, já é possível colher folhas frescas o ano todo. O capim-limão aprecia sol pleno e rega regular; a melissa e a hortelã preferem sol da manhã com sombra suave nas horas mais quentes. Além de perfumar a varanda, quando você deixa alguns ramos florirem, erva-doce e melissa também alimentam abelhas nativas sem ferrão.",
          "Para aproveitar o excesso de colheita sem desperdiçar, amarre pequenos maços com barbante de algodão e pendure de ponta-cabeça em local seco, sombreado e bem ventilado por cerca de uma semana. Secar folhas ao sol forte destrói rapidamente a cor verde e os óleos essenciais responsáveis pelo aroma relaxante. Quando estiverem quebradiças ao toque, guarde inteiras em vidro escuro e esfarele apenas na hora de preparar a infusão.",
        ],
      },
      {
        id: "combinacoes-e-rotina-noturna",
        heading: "Combinações suaves e cuidados para uma rotina noturna segura",
        paragraphs: [
          "Em vez de misturar sete ou oito plantas de uma só vez sem critério, comece com duplas ou trios fáceis de identificar no paladar. Camomila com erva-doce gera uma bebida floral e adocicada, ótima após o jantar; capim-limão com melissa produz um blend cítrico fresco que funciona tanto quente no inverno quanto em extração gelada nos dias abafados.",
          "Se você busca incluir essas infusões na rotina de desaceleração, considere preparar a xícara de 40 a 60 minutos antes de deitar e longe de grandes volumes de líquido logo na hora do sono, evitando despertares noturnos. Em dias agitados, reduzir a cafeína após as 15h e diminuir a exposição a telas luminosas costuma potencializar muito mais o efeito percebido do que dobrar a dose de ervas na caneca.",
          "Por fim, compre sempre plantas secas de fornecedores confiáveis com nome científico identificado na embalagem. Ervas de origem popular costumam compartilhar o mesmo apelido — como acontece com a erva-cidreira-verdadeira (Melissa officinalis), a lippia (Lippia alba) e o próprio capim-limão (Cymbopogon citratus). Saber exatamente o que vai para o bule garante segurança, sabor previsível e respeito às contraindicações individuais, especialmente para gestantes, crianças pequenas e pessoas em uso contínuo de medicamentos calmantes ou anticoagulantes.",
        ],
        bullets: [
          "Prefira bules de vidro, porcelana ou inox: alumínio riscado pode interferir no sabor de infusões delicadas.",
          "Descarte o chá preparado que sobrou no bule de um dia para o outro; infusões frescas preservam aroma e segurança microbiológica.",
          "Em caso de ansiedade frequente, palpitações ou insônia persistente, procure avaliação médica ou psicológica — chás são apoio cotidiano, não tratamento isolado.",
        ],
      },
    ],
    references: [
      {
        title: "Orientações sobre preparo de chás medicinais — Infusão e Abafamento",
        source: "RENISUS / Ministério da Saúde",
        note: "Boas práticas de extração para preservação de óleos essenciais voláteis.",
      },
      {
        title: "Arquivo Naturalizou — Infusões de camomila, erva-doce e capim-limão",
        source: "naturalizou.com.br",
        note: "Guia consolidado substituindo listas repetidas com linguagem responsável.",
      },
    ],
  },
  {
    id: "8",
    slug: "xarope-guaco-mel-jatai-e-decoccao-mulungu",
    title: "Xarope caseiro de guaco com mel cru e decocção de mulungu (RENISUS)",
    subtitle: "Entenda na prática quando usar infusão abafada para folhas e decocção em fogo brando para cascas e raízes",
    excerpt:
      "Duas plantas brasileiras listadas no RENISUS explicam por que a parte vegetal usada no preparo altera completamente a temperatura e o tempo de fogo.",
    category: "Receitas Naturais",
    coverImage: mediaAssets.botanicalRemedies,
    coverAlt: "Frascos âmbar de boticário natural, ramos secos de ervas, cascas lenhosas e cera de abelha",
    isoDate: "2026-08-12",
    reviewedDate: "2026-08-12",
    author: defaultAuthor,
    tags: ["Guaco", "Mulungu", "RENISUS", "Mel de jataí", "Fitoterapia"],
    scientificNames: ["Mikania glomerata", "Erythrina mulungu"],
    healthNotice:
      "O mel não deve ser oferecido a crianças menores de 1 ano. O guaco não deve ser usado em excesso por pessoas que utilizam anticoagulantes; o mulungu requer uso ocasional e orientação médica se combinado a sedativos ou remédios para pressão.",
    openingParagraph:
      "A fitoterapia brasileira ganhou rigor técnico com a publicação da RENISUS — a Relação Nacional de Plantas Medicinais de Interesse ao SUS. Entre as dezenas de espécies nativas reconhecidas por seu uso tradicional, duas ilustram como ninguém uma regra essencial de cozinha botânica: o guaco (Mikania glomerata), feito das folhas por infusão, e o mulungu (Erythrina mulungu), preparado das cascas por decocção.",
    quote: {
      text: "Cada parte da planta pede o seu tempo de fogo: a folha aromática agradece o abafamento rápido; a casca pede paciência em fervura branda.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 1,
      servingLabel: "frasco (200 mL)",
      method: "Infusão",
      temperature: "100 °C (abafado)",
      duration: "15 min de infusão",
      yieldLabel: "Aprox. 200 mL de xarope de guaco",
      ingredients: [
        { item: "Folhas frescas de guaco bem lavadas", amount: 10, unit: "folhas médias" },
        { item: "Água filtrada", amount: 150, unit: "mL" },
        { item: "Mel puro de jataí ou silvestre", amount: 100, unit: "mL" },
        { item: "Rodelas finas de gengibre fresco", amount: 3, unit: "rodelas" },
      ],
      steps: [
        "Rasgue grosseiramente as folhas de guaco com as mãos dentro de um recipiente de vidro com tampa.",
        "Despeje a água recém-fervida sobre as folhas e o gengibre, tampe imediatamente e aguarde 15 minutos para reter as cumarinas aromáticas.",
        "Coe o líquido concentrado e espere amornar abaixo de 45 °C antes de juntar o mel cru.",
        "Incorpore o mel misturando bem, envase em frasco âmbar limpo e identifique a data.",
        "Conserve na geladeira e consuma preferencialmente em até 7 dias.",
      ],
      caution:
        "Proibido para menores de 1 ano (risco associado ao mel cru). Tosses persistentes, febre alta ou falta de ar exigem avaliação médica imediata.",
    },
    sections: [
      {
        id: "infusao-vs-decoccao",
        heading: "Infusão ou decocção: nunca erre o método",
        paragraphs: [
          "As cumarinas presentes nas folhas do guaco — tradicionalmente associadas à ação broncodilatadora e expectorante leve — são voláteis. Se você ferve as folhas destampadas na panela por dez minutos, grande parte do aroma e da eficiência escapa no vapor. Por isso o método correto é sempre a infusão abafada.",
          "Com o mulungu ocorre o oposto: utiliza-se a casca lenhosa do caule, rígida e fibrosa. Apenas despejar água quente por cima gera uma extração muito fraca. Na decocção recomendada pelas guias técnicas, colocam-se cerca de 2 g de casca seca rasurada junto com 220 mL de água fria, levando ao fogo brando por 10 minutos de fervura, desligando e abafando por mais 5 minutos antes de coar.",
        ],
        factTable: [
          { label: "Guaco (Mikania glomerata)", value: "Folhas · Infusão abafada · 10–15 min" },
          { label: "Erva-baleeira (Varronia curassavica)", value: "Folhas · Infusão abafada · 10–15 min" },
          { label: "Mulungu (Erythrina mulungu)", value: "Cascas · Decocção · 10 min fervura + 5 min repouso" },
        ],
      },
      {
        id: "cultivo-domestico",
        heading: "Duas plantas valiosas também no paisagismo",
        paragraphs: [
          "O guaco é uma trepadeira nativa vigorosa que aprecia solo úmido e sol da manhã, sendo ótima para cobrir cercas e pérgolas onde suas flores atraem pequenos polinizadores. Já o mulungu destaca-se como árvore ornamental brasileira que perde parte das folhas no final do inverno para exibir uma copa inteira de flores alaranjadas visitadas por beija-flores.",
          "Vale uma atenção botânica importante na hora de cultivar ou comprar: duas espécies nativas são chamadas popularmente de guaco — Mikania glomerata (folhas com recortes mais marcados e aroma forte de baunilha/cumarina) e Mikania laevigata. Ambas constam em compêndios oficiais brasileiros e pedem colheita de folhas sadias pela manhã, depois que o orvalho seca.",
        ],
      },
      {
        id: "preparo-mulungu-e-seguranca",
        heading: "Passo a passo da decocção de mulungu e limites de segurança",
        paragraphs: [
          "Quando o objetivo é preparar a decocção ocasional de mulungu, coloque 2 g de casca seca picada (aproximadamente 1 colher de chá rasa) em uma panela pequena esmaltada, de inox ou vidro refratário junto com 220 mL de água filtrada fria. Leve ao fogo baixo, aguarde levantar fervura branda e conte 10 minutos com a tampa semiaberta. Desligue, tampe totalmente por mais 5 minutos, coe em peneira fina e consuma morno, sem adoçar em excesso.",
          "A clareza na dose e na duração de uso é o que separa a fitoterapia responsável do improviso. Não utilize chás ou xaropes caseiros por semanas seguidas sem orientação de profissional habilitado. Gestantes, lactantes, pessoas com distúrbios de coagulação ou em uso de anti-hipertensivos e ansiolíticos devem sempre informar ao médico quais plantas costumam consumir, já que compostos naturais podem interagir com fármacos convencionais.",
          "No caso específico do xarope caseiro de guaco com mel cru, redobre a higiene dos frascos: lave com água quente, finalize com álcool 70% e deixe secar completamente antes de envasar. Nunca guarde em temperatura ambiente acima de 25 °C por vários dias, pois o teor de água da infusão favorece a fermentação rápida do mel.",
        ],
        bullets: [
          "Identifique sempre o frasco na geladeira com o nome da planta e a data exata de preparo.",
          "Descarte imediatamente qualquer xarope caseiro que apresente bolhas, odor avinagrado ou mudança brusca de cor.",
          "Crianças menores de 1 ano nunca devem receber mel de nenhum tipo de abelha, seja Apis ou nativa sem ferrão.",
        ],
      },
    ],
    references: [
      {
        title: "RENISUS — Relação Nacional de Plantas Medicinais de Interesse ao SUS",
        source: "Ministério da Saúde / UFSC",
        note: "Reconhecimento oficial de guaco, erva-baleeira e mulungu.",
      },
      {
        title: "Guias práticos de preparo: infusão vs. decocção",
        source: "SUBPAV / Fitoterapia SUS",
        note: "Tempos de extração, temperatura e precauções de segurança.",
      },
    ],
  },
  {
    id: "9",
    slug: "babosa-mel-e-alfazema-como-preparar-um-hidratante-cicatrizante",
    title: "Pomada de calêndula com cera de abelha e hidratante de babosa com mel",
    subtitle: "Duas fórmulas caseiras transparentes para mãos ressecadas pela jardinagem e cuidado suave da pele",
    excerpt:
      "Sem fragrâncias sintéticas nem listas confusas de aditivos, veja como combinar calêndula, alecrim, babosa, alfazema e produtos puros da colmeia com segurança.",
    category: "Receitas Naturais",
    coverImage: mediaAssets.aloeHoneySkincare,
    coverAlt: "Folha cortada de babosa fresca mostrando o gel translúcido ao lado de pote de mel cru e ramos de alfazema",
    isoDate: "2026-08-08",
    reviewedDate: "2026-08-08",
    author: defaultAuthor,
    tags: ["Babosa", "Calêndula", "Mel", "Cera de abelha", "Autocuidado natural"],
    scientificNames: ["Aloe vera", "Calendula officinalis", "Lavandula angustifolia", "Salvia rosmarinus"],
    healthNotice:
      "Uso exclusivamente externo. Sempre faça teste de sensibilidade em uma pequena área do antebraço 24 horas antes da primeira aplicação. Não aplique sobre feridas profundas, infectadas ou queimaduras graves.",
    openingParagraph:
      "Depois de uma tarde mexendo em vasos, podando roseiras e limpando canteiros, as mãos costumam sentir o ressecamento da terra e do sol. Preparar pequenas porções de cosméticos botânicos em casa — unindo óleos vegetais puros, flores secas e ingredientes nobres da colmeia como mel cru e cera de abelha — devolve simplicidade e transparência ao cuidado diário da pele.",
    quote: {
      text: "A beleza de uma receita natural está na transparência de cada ingrediente: nada além do que cresce na horta e na colmeia.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 2,
      servingLabel: "potes de 50 g",
      method: "Emulsão a quente",
      temperature: "Banho-maria brando (~60 °C)",
      duration: "25 min + descanso",
      yieldLabel: "Aprox. 100 g de pomada de calêndula",
      ingredients: [
        { item: "Azeite extravirgem ou óleo de amêndoas doces", amount: 85, unit: "g" },
        { item: "Flores secas de calêndula", amount: 12, unit: "g" },
        { item: "Ramos secos de alecrim", amount: 4, unit: "g" },
        { item: "Cera de abelha pura ralada", amount: 15, unit: "g" },
      ],
      steps: [
        "Macerar previamente: cubra a calêndula e o alecrim completamente secos com o óleo vegetal em pote limpo. Deixe ao abrigo da luz por 21 dias agitando levemente a cada dois dias (ou faça banho-maria suave a 45 °C por 3 horas).",
        "Coe o óleo em pano de algodão cru ou filtro de papel, apertando bem para recuperar todo o extrato.",
        "Leve o óleo filtrado e a cera de abelha ralada ao banho-maria em fogo mínimo até derreter por completo.",
        "Retire antes de ferver e teste uma gota em prato frio para confirmar a textura firme e sedosa.",
        "Envase em potes higienizados com álcool 70% e deixe esfriar destampado antes de fechar.",
      ],
      caution:
        "Use somente plantas bem secas na maceração em óleo para evitar água residual, fungos ou oxidação precoce.",
    },
    sections: [
      {
        id: "gel-babosa-mel-alfazema",
        heading: "Versão rápida de uso imediato: babosa, mel e infusão de alfazema",
        paragraphs: [
          "Para uma máscara calmante de uso único — ideal após exposição leve ao sol ou vento seco —, o gel interno da babosa (Aloe vera) combina perfeitamente com uma colher de chá de mel cru e um toque de infusão fria de alfazema. O passo crucial é cortar a base da folha e deixá-la na vertical por 30 minutos para escorrer completamente a seiva amarelada (aloína), substância que pode irritar peles sensíveis.",
          "Lave bem a folha, retire apenas o gel translúcido central com colher limpa e misture 2 colheres de sopa desse gel com 1 colher de chá de mel puro e 1 colher de chá de chá morno/frio de alfazema. Aplique na pele limpa por 15 minutos e enxágue com água fresca. Como contém água e gel fresco, não deve ser guardado fora da geladeira — prepare somente o que for usar na hora.",
        ],
      },
      {
        id: "conservacao-e-higiene",
        heading: "Por que a pomada anidra dura meses e a máscara dura horas",
        paragraphs: [
          "Microrganismos precisam de água para se multiplicar. Por isso, a pomada de calêndula com óleo e cera de abelha (fórmula anidra, sem água) permanece estável por até 6 meses longe do calor, enquanto qualquer receita caseira com babosa fresca, iogurte ou infusão precisa ser descartada logo após o uso ou refrigerada por no máximo 48 horas em recipiente vedado.",
          "A escolha do óleo vegetal também influencia diretamente o toque final na pele e a validade do preparo. O azeite extravirgem traz boa estabilidade e nutrição intensa, excelente para mãos ressecadas pela terra e calcanhares ásperos; o óleo de amêndoas doces ou de girassol prensado a frio oferece absorção mais leve; já o óleo de semente de uva funciona bem em peles mistas. Independentemente da base escolhida, mantenha o vidro longe da luz direta e identifique sempre o rótulo com a data de envase e a lista completa de ingredientes.",
        ],
        image: {
          src: mediaAssets.botanicalRemedies,
          alt: "Pote de cerâmica com pomada de calêndula, cera de abelha e frascos âmbar",
          caption: "Vidros escuros e utensílios bem secos prolongam naturalmente a estabilidade dos óleos macerados.",
          figureNumber: "Fig. 02",
        },
      },
      {
        id: "identificar-babosa-e-dicas-aplicacao",
        heading: "Como identificar a babosa verdadeira e retirar a aloína sem erros",
        paragraphs: [
          "Nos jardins brasileiros existem dezenas de suculentas ornamentais parecidas com a babosa. Para uso cosmético caseiro, utilize apenas espécies identificadas com segurança, sendo a mais comum a Aloe vera (Aloe barbadensis miller), reconhecida pelas folhas grossas, verde-acinzentadas, com pequenos espinhos macios nas bordas e gel interno farto e translúcido.",
          "Colha sempre uma folha madura da base externa da planta usando faca limpa, deixando a touceira intacta para continuar brotando. Posicione a folha em pé dentro de um copo vazio com a parte cortada para baixo por 20 a 30 minutos: você verá escorrer um líquido amarelo-esverdeado e amargo chamado aloína. Descarte totalmente essa seiva, lave a casca em água corrente, retire as laterais espinhosas e abra longitudinalmente para raspar apenas o gel cristalino.",
          "Aplique a pomada de calêndula com a pele limpa e levemente úmida logo após lavar as mãos, pois a cera de abelha ajuda a formar uma película protetora suave que reduz a perda de água sem impedir a respiração cutânea. Já a máscara fresca de babosa, mel e alfazema deve ser reservada para momentos de descanso à noite — nunca saia ao sol direto com restos de ingredientes frescos sobre o rosto.",
        ],
        bullets: [
          "Prefira cera de abelha pura de procedência conhecida, livre de parafina industrial.",
          "Use espátula limpa ou colher seca para retirar a pomada do pote, evitando contaminação com dedos molhados.",
          "Em caso de vermelhidão, ardência ou coceira durante o teste de 24 horas no antebraço, lave imediatamente e suspenda o uso.",
        ],
      },
    ],
    references: [
      {
        title: "Farmacopeia Brasileira — Monografia de Calendula officinalis",
        source: "Anvisa",
        note: "Uso tradicional de extratos de capítulos florais em formulações tópicas.",
      },
      {
        title: "Arquivo Naturalizou — Receitas naturais de babosa, mel e alfazema",
        source: "naturalizou.com.br",
        note: "Consolidação das receitas tópicas duplicadas do acervo (2025).",
      },
    ],
  },
];
