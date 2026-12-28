import { mediaAssets } from "../assets/media";
import { defaultAuthor, type Article } from "./articleTypes";

export const expansaoLote2ChasArticles: Article[] = [
  {
    id: "22",
    slug: "cha-de-boldo-segredos-para-usar-a-seu-favor-e-beneficios",
    title: "Boldo-do-chile e boldo-brasileiro: diferenças, preparo e cuidados com o fígado",
    subtitle: "Por que Peumus boldus e Plectranthus barbatus não são a mesma planta, como preparar corretamente e quem não deve consumir",
    excerpt:
      "Conhecido pelo amargor intenso após refeições pesadas, o boldo exige identificação correta, uso pontual e atenção redobrada na gravidez e em problemas biliares.",
    category: "Chás",
    coverImage: mediaAssets.boldoLeavesTea,
    coverAlt: "Folhas frescas aveludadas de boldo-brasileiro ao lado de folhas secas de boldo-do-chile e xícara de cerâmica com infusão dourada",
    isoDate: "2026-05-22",
    reviewedDate: "2026-05-22",
    author: defaultAuthor,
    tags: ["Boldo", "Peumus boldus", "Plectranthus barbatus", "Digestão", "ANVISA"],
    scientificNames: ["Peumus boldus", "Plectranthus barbatus"],
    healthNotice:
      "Ambos os boldos são contraindicados durante toda a gravidez, na amamentação, para crianças pequenas e para pessoas com pedras na vesícula ou obstrução das vias biliares. Nunca faça uso contínuo por conta própria.",
    openingParagraph:
      "No Brasil, quase toda família tem uma história com o chá de boldo depois de um almoço exagerado — mas pouca gente sabe que existem pelo menos duas plantas completamente diferentes compartilhando esse nome popular. O boldo-do-chile (Peumus boldus) é uma árvore andina vendida apenas em folhas secas; já o boldo-brasileiro (Plectranthus barbatus), de folha grossa e aveludada, é o arbusto fácil de cultivar no quintal. Entender essa diferença muda tanto o modo de preparo quanto os cuidados de segurança.",
    quote: {
      text: "O amargor do boldo é sinal de compostos potentes: funciona melhor como uso pontual de poucos dias, nunca como bebida diária para o ano inteiro.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 1,
      servingLabel: "xícara",
      method: "Infusão",
      temperature: "90–95 °C",
      duration: "5–8 min abafado",
      yieldLabel: "1 xícara (200 mL)",
      ingredients: [
        { item: "Água filtrada", amount: 200, unit: "mL" },
        { item: "Folhas secas picadas de boldo-do-chile (ou 2 folhas frescas amassadas de boldo-brasileiro)", amount: 1, unit: "colher de chá" },
      ],
      steps: [
        "Aqueça a água filtrada até formar bolhas antes da fervura vigorosa.",
        "Despeje sobre as folhas em xícara de vidro ou cerâmica — jamais ferva as folhas diretamente em panela aberta.",
        "Tampe por 5 a 8 minutos para preservar os óleos essenciais voláteis.",
        "Coe e beba morno logo após a refeição, sem açúcar.",
      ],
      caution:
        "Não ultrapasse 1 a 2 xícaras por dia e limite o uso ocasional a poucos dias seguidos. Se a má digestão for frequente, procure avaliação médica.",
    },
    sections: [
      {
        id: "boldo-chile-vs-brasileiro",
        heading: "Boldo-do-chile vs boldo-brasileiro: o que muda na química",
        paragraphs: [
          "O boldo-do-chile pertence à família Monimiaceae e concentra boldina (um alcaloide) junto a óleos essenciais como o ascaridol, que pode ser tóxico em doses altas. Já o boldo-brasileiro — também chamado de falso-boldo ou boldo-indiano — pertence à mesma família da hortelã e do alecrim (Lamiaceae) e traz diterpenos como a forskolina.",
          "Na tradição popular e na Farmacopeia Brasileira, ambos aparecem ligados ao estímulo leve da produção de bile e ao conforto após refeições gordurosas. Porém, justamente por estimularem a vesícula biliar, podem desencadear crises dolorosas em quem possui cálculos biliares.",
        ],
        factTable: [
          { label: "Boldo-do-chile", value: "Peumus boldus · Árvore andina · Apenas folha seca" },
          { label: "Boldo-brasileiro", value: "Plectranthus barbatus · Arbusto macio · Folha fresca" },
          { label: "Risco na gravidez", value: "Contraindicado em ambas as espécies" },
          { label: "Uso prudente", value: "Pontual e esporádico · Nunca contínuo" },
        ],
      },
      {
        id: "gravidez-figado-e-mitos",
        heading: "Gravidez, fígado e a verdade sobre uso prolongado",
        paragraphs: [
          "Uma das dúvidas mais repetidas no antigo acervo do Naturalizou envolvia riscos do boldo na gestação. Segundo a ANVISA e monografias universitárias brasileiras, tanto o boldo-do-chile quanto o boldo-brasileiro devem ser evitados por gestantes e lactantes devido ao potencial de estimular contrações uterinas e à falta de segurança fetal. Também não se recomenda tomar boldo por semanas seguidas acreditando estar 'limpando o fígado' — pelo contrário, excesso de chás concentrados pode sobrecarregar o órgão.",
          "No caso do boldo-brasileiro fresco, pessoas com pressão baixa ou que usam anti-hipertensivos devem redobrar o cuidado, pois a forskolina pode ter discreto efeito vasodilatador.",
        ],
      },
      {
        id: "cultivo-boldo-em-vaso",
        heading: "Como cultivar boldo-brasileiro em casa sem esforço",
        paragraphs: [
          "Se você aprecia ter ervas medicinais acessíveis para consultas eventuais, o boldo-brasileiro adapta-se muito bem a vasos de 25 a 30 cm em sol pleno ou meia-sombra luminosa. Basta plantar uma estaca firme de 15 cm em solo solto e drenado, regando apenas quando a superfície secar. Poda regular mantém a planta compacta e produzindo folhas macias o ano inteiro.",
        ],
        bullets: [
          "Nunca ferva folhas secas ou frescas por longos minutos: isso intensifica o amargor sem aumentar segurança.",
          "Evite combinar boldo com bebidas alcoólicas acreditando que o chá 'anula' a ressaca.",
          "Em caso de pele amarelada, dor intensa no lado direito do abdômen ou vômitos persistentes, procure atendimento médico imediato.",
        ],
      },
      {
        id: "compra-secagem-e-alternativas-suaves",
        heading: "Como escolher folhas boas, secar corretamente e quando preferir ervas suaves",
        paragraphs: [
          "Quando optar pelo boldo-do-chile seco vendido em mercados ou lojas de produtos naturais, desconfie de embalagens abertas sem procedência ou com muito pó misturado a talos quebrados. A boa folha apresenta cor verde-acinzentada, textura firme e cheiro resinoso característico assim que o pacote é aberto. Em casa, transfira imediatamente para um pote de vidro limpo com tampa vedada e guarde fora do alcance do vapor do fogão — a umidade degrada os compostos aromáticos rapidamente e favorece bolor invisível.",
          "Já para quem cultiva o boldo-brasileiro no quintal, a colheita deve ser feita pela manhã em folhas maduras sem manchas. Se quiser preparar uma versão seca de reserva, lave rapidamente, seque com pano limpo e deixe à sombra em local ventilado sobre peneira fina por alguns dias. Evite colocar no sol direto ou no forno quente.",
          "Por fim, vale reforçar que nem todo desconforto estomacal pede uma erva amarga forte. Quando o incômodo vier acompanhado de leve tensão ou ansiedade digestiva, infusões muito mais gentis — como camomila, erva-doce ou hortelã fresca — costumam oferecer conforto agradável sem os riscos hepáticos e biliares associados ao excesso de boldo. Se o uso de remédios estomacais ou chás virar hábito semanal, agendar uma conversa com clínico ou gastroenterologista é sempre o caminho mais seguro.",
        ],
      },
    ],
    references: [
      {
        title: "Formulário de Fitoterápicos da Farmacopeia Brasileira — Peumus boldus e Plectranthus barbatus",
        source: "ANVISA / Ministério da Saúde",
        note: "Monografias oficiais, posologia tradicional e restrições em gestação e vias biliares.",
      },
      {
        title: "Arquivo Naturalizou — Consolidação das pautas de Boldo",
        source: "naturalizou.com.br",
        note: "Guia único substituindo 9 artigos repetidos e alertas sobre gestação.",
      },
    ],
  },
  {
    id: "23",
    slug: "cha-de-gengibre-com-limao-e-curcuma-preparo-e-beneficios",
    title: "Chá de gengibre com limão e cúrcuma (açafrão-da-terra): preparo, sabor e cuidados",
    subtitle: "Decocção correta dos rizomas, o papel real da pimenta-preta na absorção e quem deve evitar doses concentradas",
    excerpt:
      "Reconfortante nos dias frios e cheio de aroma picante, o encontro entre gengibre, cúrcuma e limão pede preparo certo e expectativas realistas.",
    category: "Chás",
    coverImage: mediaAssets.gingerTurmericTea,
    coverAlt: "Bule de vidro servindo infusão dourada de gengibre e cúrcuma sobre bancada de pedra com raízes frescas fatiadas, limão e pimenta-preta",
    isoDate: "2026-05-16",
    reviewedDate: "2026-05-16",
    author: defaultAuthor,
    tags: ["Gengibre", "Cúrcuma", "Açafrão-da-terra", "Limão", "Decocção"],
    scientificNames: ["Zingiber officinale", "Curcuma longa"],
    healthNotice:
      "Doses concentradas de gengibre e cúrcuma podem potencializar medicamentos anticoagulantes e interferir em pessoas com cálculos biliares ou gastrite ativa. Gestantes e quem usa remédios contínuos devem consultar médico antes do consumo diário.",
    openingParagraph:
      "Poucas bebidas caseiras reúnem tantos aromas confortantes em uma só xícara quanto o encontro do gengibre fresco (Zingiber officinale) com a cúrcuma — nosso açafrão-da-terra (Curcuma longa) — e um fio de limão espremido na hora. Diferente de flores e folhas delicadas, esses dois ingredientes são rizomas firmes e fibrosos, o que significa que exigem decocção leve em fogo baixo para liberar sabor e cor dourada sem destruir o perfume cítrico do limão.",
    quote: {
      text: "Cozinhe os rizomas primeiro e esprema o limão apenas fora do fogo: assim a bebida ganha frescor vivo sem amargar a casca.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 2,
      servingLabel: "xícaras",
      method: "Decocção",
      temperature: "Fervura branda",
      duration: "8–10 min",
      yieldLabel: "2 xícaras (450 mL)",
      ingredients: [
        { item: "Água filtrada", amount: 450, unit: "mL" },
        { item: "Gengibre fresco em rodelas finas", amount: 25, unit: "g" },
        { item: "Cúrcuma fresca ralada ou em fatias (ou 1/2 colher de chá em pó)", amount: 15, unit: "g" },
        { item: "Grãos de pimenta-preta levemente amassados", amount: 3, unit: "grãos" },
        { item: "Suco de limão espremido na hora", amount: 0.5, unit: "unidade" },
      ],
      steps: [
        "Coloque água, gengibre, cúrcuma e os grãos de pimenta-preta em panela pequena de vidro, inox ou esmaltada.",
        "Leve ao fogo médio até iniciar fervura suave, baixe o fogo e mantenha tampado por 8 a 10 minutos.",
        "Desligue o fogo, aguarde 3 minutos fora do calor e coe em jarra ou bule.",
        "Adicione o suco de limão apenas quando a bebida estiver morna e, se quiser, 1 colher de chá de mel cru.",
      ],
      caution:
        "Use tábua de vidro ou luvas ao manusear cúrcuma fresca para evitar manchas amareladas prolongadas em unhas e bancadas porosas.",
    },
    sections: [
      {
        id: "curcuma-pimenta-e-ciencia",
        heading: "Cúrcuma com pimenta-preta: mito da internet ou química real?",
        paragraphs: [
          "A curcumina presente no açafrão-da-terra é naturalmente pouco absorvida pelo intestino humano quando consumida isoladamente. Estudos de nutrição mostram que a piperina, composto picante da pimenta-preta, reduz a degradação rápida da curcumina no fígado e aumenta sua biodisponibilidade em preparos culinários. Uma pitada mínima — dois ou três grãos amassados — já basta para cumprir esse papel sem deixar o chá ardido demais.",
          "É fundamental, contudo, manter honestidade editorial: o chá dourado apoia a hidratação, o conforto da garganta em dias frios e a alimentação rica em compostos bioativos, mas não cura infecções, não substitui antibióticos e não promove emagrecimento isolado.",
        ],
        factTable: [
          { label: "Nome correto", value: "Curcuma longa (açafrão-da-terra) ≠ Crocus sativus" },
          { label: "Parte usada", value: "Rizoma fresco ou seco · Exige decocção" },
          { label: "Gengibre fresco", value: "Mais aromático e cítrico que o pó seco" },
          { label: "Pimenta-preta", value: "Pitada leve (piperina auxilia absorção)" },
        ],
      },
      {
        id: "acafrao-da-terra-vs-verdadeiro",
        heading: "Não confunda açafrão-da-terra com açafrão verdadeiro",
        paragraphs: [
          "No Brasil, a palavra 'açafrão' quase sempre se refere à cúrcuma amarela intensa, parente direta do gengibre. Já o açafrão verdadeiro vem dos estigmas secos da flor Crocus sativus e custa centenas de vezes mais. Para evitar fraudes em pó muito barato misturado com fubá ou corantes, vale comprar rizomas inteiros na feira e congelar em porções fatiadas prontas para ralar direto na panela.",
        ],
      },
      {
        id: "como-cultivar-rizomas",
        heading: "Como plantar gengibre e cúrcuma em vasos fundos",
        paragraphs: [
          "Ambos os rizomas brotam facilmente quando plantados no início da primavera em vasos largos e profundos (mínimo de 35 cm) com terra solta, rica em composto orgânico e bem drenada. As folhas verdes largas lembram pequenas plantas tropicais ornamentais e ficam lindas em varandas de meia-sombra clara. Após 8 a 10 meses, quando a folhagem começa a amarelar naturalmente, chega a hora da colheita caseira — perfumada como nenhuma versão de supermercado.",
        ],
        bullets: [
          "No verão, experimente a versão gelada: resfrie a decocção, complete com água com gás e um ramo de hortelã.",
          "Se sentir queimação no estômago, reduza a quantidade de gengibre ou evite consumir em jejum.",
          "Guarde a cúrcuma em pó em vidro escuro bem vedado, pois a luz desbota rapidamente sua cor e aroma.",
        ],
      },
      {
        id: "armazenamento-e-usos-culinarios",
        heading: "Conservação dos rizomas frescos e uso no dia a dia além do chá",
        paragraphs: [
          "Uma dúvida comum depois da feira é como evitar que gengibre e cúrcuma murchem ou mofem na gaveta da geladeira. O método mais prático para quem consome pequenas porções é lavar bem os rizomas com escovinha macia, secar totalmente com papel-toalha, fatiar ou guardar inteiros dentro de saco hermético no congelador. Assim eles duram meses com frescor preservado — e, quando congelados, ficam até mais fáceis de ralar direto na panela quente ou no pilão.",
          "Fora da xícara, essa dupla dourada rende preparos simples que enriquecem a cozinha caseira: caldos de legumes aromáticos para noites frias, arroz integral amarelinho com cebola refogada, marinadas suaves para frango ou peixe com limão e até pastas rápidas batidas com mel cru de abelha nativa para acompanhar torradas e bebidas quentes. No leite vegetal ou de vaca bem aquecido com um toque de canela-do-ceilão, forma o clássico leite dourado — uma pausa noturna reconfortante e naturalmente sem cafeína.",
          "Apenas lembre de não exagerar na quantidade diária se tiver estômago sensível, refluxo ou estiver fazendo uso contínuo de anti-inflamatórios e anticoagulantes. Equilíbrio no tempero e constância na alimentação real sempre entregam resultados muito mais duradouros do que doses concentradas de modismo.",
        ],
      },
    ],
    references: [
      {
        title: "Arquivo Naturalizou — Consolidação das pautas de gengibre e cúrcuma",
        source: "naturalizou.com.br",
        note: "Pilar único substituindo 11 artigos sobre gengibre, cúrcuma, açafrão e pimenta-preta.",
      },
      {
        title: "Cultivo de Zingiber officinale e Curcuma longa em clima tropical",
        source: "Embrapa Hortaliças / Literatura de fitoterapia",
        note: "Ciclo de brotação, colheita dos rizomas e biodisponibilidade da curcumina.",
      },
    ],
  },
  {
    id: "24",
    slug: "cha-de-espinheira-santa-e-carqueja-guia-digestivo-renisus",
    title: "Espinheira-santa e carqueja: guia digestivo seguro com base na RENISUS",
    subtitle: "Como funcionam essas duas plantas nativas brasileiras, modo correto de preparo e contraindicações oficiais",
    excerpt:
      "Reconhecida pelo Ministério da Saúde para conforto gástrico, a espinheira-santa ganha clareza ao lado da amarga carqueja — sem exageros nem promessas de emagrecimento.",
    category: "Chás",
    coverImage: mediaAssets.espinheiraCarquejaTea,
    coverAlt: "Ramos frescos de espinheira-santa com folhas serrilhadas e hastes secas aladas de carqueja ao lado de bule e xícara de cerâmica",
    isoDate: "2026-05-10",
    reviewedDate: "2026-05-10",
    author: defaultAuthor,
    tags: ["Espinheira-santa", "Carqueja", "RENISUS", "Gastrite", "Plantas nativas"],
    scientificNames: ["Monteverdia ilicifolia", "Maytenus ilicifolia", "Baccharis trimera"],
    healthNotice:
      "A espinheira-santa é contraindicada na gravidez (risco de contrações uterinas), na amamentação (pode reduzir a produção de leite) e em menores de 12 anos. A carqueja também deve ser evitada por gestantes e lactantes. Dores de estômago persistentes exigem investigação médica.",
    openingParagraph:
      "Entre as plantas medicinais genuinamente brasileiras que mais atravessam gerações está a espinheira-santa (Monteverdia ilicifolia, antes chamada Maytenus ilicifolia). Presente na lista oficial RENISUS, na RENAME e no Formulário de Fitoterápicos da Farmacopeia Brasileira, ela costuma ser procurada por quem busca alívio suave para azia e má digestão. Ao seu lado nas feiras brasileiras aparece a carqueja (Baccharis trimera), famosa pelas hastes verdes aladas e pelo amargor intenso.",
    quote: {
      text: "Reconhecimento oficial não significa ausência de risco: saber quem não deve tomar espinheira-santa é tão importante quanto saber prepará-la.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 2,
      servingLabel: "xícaras",
      method: "Infusão",
      temperature: "95 °C",
      duration: "10 min abafado",
      yieldLabel: "2 xícaras (400 mL)",
      ingredients: [
        { item: "Água filtrada", amount: 400, unit: "mL" },
        { item: "Folhas secas de espinheira-santa (Monteverdia ilicifolia)", amount: 2, unit: "colheres de chá" },
        { item: "Hastes secas de carqueja (opcional, se buscar amargor digestivo)", amount: 0.5, unit: "colher de chá" },
      ],
      steps: [
        "Aqueça a água filtrada até o início da fervura e desligue imediatamente o fogo.",
        "Despeje sobre as folhas secas em recipiente de vidro ou cerâmica.",
        "Tampe por 10 minutos para extrair taninos e flavonoides de maneira equilibrada.",
        "Coe e beba morno antes ou após as principais refeições, sem adoçar.",
      ],
      caution:
        "Não ferva a espinheira-santa junto com a água — o excesso de taninos deixa a bebida muito adstringente e pode irritar o estômago sensível.",
    },
    sections: [
      {
        id: "espinheira-santa-evidencia",
        heading: "Por que a espinheira-santa conquistou lugar no SUS",
        paragraphs: [
          "Pesquisas iniciadas ainda nos anos 1980 no Brasil demonstraram que os taninos, flavonoides e triterpenos das folhas de espinheira-santa ajudam a proteger a mucosa gástrica e modular a acidez estomacal leve. Por isso ela atua como coadjuvante oficial em quadros leves de gastrite, queimação e desconforto após refeições — sempre lembrando que não substitui avaliação endoscópica nem tratamento específico para infecção por H. pylori.",
          "Na hora da compra, cuidado com adulterações frequentes: folhas de outras espécies parecidas (como falsa espinheira-santa) são vendidas com o mesmo nome popular. Procure pacotes que identifiquem explicitamente Monteverdia ilicifolia ou Maytenus ilicifolia.",
        ],
        factTable: [
          { label: "Espinheira-santa", value: "Monteverdia ilicifolia (sin. Maytenus ilicifolia)" },
          { label: "Carqueja verdadeira", value: "Baccharis trimera (hastes verdes aladas)" },
          { label: "Status oficial", value: "RENISUS, RENAME e Farmacopeia Brasileira" },
          { label: "Restrições principais", value: "Gestantes, lactantes e menores de 12 anos" },
        ],
      },
      {
        id: "carqueja-e-mitos-emagrecimento",
        heading: "Carqueja: digestão amarga sem promessas falsas de emagrecer",
        paragraphs: [
          "Antigos artigos da internet prometiam quantidades exatas de quilos perdidos com 'chá de carqueja com limão'. Do ponto de vista nutricional e das diretrizes de saúde, nenhuma infusão provoca queima direta de gordura corporal. O que a carqueja oferece tradicionalmente é um chá amargo estimulante da digestão, que pode reduzir o excesso de gases e substituir bebidas açucaradas — desde que consumido com moderação e fora do período gestacional.",
        ],
      },
      {
        id: "cultivo-e-conservacao",
        heading: "Cultivo de espécies nativas no quintal e cuidados de armazenamento",
        paragraphs: [
          "Tanto a espinheira-santa quanto a carqueja são plantas sul-americanas resistentes que valorizam jardins nativos. A espinheira-santa cresce lentamente como um arbusto elegante de folhas brilhantes e aprecia meia-sombra ou sol ameno em solo fértil e drenado. Já a carqueja adora sol pleno e solos mais secos, florescendo discretamente e atraindo insetos benéficos. Guarde folhas e hastes secas sempre em vidro hermético longe do vapor do fogão.",
        ],
        bullets: [
          "Evite usar espinheira-santa de forma contínua sem pausas ou orientação profissional.",
          "Caso note boca seca, enjoo ou prisão de ventre, suspenda imediatamente o chá.",
          "Pessoas com diabetes ou hipertensão em medicação diária devem alinhar o consumo de carqueja ao médico.",
        ],
      },
      {
        id: "identificacao-botanica-e-adulteracoes",
        heading: "Como identificar espinheira-santa verdadeira e evitar substituições comuns",
        paragraphs: [
          "Por causa da grande procura brasileira pela espinheira-santa, uma das falhas mais frequentes no comércio informal é a venda de plantas parecidas no lugar da espécie oficial. A verdadeira Monteverdia ilicifolia exibe folhas coriáceas (mais durinhas e brilhantes), bordas com pequenos espinhos espaçados ao longo da margem e nervura central bem visível na parte de trás. Ao dobrar a folha seca entre os dedos, ela estala levemente sem farelar como pó fino.",
          "Já a carqueja verdadeira (Baccharis trimera) é inconfundível pelas hastes verdes achatadas com três 'asas' membranosas que sobem por todo o ramo — quase como se a própria haste fosse a folha. Essa característica adapta a planta perfeitamente ao sol forte e a solos secos do Sul e Sudeste brasileiro, evitando perda excessiva de água durante o calor.",
          "Na hora de preparar o chá em casa, prefira usar sempre água filtrada e recipientes de vidro, cerâmica ou aço inox limpo. Evite bules de alumínio riscado ou fervura repetida da mesma erva: reutilizar folhas já infundidas não traz benefício algum e ainda multiplica o risco de contaminação microbiana se o material permanecer úmido sobre a pia de um dia para o outro. Prepare apenas o volume que pretende consumir naquele turno e mantenha o restante do pacote seco, etiquetado com data de compra e guardado em local arejado e escuro.",
        ],
      },
    ],
    references: [
      {
        title: "RENAME / RENISUS — Monteverdia ilicifolia (Espinheira-santa)",
        source: "Ministério da Saúde / ANVISA",
        note: "Indicação tradicional para proteção gástrica e lista oficial de contraindicações.",
      },
      {
        title: "Arquivo Naturalizou — Consolidação de espinheira-santa e carqueja",
        source: "naturalizou.com.br",
        note: "Guia único substituindo 9 artigos repetidos e alegações de emagrecimento.",
      },
    ],
  },
  {
    id: "25",
    slug: "cha-de-canela-e-cravo-ceilao-vs-cassia-e-cuidados",
    title: "Chá de canela e cravo: diferença entre Ceilão e Cássia, preparo e riscos",
    subtitle: "Como escolher a canela mais segura contra excesso de cumarina, preparar combinações com maçã ou louro e proteger gestantes",
    excerpt:
      "Perfumado e acolhedor, o chá de canela esconde uma diferença química essencial entre a casca comum de mercado (Cássia) e a verdadeira do Ceilão.",
    category: "Chás",
    coverImage: mediaAssets.cinnamonCloveTea,
    coverAlt: "Caneca de vidro com chá âmbar de canela e cravo, cascas finas enroladas de canela-do-ceilão, cravos inteiros e fatia seca de maçã",
    isoDate: "2026-05-04",
    reviewedDate: "2026-05-04",
    author: defaultAuthor,
    tags: ["Canela", "Cravo", "Cumarina", "Ceilão", "Especiarias"],
    scientificNames: ["Cinnamomum verum", "Cinnamomum cassia", "Syzygium aromaticum"],
    healthNotice:
      "O consumo excessivo de canela Cássia pode sobrecarregar o fígado devido ao alto teor de cumarina. Gestantes, pessoas com doenças hepáticas ou em uso de anticoagulantes devem evitar chás concentrados de canela sem orientação médica.",
    openingParagraph:
      "O cheiro de canela e cravo fervendo no fim da tarde desperta memória afetiva em qualquer casa brasileira. Ainda assim, poucos leitores conhecem o detalhe mais importante para tomar essa bebida com segurança: existem duas espécies principais vendidas sob o nome de canela — a Cássia (Cinnamomum cassia), comum e mais dura nos mercados, e a canela-do-ceilão (Cinnamomum verum), enrolada em lâminas finas e bem mais pobre em cumarina.",
    quote: {
      text: "Para uso ocasional em bolos e chás de inverno, ambas cumprem seu papel; para consumo frequente, prefira sempre a canela-do-ceilão verdadeira.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 2,
      servingLabel: "xícaras",
      method: "Decocção",
      temperature: "Fervura branda",
      duration: "7–10 min",
      yieldLabel: "2 xícaras (400 mL)",
      ingredients: [
        { item: "Água filtrada", amount: 400, unit: "mL" },
        { item: "Pau de canela-do-ceilão (quebrado ao meio)", amount: 1, unit: "unidade" },
        { item: "Cravos-da-índia inteiros", amount: 3, unit: "unidades" },
        { item: "Fatias finas de maçã fresca com casca (opcional)", amount: 4, unit: "unidades" },
      ],
      steps: [
        "Reúna água, canela e cravos (e as fatias de maçã, se desejar doçura natural) em panela pequena.",
        "Leve ao fogo médio até levantar fervura suave e abaixe imediatamente o fogo.",
        "Mantenha tampado em cozimento brando por 7 a 10 minutos.",
        "Desligue, aguarde 3 minutos fora do calor, coe e sirva morno.",
      ],
    },
    sections: [
      {
        id: "ceilao-vs-cassia-cumarina",
        heading: "Ceilão vs Cássia: o que você precisa saber sobre a cumarina",
        paragraphs: [
          "A cumarina é um composto aromático natural que, ingerido em doses altas e contínuas, está ligado a risco de sobrecarga hepática. A Autoridade Europeia de Segurança dos Alimentos (EFSA) define 0,1 mg/kg de peso corporal por dia como limite tolerável — algo facilmente atingido com meia colher de chá diária de canela Cássia. A canela-do-ceilão contém dezenas de vezes menos cumarina, sendo muito mais segura para quem gosta de especiarias na rotina.",
          "Como diferenciar visualmente antes de comprar? O pau de Cássia forma uma única casca espessa, oca e muito dura de quebrar com os dedos. Já a verdadeira do Ceilão lembra um pequeno charuto macio com múltiplas camadas finíssimas parecidas com papel.",
        ],
        factTable: [
          { label: "Canela-do-ceilão", value: "Cinnamomum verum · Lâminas finas · Baixa cumarina" },
          { label: "Canela Cássia", value: "Cinnamomum cassia · Casca grossa · Alta cumarina" },
          { label: "Combinações clássicas", value: "Cravo, maçã fresca, laranja ou 1 folha de louro" },
          { label: "Atenção botânica", value: "Não confunda com canela-de-velho (Miconia albicans)" },
        ],
      },
      {
        id: "canela-gravidez-e-uso-moderado",
        heading: "Por que gestantes devem moderar e o mito da 'canela abortiva'",
        paragraphs: [
          "Uma pitada de canela no bolo de família dificilmente gera problema em uma gestação saudável. O risco real aparece em chás muito concentrados, óleos essenciais ou suplementos tomados sem orientação, motivo pelo qual profissionais de saúde orientam cautela e moderação durante a gravidez e a lactação. A mesma transparência vale para circulação e glicemia: o chá acompanha bem uma dieta equilibrada, mas nunca substitui tratamento médico.",
        ],
      },
      {
        id: "macas-louro-e-conservacao",
        heading: "Harmonizações aromáticas e conservação das especiarias inteiras",
        paragraphs: [
          "Adicionar duas ou três fatias de maçã madura durante a fervura cria uma doçura frutada que dispensa qualquer açúcar adicionado. Outra dupla tradicional do acervo é canela com uma única folha seca de louro — aromática para manhãs frias, porém forte demais se exagerar na dose. Sempre prefira paus de canela e cravos inteiros em vez de pó pré-moído, guardando em vidros bem fechados longe da luz.",
        ],
        bullets: [
          "Cuidado com o nome: canela-de-velho (Miconia albicans) é outra planta completamente distinta e não tem relação com a especiaria.",
          "Nunca aplique óleo essencial puro de canela ou cravo diretamente na pele, pois causa queimaduras e irritações.",
          "Ao preparar chá com cravo, três botões bastam para 400 mL: excesso de eugenol deixa a bebida picante e adstringente.",
        ],
      },
      {
        id: "receitas-quentes-frias-e-compra",
        heading: "Variações para o ano inteiro e como armazenar especiarias sem perder aroma",
        paragraphs: [
          "O chá de canela e cravo não precisa ficar restrito às noites frias de junho e julho. Nos dias quentes, basta preparar a decocção normalmente, deixar esfriar em jarra de vidro na geladeira e servir com cubos de gelo, meia rodela fina de laranja-baía e um ramo fresco de hortelã. O contraste entre o calor doce da canela-do-ceilão e o perfume cítrico fresco cria uma bebida naturalmente saborosa, ideal para substituir refrigerantes e sucos ultraprocessados sem precisar de açúcar.",
          "Quando comprar especiarias secas a granel ou em pacotes de mercado, faça dois testes simples ao chegar em casa: primeiro observe a cor e o aroma (canela envelhecida perde o cheiro doce e fica acinzentada); depois verifique se os botões de cravo ainda mantêm a pequena cabeça arredondada intacta e liberam óleo perfumado ao serem pressionados levemente com a unha. Se estiverem secos e sem cheiro, renderão um chá sem graça mesmo fervendo por mais tempo.",
          "Armazene sempre paus de canela e cravos inteiros em potes de vidro com tampa de rosca firme, longe do calor direto do fogão e da luz solar. Bem guardados, conservam seus óleos aromáticos por cerca de um ano — enquanto a canela já moída perde boa parte da fragrância em poucas semanas.",
        ],
      },
    ],
    references: [
      {
        title: "Cumarina em canela Cássia vs Ceilão — Limites de segurança alimentar",
        source: "EFSA / Literatura científica e ANVISA",
        note: "Distinção química entre Cinnamomum verum e Cinnamomum cassia e proteção hepática.",
      },
      {
        title: "Arquivo Naturalizou — Consolidação das pautas de canela e cravo",
        source: "naturalizou.com.br",
        note: "Guia único consolidando 8 artigos sobre canela, cravo, maçã e louro (mantendo canela-de-velho separada).",
      },
    ],
  },
  {
    id: "26",
    slug: "cha-de-dente-de-leao-e-cavalinha-preparo-e-cuidados",
    title: "Chá de dente-de-leão e cavalinha: preparo correto, efeito diurético e segurança",
    subtitle: "Como aproveitar duas plantas tradicionais de jardim sem exageros, protegendo rins, pressão e equilíbrio de sais minerais",
    excerpt:
      "Conhecidos pelo sabor herbáceo leve e ação diurética suave, dente-de-leão e cavalinha pedem água boa, tempo de uso curto e atenção especial aos rins.",
    category: "Chás",
    coverImage: mediaAssets.dandelionHorsetailTea,
    coverAlt: "Folhas verdes e flor amarela de dente-de-leão ao lado de hastes finas de cavalinha e xícara de cerâmica com infusão clara",
    isoDate: "2026-04-26",
    reviewedDate: "2026-04-26",
    author: defaultAuthor,
    tags: ["Dente-de-leão", "Cavalinha", "Diurético", "PANC", "Rins"],
    scientificNames: ["Taraxacum officinale", "Equisetum arvense"],
    healthNotice:
      "Cavalinha e dente-de-leão possuem ação diurética e são contraindicados para pessoas com insuficiência renal, cardíaca, uso contínuo de diuréticos ou lítio, gestantes e lactantes. Não use cavalinha por mais de poucos dias seguidos sem avaliação médica.",
    openingParagraph:
      "Quantas vezes você arrancou um dente-de-leão (Taraxacum officinale) da calçada achando que era apenas 'mato'? Essa planta resiliente é uma das PANCs mais admiradas do mundo — suas folhas novas vão para saladas e seu chá leve conversa bem com a cavalinha (Equisetum arvense), famosa pelas hastes finas cheias de sílica natural. Por atuarem aumentando suavemente a eliminação de líquidos, ambas pedem uso consciente e bem hidratado.",
    quote: {
      text: "Chá diurético nunca substitui água pura: quando aumenta a ida ao banheiro, o corpo pede ainda mais hidratação e pausas entre os ciclos.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 2,
      servingLabel: "xícaras",
      method: "Infusão",
      temperature: "95 °C",
      duration: "8–10 min abafado",
      yieldLabel: "2 xícaras (400 mL)",
      ingredients: [
        { item: "Água filtrada", amount: 400, unit: "mL" },
        { item: "Folhas secas de dente-de-leão", amount: 1.5, unit: "colher de chá" },
        { item: "Hastes secas de cavalinha picadas", amount: 1, unit: "colher de chá" },
      ],
      steps: [
        "Aqueça a água filtrada até o início da fervura e apague o fogo.",
        "Despeje sobre as ervas secas em bule de vidro ou cerâmica.",
        "Tampe por 8 a 10 minutos para liberar minerais e flavonoides sem amargar demais.",
        "Coe bem antes de servir — beba preferencialmente pela manhã ou início da tarde.",
      ],
      caution:
        "Evite tomar tarde da noite para não interromper o sono. Pessoas com pedras nos rins ou pressão instável devem consultar o médico antes.",
    },
    sections: [
      {
        id: "diferencas-e-seguranca",
        heading: "Dente-de-leão e cavalinha: sem promessas milagrosas",
        paragraphs: [
          "As folhas de dente-de-leão contêm potássio, amargor digestivo e antioxidantes leves, sendo historicamente usadas tanto em saladas quanto em infusões após refeições. Já a cavalinha concentra sílica e compostos flavonoides com efeito diurético tradicionalmente estudado. Em nenhuma hipótese, porém, essas plantas substituem tratamento para doenças renais, hepáticas ou retenção de líquidos causada por problemas cardíacos.",
          "Como a cavalinha pode reduzir reservas de tiamina (vitamina B1) em uso prolongado e alterar o equilíbrio de eletrólitos, o caminho seguro é limitar o uso a períodos curtos e sempre alternar com dias de água pura e outros chás suaves.",
        ],
        factTable: [
          { label: "Dente-de-leão", value: "Taraxacum officinale · Folhas, flor e raiz" },
          { label: "Cavalinha", value: "Equisetum arvense · Hastes verdes aéreas" },
          { label: "Melhor horário", value: "Manhã ou início da tarde (efeito diurético)" },
          { label: "Contraindicação", value: "Doença renal/cardíaca, gestação e uso de lítio" },
        ],
      },
      {
        id: "colheita-segura-no-jardim",
        heading: "Cuidado com a colheita urbana e plantas parecidas",
        paragraphs: [
          "Embora o dente-de-leão nasça espontaneamente em gramados e jardins, nunca colha folhas de beira de rua, terrenos baldios ou áreas expostas a urina de animais, herbicidas e fuligem de carros. Cultive suas próprias plantas em vaso fundo com terra limpa ou compre ervas secas identificadas pelo nome científico em lojas confiáveis.",
        ],
        bullets: [
          "Na cozinha, folhas jovens de dente-de-leão refogadas com alho lembram rúcula levemente amarga.",
          "As flores amarelas abertas também oferecem pólen acessível para abelhas nativas nos gramados sem veneno.",
          "Mantenha cavalinha longe do alcance de cavalos e animais domésticos, pois espécies de Equisetum podem ser tóxicas para eles.",
        ],
      },
      {
        id: "cultivo-domestico-e-rotina-consciente",
        heading: "Como cultivar em vaso, alternar infusões e respeitar os sinais do corpo",
        paragraphs: [
          "Para quem gosta de observar plantas crescendo de perto, tanto o dente-de-leão quanto a cavalinha rendem uma pequena experiência fascinante de jardinagem — mas exigem recipientes bem diferentes. O dente-de-leão desenvolve uma raiz pivotante comprida e gosta de vasos profundos de pelo menos 25 cm com terra solta e sol pleno, sem competir com plantas mais delicadas. Já a cavalinha prefere vasos amplos e úmidos e pode se espalhar agressivamente em canteiros abertos; por isso, sempre plante-a isolada em um vaso exclusivo com boa contenção lateral.",
          "Na prática cotidiana, vale adotar um princípio simples de fitoterapia responsável: trate chás de perfil diurético como aliados ocasionais, nunca como rotina fixa ininterrupta. Se notar tontura ao levantar, câimbras nas pernas, boca seca persistente ou escurecimento incomum da urina, pare imediatamente o consumo e reforce a ingestão de água pura e alimentos frescos ricos em minerais.",
          "Alternar ao longo da semana com bebidas leves sem ação diurética forte — como capim-limão, camomila, chá branco suave ou água saborizada com rodelas de pepino e limão — mantém o prazer da pausa na xícara sem sobrecarregar rins nem desequilibrar eletrólitos. Lembre-se de que inchaço recorrente nas pernas, mãos ou rosto merece sempre avaliação médica para identificar a causa real antes de recorrer a qualquer infusão caseira.",
          "Com identificação correta, colheita limpa em solo livre de contaminantes e respeito aos limites do organismo, dente-de-leão e cavalinha cumprem com simplicidade e transparência o seu lugar no acervo botânico brasileiro. Ao comprar as ervas secas, dê preferência a lotes recentes embalados a vácuo ou protegidos da luz, verificando sempre a presença do nome científico no rótulo (Taraxacum officinale e Equisetum arvense) e evitando misturas desconhecidas vendidas sem procedência. Assim cada xícara mantém aroma limpo, rastreabilidade clara e preparo consciente.",
        ],
      },
    ],
    references: [
      {
        title: "Monografias de Taraxacum officinale e Equisetum arvense",
        source: "Farmacopeia Brasileira / Fitoterapia baseada em evidências",
        note: "Uso tradicional diurético, duração recomendada e precauções renais.",
      },
      {
        title: "Arquivo Naturalizou — Consolidação de dente-de-leão e cavalinha",
        source: "naturalizou.com.br",
        note: "Guia único consolidando 8 artigos repetidos sobre preparo e segurança.",
      },
    ],
  },
];
