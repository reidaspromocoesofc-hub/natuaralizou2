import { mediaAssets } from "../assets/media";
import { defaultAuthor, type Article } from "./articleTypes";

export const expansaoChasPlantasArticles: Article[] = [
  {
    id: "17",
    slug: "aprenda-o-segredo-como-preparar-o-cha-de-hibisco-perfeito",
    title: "Chá de hibisco (Hibiscus sabdariffa): preparo correto, sabor e cuidados",
    subtitle: "Por que usar cálices secos em vez da flor de jardim, como equilibrar a acidez e evitar exageros no consumo diário",
    excerpt:
      "Vibrante na xícara e naturalmente livre de cafeína, o chá de hibisco conquista quente ou gelado. Veja como preparar sem ferver demais e quem deve moderar.",
    category: "Chás",
    coverImage: mediaAssets.hibiscusTeaRuby,
    coverAlt: "Bule de vidro e xícara com chá vermelho-rubi de hibisco, cálices secos, mel cru e rodela de limão sobre linho claro",
    isoDate: "2026-06-22",
    reviewedDate: "2026-06-22",
    author: defaultAuthor,
    tags: ["Hibisco", "Hibiscus sabdariffa", "Antocianinas", "Chás", "Cold brew"],
    scientificNames: ["Hibiscus sabdariffa"],
    healthNotice:
      "O hibisco pode interferir discretamente na pressão arterial e não é recomendado em grandes volumes para pessoas com hipotensão, gestantes, lactantes ou em uso de anti-hipertensivos sem avaliação médica.",
    openingParagraph:
      "Antes de falar em preparo, vale desfazer uma confusão muito comum: o chá de hibisco não é feito com as flores coloridas ornamentais usadas em cercas-vivas brasileiras (Hibiscus rosa-sinensis). A bebida vermelho-rubi vem exclusivamente dos cálices secos de uma espécie específica, a Hibiscus sabdariffa — conhecida no Brasil também como vinagreira ou caruru-azedo. Rica em antocianinas e ácidos orgânicos naturais, ela entrega uma xícara aromática, refrescante e livre de cafeína.",
    quote: {
      text: "Ferver os cálices por longos minutos transforma o frescor frutado do hibisco em acidez agressiva; a água quente abafada preserva cor e perfume.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 2,
      servingLabel: "xícaras",
      method: "Infusão",
      temperature: "90–95 °C",
      duration: "5–6 min abafado",
      yieldLabel: "2 xícaras (400 mL)",
      ingredients: [
        { item: "Água filtrada", amount: 400, unit: "mL" },
        { item: "Cálices secos de Hibiscus sabdariffa", amount: 1.5, unit: "colher de sopa" },
        { item: "Casca fina de laranja ou 1 rodela de gengibre (opcional)", amount: 1, unit: "unidade" },
        { item: "Mel cru (apenas quando morno)", amount: 1, unit: "colher de chá" },
      ],
      steps: [
        "Aqueça a água filtrada até formar pequenas bolhas, desligando logo antes da fervura forte.",
        "Despeje sobre os cálices secos em bule de vidro ou cerâmica e acrescente o gengibre ou casca cítrica se desejar suavizar a acidez.",
        "Tampe bem e deixe abafado por 5 a 6 minutos até alcançar cor rubi brilhante.",
        "Coe imediatamente para interromper a extração dos ácidos e sirva quente ou resfriado com gelo.",
      ],
      caution:
        "Por causa da acidez natural, enxágue a boca com água pura após o consumo frequente para proteger o esmalte dentário.",
    },
    sections: [
      {
        id: "compostos-e-beneficios-reais",
        heading: "O que a ciência observa sem promessas milagrosas",
        paragraphs: [
          "As antocianinas que dão a cor rubi intensa ao hibisco atuam como antioxidantes naturais amplamente estudados. Ensaios clínicos pequenos e revisões de nutrição sugerem que o consumo moderado da infusão sem açúcar pode colaborar como coadjuvante no controle leve da pressão arterial em alguns adultos e ajudar a substituir bebidas açucaradas no dia a dia.",
          "Por outro lado, convém desconfiar de manchetes antigas que prometem 'derreter gordura' ou 'secar em três dias'. O papel do hibisco na rotina alimentar é apoiar a hidratação com zero calorias quando puro, dentro de uma alimentação equilibrada e acompanhamento profissional quando houver alguma condição crônica.",
        ],
      },
      {
        id: "cold-brew-e-combinacoes",
        heading: "Versão gelada (cold brew) para o verão brasileiro",
        paragraphs: [
          "Nos dias quentes, preparar o hibisco a frio suaviza drasticamente a acidez: coloque 2 colheres de sopa de cálices secos em 600 mL de água filtrada gelada dentro de uma jarra fechada e deixe descansar na geladeira por 6 horas. Coe e sirva com folhas frescas de hortelã e uma fatia fina de abacaxi ou laranja. O resultado lembra um refresco natural de frutas vermelhas sem precisar de açúcar.",
        ],
        factTable: [
          { label: "Espécie correta", value: "Hibiscus sabdariffa (vinagreira / rosela)" },
          { label: "Cafeína", value: "Naturalmente zero · Seguro à tarde" },
          { label: "Consumo moderado", value: "1 a 2 xícaras/dia · Sem exagero contínuo" },
          { label: "Conservação dos cálices", value: "Vidro escuro hermético · Longe de umidade" },
        ],
      },
      {
        id: "como-identificar-bom-hibisco",
        heading: "Como escolher cálices de qualidade e conservar o aroma",
        paragraphs: [
          "Prefira sempre os cálices inteiros, de cor vinho escura e textura firme, em vez de misturas trituradas com pó ou aromatizantes artificiais. Se o pacote cheirar a mofo ou apresentar coloração marrom-apagada, o lote provavelmente ficou armazenado por tempo excessivo ou em local úmido. Em casa, transfira para pote de vidro vedado longe do fogão.",
        ],
      },
      {
        id: "cultivo-vinagreira-e-harmonizacoes",
        heading: "Cultivo da vinagreira no jardim e harmonizações na cozinha",
        paragraphs: [
          "Se você tem um canto ensolarado com pelo menos 6 horas de luz direta, cultivar Hibiscus sabdariffa em casa é uma experiência surpreendente. A planta se desenvolve como um arbusto anual de cerca de 1,5 metro, exibindo talos avermelhados e folhas bonitas que também são comestíveis na culinária tradicional do Maranhão e de outros estados do Norte e Nordeste (como no famoso arroz de cuxá).",
          "Após a floração amarela clara, surgem os cálices carnosos vermelho-escuros que podem ser colhidos frescos ou secos à sombra em peneira ventilada. Depois de bem secos, rendem tanto o chá rubi quanto xaropes caseiros leves, geleias azedinhas e infusões combinadas com canela em pau, cravo-da-índia, hortelã fresca ou casca fina de laranja-baía. Em preparos gelados de verão, combine partes iguais de chá de hibisco e água com gás bem fria com um ramo de alecrim para criar uma bebida natural sofisticada e sem álcool.",
          "Por fim, vale lembrar que variar as infusões ao longo da semana evita enjoar do paladar e reduz o risco de consumo excessivo de uma única erva. Alterne o hibisco em dias alternados com camomila, capim-limão, hortelã ou água saborizada natural, respeitando sempre os sinais do próprio corpo e priorizando o prazer sensorial da pausa.",
        ],
        bullets: [
          "Evite preparar ou guardar chá de hibisco em garrafas de alumínio riscado; prefira vidro, cerâmica ou inox.",
          "Não reaqueça a mesma infusão várias vezes ao longo do dia — prepare a quantidade que vai consumir.",
          "Em caso de uso diário de remédios diuréticos ou para pressão, consulte o médico antes de adotar o chá todos os dias.",
        ],
      },
    ],
    references: [
      {
        title: "Arquivo Naturalizou — Consolidação das pautas de Chá de Hibisco",
        source: "naturalizou.com.br",
        note: "Guia único substituindo 7 variações repetidas e removendo alegações exageradas.",
      },
      {
        title: "Composição e usos culinários da vinagreira (Hibiscus sabdariffa)",
        source: "Literatura de nutrição e Embrapa Hortaliças",
        note: "Identificação botânica, antocianinas e precauções de segurança.",
      },
    ],
  },
  {
    id: "18",
    slug: "cha-de-hortela-descubra-beneficios-que-vao-alem-do-sabor",
    title: "Chá de hortelã (Mentha spicata e Mentha piperita): usos, combinações e cultivo",
    subtitle: "Como diferenciar hortelã-comum e hortelã-pimenta, preparar infusões digestivas e evitar que ela invada outros vasos",
    excerpt:
      "Refrescante e sem cafeína, a hortelã vai da horta para o bule em segundos. Conheça seus óleos essenciais, combinações clássicas e dicas de poda.",
    category: "Chás",
    coverImage: mediaAssets.freshMintTea,
    coverAlt: "Folhas frescas de hortelã em tigela de cerâmica ao lado de xícara de vidro com infusão clara, tesoura de jardim e vaso de barro",
    isoDate: "2026-06-16",
    reviewedDate: "2026-06-16",
    author: defaultAuthor,
    tags: ["Hortelã", "Mentha", "Digestão", "Chás", "Horta em vaso"],
    scientificNames: ["Mentha spicata", "Mentha × piperita"],
    healthNotice:
      "Em pessoas com refluxo gastroesofágico intenso ou hérnia de hiato, o mentol pode relaxar a válvula do esôfago e agravar a azia. Evite oferecer chás concentrados de hortelã-pimenta a bebês e crianças muito pequenas.",
    openingParagraph:
      "Poucas ervas aromáticas entregam sensação tão imediata de frescor quanto a hortelã. Fácil de cultivar até na janela da cozinha e naturalmente livre de cafeína, ela atravessa gerações tanto nas infusões após o almoço quanto em sucos, saladas e combinações refrescantes de verão. O segredo para aproveitar todo o perfume — sem amargor nem perda de aroma — está em escolher a variedade certa e respeitar o tempo curto de abafamento.",
    quote: {
      text: "Hortelã gosta de espaço próprio: um vaso de barro exclusivo rende folhas tenras o ano inteiro sem sufocar o manjericão e o alecrim ao lado.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 2,
      servingLabel: "xícaras",
      method: "Infusão",
      temperature: "90 °C",
      duration: "5–7 min abafado",
      yieldLabel: "2 xícaras (400 mL)",
      ingredients: [
        { item: "Água filtrada", amount: 400, unit: "mL" },
        { item: "Folhas frescas de hortelã lavadas", amount: 12, unit: "folhas" },
        { item: "Rodelas finas de casca de abacaxi bem lavada ou gengibre", amount: 2, unit: "unidades" },
      ],
      steps: [
        "Lave suavemente as folhas frescas e rasgue-as uma única vez com os dedos para liberar o aroma sem escurecer.",
        "Despeje a água quente logo antes de ferver sobre a hortelã (e sobre o gengibre ou casca cítrica, se usar).",
        "Tampe imediatamente por 5 a 7 minutos para manter o mentol dentro da xícara.",
        "Coe e beba morno após as refeições ou gelado com algumas pedras de gelo.",
      ],
    },
    sections: [
      {
        id: "hortela-comum-vs-pimenta",
        heading: "Hortelã-comum (spicata) ou hortelã-pimenta (piperita): qual usar?",
        paragraphs: [
          "A hortelã-comum (Mentha spicata), muito cultivada nos quintais brasileiros para quibe e chás leves, tem aroma doce e suave graças à carvona. Já a hortelã-pimenta (Mentha × piperita), de folhas mais escuras e talos ligeiramente arroxeados, concentra alto teor de mentol, entregando frescor intenso muito apreciado após refeições mais pesadas.",
          "Na prática, ambas funcionam excelentemente como infusão pura ou em duplas clássicas do acervo Naturalizou: hortelã com gengibre para dias frios, hortelã com casca de abacaxi fervida previamente para bebida digestiva aromática, ou hortelã com manjericão em extração gelada.",
        ],
        factTable: [
          { label: "Hortelã-comum", value: "Mentha spicata · Doce e suave · Ótima em saladas e chás" },
          { label: "Hortelã-pimenta", value: "Mentha × piperita · Mentol marcante · Mais intensa" },
          { label: "Cultivo ideal", value: "Sol da manhã ou meia-sombra · Solo úmido drenado" },
          { label: "Dica de vaso", value: "Sempre em vaso isolado para conter raízes vigorosas" },
        ],
      },
      {
        id: "cultivo-e-poda-em-vaso",
        heading: "Por que nunca plantar hortelã junto com alecrim ou lavanda",
        paragraphs: [
          "A hortelã cresce por estolões subterrâneos vigorosos e aprecia umidade constante, exatamente o oposto de plantas mediterrâneas como alecrim, tomilho e lavanda, que preferem solo mais seco e sol forte. Mantê-la em um vaso largo e exclusivo evita que ela sufoque vizinhas delicadas e permite podas frequentes nas ponteiras — o melhor estímulo para folhas novas e aromáticas.",
          "Se você deixar dois ou três ramos florescerem na primavera, as pequenas espigas lilases também atrairão abelhas nativas e sírfídeos benéficos para o restante da horta.",
        ],
      },
      {
        id: "dicas-de-colheita-e-secagem",
        heading: "Colheita correta e conservação sem escurecer as folhas",
        paragraphs: [
          "Colha sempre pelas manhãs, logo depois que o orvalho seca, quando a concentração de óleos essenciais está no ponto alto. Caso queira guardar folhas frescas na geladeira por alguns dias, envolva os ramos levemente em papel-toalha úmido dentro de pote fechado. Para secar, pendure pequenos maços em sombra ventilada até ficarem quebradiços — nunca em forno quente ou sol direto.",
        ],
      },
      {
        id: "combinacoes-digestivas-e-multiplicacao",
        heading: "Três combinações clássicas e como multiplicar mudas em água",
        paragraphs: [
          "Um dos motivos pelos quais o chá de hortelã atravessa tantas famílias brasileiras é sua versatilidade de combinações. Com gengibre em rodelas finas, cria uma infusão quente e reconfortante para manhãs frias; com casca limpa de abacaxi previamente fervida por 5 minutos (desligando o fogo antes de adicionar a hortelã), entrega uma bebida cítrica aromática perfeita após refeições fartas; e com capim-limão fresco, rende um blend leve e acolhedor para o meio da tarde.",
          "Multiplicar sua hortelã em casa leva menos de cinco minutos e é uma ótima atividade para quem está montando uma pequena horta de apartamento. Corte um ramo saudável com cerca de 12 centímetros, retire as folhas da metade inferior e apoie em um copo transparente com água filtrada em local bem iluminado, trocando a água a cada dois dias. Em cerca de dez dias surgem raízes brancas firmes, prontas para ir ao vaso definitivo com terra solta e composto orgânico bem curtido.",
          "Sempre que notar as folhas ficando menores ou o substrato compacto demais após um ano no mesmo vaso, retire a touceira, divida as raízes ao meio e replante em terra renovada. Em poucas semanas, a planta volta com vigor renovado para abastecer tanto o bule quanto as saladas frescas da casa.",
        ],
        bullets: [
          "Faça colheitas regulares cortando logo acima de um par de folhas para estimular ramos laterais cheios.",
          "Evite adubos químicos em excesso: matéria orgânica equilibrada preserva melhor o aroma natural das folhas.",
          "Em dias muito quentes, prefira regar a terra diretamente na base em vez de molhar as folhas sob sol forte.",
        ],
      },
    ],
    references: [
      {
        title: "Arquivo Naturalizou — Consolidação de receitas e chás de hortelã",
        source: "naturalizou.com.br",
        note: "Pilar único reunindo hortelã-pimenta, hortelã com gengibre e abacaxi com hortelã.",
      },
      {
        title: "Cultivo de ervas aromáticas em pequenos espaços",
        source: "Embrapa Hortaliças",
        note: "Luminosidade, rega e separação de vasos por exigência hídrica.",
      },
    ],
  },
  {
    id: "19",
    slug: "cha-de-erva-baleeira-conheca-os-incriveis-beneficios-dessa-planta",
    title: "Erva-baleeira (Varronia curassavica): planta nativa do RENISUS no jardim",
    subtitle: "Identificação botânica, uso tradicional reconhecido pelo SUS e como cultivar esse arbusto que também atrai abelhas",
    excerpt:
      "Nativa da costa brasileira e famosa pelo perfume temperado que lembra caldo aromático, a erva-baleeira une valor medicinal estudado e beleza rústica no paisagismo.",
    category: "Plantas e Flores",
    coverImage: mediaAssets.ervaBaleeiraBranch,
    coverAlt: "Ramos frescos de erva-baleeira com folhas verdes serrilhadas e cachos de flores brancas sobre prato de cerâmica e pilão de pedra",
    isoDate: "2026-06-10",
    reviewedDate: "2026-06-10",
    author: defaultAuthor,
    tags: ["Erva-baleeira", "Varronia curassavica", "RENISUS", "Plantas nativas", "Mata Atlântica"],
    scientificNames: ["Varronia curassavica", "Cordia verbenacea"],
    healthNotice:
      "A erva-baleeira auxilia tradicionalmente em cuidados leves, mas dores musculares persistentes, inchaços ou febre exigem avaliação médica. Gestantes e lactantes devem consultar profissional antes do uso interno.",
    openingParagraph:
      "Entre as plantas medicinais brasileiras mais respeitadas pela ciência moderna está a erva-baleeira (Varronia curassavica, também registrada em livros antigos como Cordia verbenacea). Nativa de restingas e bordas de mata da costa atlântica, ela recebeu esse nome popular porque era usada tradicionalmente por pescadores do litoral sul para cuidar de contusões e desconfortos musculares. Hoje, integra oficialmente a lista RENISUS do Ministério da Saúde e ainda brilha no paisagismo sustentável.",
    quote: {
      text: "Basta amassar uma folha verde entre os dedos para reconhecer o perfume inconfundível de tempero rústico que torna a erva-baleeira única.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "identificacao-e-uso-cientifico",
        heading: "Como reconhecer a planta e o que já foi estudado sobre ela",
        paragraphs: [
          "A erva-baleeira forma um arbusto muito ramificado de 1 a 2 metros de altura, com folhas ásperas, verde-oliva, bordas levemente serrilhadas e pequenas inflorescências brancas em espiga. Seu aroma marcante vem de óleos essenciais ricos em alfa-humuleno e beta-cariofileno — compostos amplamente pesquisados por universidades brasileiras e base do primeiro fitoterápico anti-inflamatório tópico desenvolvido integralmente no país.",
          "Na medicina popular e em orientações de fitoterapia do SUS, as folhas são empregadas tanto em infusão abafada quanto em compressas externas mornas sobre regiões cansadas ou doloridas, sempre lembrando que o chá caseiro não substitui medicamentos prescritos em quadros inflamatórios graves.",
        ],
        factTable: [
          { label: "Nomes científicos", value: "Varronia curassavica (sin. Cordia verbenacea)" },
          { label: "Status oficial", value: "Incluída na RENISUS / Ministério da Saúde" },
          { label: "Porte no paisagismo", value: "Arbusto perene · 1,0 a 2,0 m de altura" },
          { label: "Polinizadores", value: "Néctar acessível para abelhas nativas sem ferrão" },
        ],
      },
      {
        id: "preparo-infusao-e-compressa",
        heading: "Infusão abafada correta e preparo de compressa morna",
        paragraphs: [
          "Por concentrar seus compostos ativos em óleos voláteis presentes nas folhas, a erva-baleeira nunca deve ser fervida em panela destampada. Para uma xícara de infusão, utilize cerca de 1 colher de sobremesa de folhas secas picadas (ou 2 a 3 folhas frescas rasgadas) para 200 mL de água recém-fervida, tampando por 10 a 15 minutos antes de coar.",
          "Para uso externo em compressas simples, prepare uma infusão um pouco mais concentrada, aguarde atingir temperatura morna confortável, umedeça uma toalha limpa de algodão e aplique sobre a pele íntegra (sem feridas abertas) por cerca de 15 minutos.",
        ],
      },
      {
        id: "cultivo-e-papel-meliponicola",
        heading: "Cultivo rústico no jardim e atração de polinizadores",
        paragraphs: [
          "No paisagismo residencial, a erva-baleeira é extremamente generosa: aceita sol pleno ou meia-sombra leve, tolera ventos costeiros e solos arenosos desde que bem drenados, e responde muito bem a podas suaves de renovação após cada ciclo de floração. Suas flores brancas discretas são constantemente visitadas por pequenas abelhas nativas como jataí e mirim, funcionando como uma excelente peça de camada arbustiva em jardins de mel.",
        ],
        bullets: [
          "Evite encharcar o vaso ou canteiro: a espécie prefere regas moderadas quando a superfície do solo seca.",
          "Secar folhas colhidas pela manhã na sombra garante estoque perfumado para meses.",
          "Na cozinha experimental, pequenas quantidades de folha fresca picada já foram incorporadas em caldos e farofas como tempero aromático.",
        ],
      },
      {
        id: "propagacao-e-jardim-medicinal",
        heading: "Como propagar mudas e posicionar no jardim medicinal",
        paragraphs: [
          "Embora possa ser multiplicada por sementes frescas coletadas após a maturação dos pequenos frutos vermelhos, a maneira mais prática de obter mudas vigorosas da erva-baleeira é por estaquia de ramos semilenhosos com cerca de 15 centímetros. Retire as folhas inferiores, mantenha duas folhas no topo e plante em substrato leve composto por terra vegetal, composto orgânico e areia grossa lavada, protegendo do sol forte até surgirem os primeiros brotos novos.",
          "No desenho de um jardim residencial, funciona muito bem em bordas ensolaradas junto a alecrim, lavanda, calêndula e capim-limão, criando um pequeno canteiro medicinal de baixíssima manutenção. Ao contrário de espécies ornamentais exóticas que exigem rega diária e fertilizações constantes, a erva-baleeira está perfeitamente adaptada ao clima brasileiro e raramente sofre com pragas quando recebe boa ventilação e luz solar direta.",
          "Vale também atenção especial na hora da compra de folhas secas em feiras ou casas de produtos naturais: exija identificação clara com o nome científico (Varronia curassavica ou Cordia verbenacea) e observe se o produto ainda mantém cor verde-acinzentada suave e aroma característico. Folhas escuras demais ou sem cheiro indicam secagem inadequada ou perda dos óleos essenciais voláteis — exatamente os compostos responsáveis pelo uso tradicional reconhecido no Brasil.",
          "Ao unir cultivo consciente, identificação botânica segura e respeito aos limites da fitoterapia caseira, a erva-baleeira mostra por que valorizar plantas nativas brasileiras é um dos caminhos mais inteligentes para saúde, paisagismo e biodiversidade.",
        ],
      },
    ],
    references: [
      {
        title: "RENISUS — Varronia curassavica (Erva-baleeira)",
        source: "Ministério da Saúde / UFSC / Embrapa",
        note: "Reconhecimento oficial, sinonímia botânica e potencial medicinal estudado.",
      },
      {
        title: "Arquivo Naturalizou — Consolidação das pautas de Erva-baleeira",
        source: "naturalizou.com.br",
        note: "Artigo único consolidando 3 publicações sobre benefícios e preparo.",
      },
    ],
  },
  {
    id: "20",
    slug: "cha-de-alecrim-beneficios-surpreendentes-e-como-usar-no-dia-a-dia",
    title: "Alecrim (Salvia rosmarinus): chá, cuidados com pressão e uso no jardim",
    subtitle: "Guia equilibrado reunindo infusão matinal, esclarecimentos sobre pressão alta, cuidados capilares e cultivo em vasos secos",
    excerpt:
      "Perfumado e vigoroso, o alecrim vai muito além da cozinha. Saiba como preparar o chá com segurança, o que é mito ou verdade e como manter o pé saudável.",
    category: "Plantas e Flores",
    coverImage: mediaAssets.rosemaryInfusion,
    coverAlt: "Ramos frescos de alecrim amarrados com barbante de algodão ao lado de caneca de cerâmica com infusão âmbar clara sobre linho",
    isoDate: "2026-06-04",
    reviewedDate: "2026-06-04",
    author: defaultAuthor,
    tags: ["Alecrim", "Salvia rosmarinus", "Ervas aromáticas", "Pressão alta", "Cultivo"],
    scientificNames: ["Salvia rosmarinus", "Rosmarinus officinalis"],
    healthNotice:
      "Pessoas com hipertensão não controlada, epilepsia ou gestantes devem evitar doses elevadas de chá ou óleo essencial de alecrim. Nunca substitua medicação para pressão por infusões caseiras.",
    openingParagraph:
      "Classificado atualmente pelos botânicos como Salvia rosmarinus (ainda muito conhecido pelo antigo nome Rosmarinus officinalis), o alecrim é um arbusto mediterrâneo que se adaptou admiravelmente ao clima brasileiro. Nas janelas ensolaradas e nos jardins de mel, suas folhas em forma de agulha perfumam as mãos ao menor toque — e suas pequenas flores azuladas atraem abelhas logo nas primeiras horas da manhã.",
    quote: {
      text: "Na dúvida entre regar demais ou esperar mais um dia, o alecrim quase sempre agradece a espera: suas raízes gostam de ar, sol e drenagem firme.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "preparo-e-aroma-na-xicara",
        heading: "Como preparar o chá de alecrim sem amargor excessivo",
        paragraphs: [
          "Para uma xícara equilibrada (200 mL), basta 1 ramo fresco pequeno (cerca de 5 a 7 cm) ou 1 colher de chá rasa de folhas secas. Despeje água quente a cerca de 90 °C, tampe imediatamente e abafe por 5 a 7 minutos. Passar muito desse tempo extrai notas resinosas fortes que podem lembrar sabor de cânfora.",
          "Como apresenta efeito levemente estimulante e aroma revigorante, costuma ser apreciado pela manhã ou após o almoço — inclusive combinado a uma rodela fina de limão ou a um toque discreto de cravo em dias mais frios. Evite consumir tarde da noite caso tenha facilidade para perder o sono.",
        ],
        factTable: [
          { label: "Classificação atual", value: "Salvia rosmarinus (sin. Rosmarinus officinalis)" },
          { label: "Tempo de infusão", value: "5 a 7 min abafado · 90 °C" },
          { label: "Luminosidade ideal", value: "Sol pleno (pelo menos 5 a 6 horas/dia)" },
          { label: "Rega correta", value: "Apenas quando o substrato estiver bem seco" },
        ],
      },
      {
        id: "pressao-alta-e-uso-capilar",
        heading: "Pressão alta, memória e enxágue capilar: separando fato de exagero",
        paragraphs: [
          "Entre as buscas mais comuns do antigo acervo do Naturalizou estavam dúvidas sobre alecrim e pressão alta. Em doses culinárias normais, o tempero é seguro para a maioria das pessoas; já o chá muito concentrado ou uso contínuo excessivo pede cautela em hipertensos, pois tradicionalmente atribui-se à erva efeito discretamente estimulante sobre a circulação.",
          "No cuidado capilar caseiro, muitas pessoas utilizam a infusão fria e coada como último enxágue para perfumar e dar sensação leve ao couro cabeludo. Trata-se de um ritual cosmético suave: em quadros de queda intensa ou dermatite, o diagnóstico dermatológico continua sendo indispensável. Jamais aplique óleo essencial puro de alecrim diretamente na pele sem diluição segura em óleo carreador.",
        ],
      },
      {
        id: "cultivo-sem-erro-em-vasos",
        heading: "Três segredos para manter o alecrim vivo por anos em vaso",
        paragraphs: [
          "O erro número um no Brasil é tratar o alecrim como se fosse alface ou salsinha. Em solos pesados e encharcados, suas raízes apodrecem silenciosamente em poucas semanas. Se quiser multiplicar o seu pé sem comprar novas mudas, basta cortar um ramo firme de 12 centímetros na primavera, retirar as folhas inferiores e apoiar em substrato arenoso úmido à meia-sombra até surgir a primeira brotação.",
        ],
        bullets: [
          "Use substrato arenoso e bem drenado (terra vegetal + areia grossa de construção + composto leve).",
          "Prefira vasos de barro sem pintura, que ajudam a evaporar a umidade excedente pelas paredes.",
          "Evite podar os galhos lenhosos velhos até a base: corte sempre apenas as pontas verdes para estimular novas brotações.",
        ],
      },
      {
        id: "colheita-secagem-e-usos-naturais",
        heading: "Colheita, secagem correta e outros usos naturais do alecrim",
        paragraphs: [
          "Diferente de ervas de ciclo curto como o coentro, um único pé de alecrim bem cuidado permanece produtivo por muitos anos. A melhor colheita ocorre pela manhã, cortando ponteiras de 8 a 10 centímetros com tesoura limpa — nunca puxando os ramos com a mão para não rasgar a casca. Para secar em casa, amarre pequenos maços com barbante de algodão e pendure de cabeça para baixo em um canto seco e sombreado até que as agulhas se soltem com facilidade ao deslizar os dedos.",
          "Além do chá leve e do clássico papel na cozinha (com batatas assadas, pães de fermentação natural e legumes), o alecrim seco combina maravilhosamente com óleos macerados artesanais — como a pomada de calêndula publicada aqui no Naturalizou — e com sais aromáticos para escalda-pés após dias cansativos em pé. Basta misturar 1 xícara de sal grosso natural com 2 colheres de sopa de folhas secas bem picadas e algumas flores secas de lavanda.",
          "No paisagismo de jardins de mel, vale sempre reservar um pequeno trecho de sol pleno para ele: mesmo em épocas secas, quando boa parte dos canteiros reduz o ritmo, o alecrim oferece floração azulada delicada e muito procurada por abelhas nativas. E, assim como toda planta aromática rica em óleos essenciais, o segredo está na moderação e na procedência limpa, livre de agrotóxicos ou poeira urbana excessiva.",
        ],
      },
    ],
    references: [
      {
        title: "Arquivo Naturalizou — Consolidação das pautas de Alecrim",
        source: "naturalizou.com.br",
        note: "Pilar único substituindo 6 artigos repetidos sobre benefícios, pressão e uso capilar.",
      },
      {
        title: "Revisão taxonômica de Salvia rosmarinus e cultivo aromático",
        source: "Literatura botânica e Embrapa Hortaliças",
        note: "Atualização científica do antigo Rosmarinus officinalis e exigências hídricas.",
      },
    ],
  },
  {
    id: "21",
    slug: "como-fazer-muda-de-ora-pro-nobis-e-dar-um-upgrade-na-sua-hortinha",
    title: "Como fazer muda de ora-pro-nóbis (Pereskia aculeata) e cultivar em casa",
    subtitle: "Passo a passo de estaquia recomendada pela Embrapa, manejo de podas, valor proteico real e floração para abelhas",
    excerpt:
      "Rústica, produtiva e classificada como PANC brasileira, a ora-pro-nóbis multiplica-se facilmente por estacas e oferece folhas nutritivas o ano inteiro.",
    category: "Frutas e Horta",
    coverImage: mediaAssets.oraProNobisCuttings,
    coverAlt: "Mudas de ora-pro-nóbis recém-propagadas em vasos de barro sobre bancada rústica de jardim com tesoura de poda e ramo florido branco",
    isoDate: "2026-05-28",
    reviewedDate: "2026-05-28",
    author: defaultAuthor,
    tags: ["Ora-pro-nóbis", "Pereskia aculeata", "PANC", "Estaquia", "Horta"],
    scientificNames: ["Pereskia aculeata"],
    openingParagraph:
      "Uma das maiores joias da cozinha brasileira de quintal é, curiosamente, um cacto com folhas verdadeiras: a ora-pro-nóbis (Pereskia aculeata). Integrante de destaque entre as Plantas Alimentícias Não Convencionais (PANCs), ela suporta períodos secos, cresce vigorosamente em cercas ou vasos grandes e ainda oferece uma floração branca perfumada que vira festa para abelhas nativas sem ferrão em dias de sol.",
    quote: {
      text: "Poucas plantas recompensam tanto quem começa uma horta: um único galho firme vira muda vigorosa em poucas semanas sem exigir equipamentos caros.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "estaquia-passo-a-passo",
        heading: "Como fazer mudas por estaquia sem complicação",
        paragraphs: [
          "Segundo orientações técnicas da Embrapa Hortaliças, o método mais rápido e confiável para propagar a ora-pro-nóbis é a estaquia caulinar. Escolha um ramo sadio e firme da planta mãe (evite pontinhas muito moles ou galhos secos demais) e corte seções com cerca de 10 a 20 centímetros de comprimento usando tesoura higienizada e luvas grossas por causa dos espinhos.",
          "Retire as folhas da metade inferior — reduzindo a perda de água — e mantenha apenas duas ou três folhas no topo. Enterre cerca de um terço da estaca em substrato leve e drenado (mistura de terra vegetal com areia grossa, vermiculita ou casca de arroz carbonizada). Mantenha em local iluminado sem sol escaldante de meio-dia nas primeiras semanas e regue levemente para conservar o substrato apenas úmido. O enraizamento costuma acontecer rápido, sem necessidade de hormônios sintéticos.",
        ],
        factTable: [
          { label: "Tamanho da estaca", value: "10 a 20 cm · Ramos firmes e sadios" },
          { label: "Proteína na folha seca", value: "Acima de 20% na matéria seca (Embrapa)" },
          { label: "Luminosidade definitiva", value: "Sol pleno (5h+) após enraizamento" },
          { label: "Manejo produtivo", value: "Podas sucessivas para estimular brotação jovem" },
        ],
      },
      {
        id: "proteinas-e-valor-nutricional",
        heading: "O que significa na prática o alto teor proteico da ora-pro-nóbis",
        paragraphs: [
          "Pesquisas realizadas pela Embrapa confirmam que a folha seca de ora-pro-nóbis pode ultrapassar 20% de proteína bruta, além de reunir fibras, cálcio, ferro e aminoácidos essenciais. É importante, porém, ler esse dado com transparência: nas folhas frescas e úmidas que vão para o prato, a proporção por grama é naturalmente menor do que na farinha desidratada.",
          "Mesmo assim, inclui-la em refogados, omeletes, caldos de feijão, tortas e pães caseiros enriquece a variedade nutricional da família — sendo excelente complemento vegetal (e não substituto mágico único) em uma dieta equilibrada.",
        ],
      },
      {
        id: "poda-vaso-e-abelhas",
        heading: "Cultivo em vaso, podas e flores que alimentam abelhas",
        paragraphs: [
          "Como a espécie tem hábito trepador, conduzida sem poda ela forma grandes touceiras espinhosas difíceis de colher. Em quintais compactos ou varandas ensolaradas, utilize vasos com pelo menos 30 a 40 cm de profundidade, tutor firme de madeira ou bambu e realize podas leves frequentes nas pontas: quanto mais você colhe os brotos novos, mais macias e abundantes nascem as folhas seguintes.",
        ],
        bullets: [
          "Use sempre luvas ao podar ramos maduros e escolha variedades mais macias disponíveis em feiras agroecológicas.",
          "Evite solos encharcados: como boa cactácea, a ora-pro-nóbis tolera muito mais a seca do que água acumulada na raiz.",
          "Reserve pelo menos um ramo alto livre de poda na época certa para aproveitar a floração perfumada adorada por abelhas nativas.",
        ],
      },
      {
        id: "preparo-culinario-e-consociacao",
        heading: "Como usar na cozinha e combinar com outras plantas na horta",
        paragraphs: [
          "Depois de colher as folhas jovens pela manhã e lavar bem em água corrente, o uso culinário da ora-pro-nóbis é surpreendentemente simples. Fatiada fina como couve, ela vai muito bem refogada rapidamente com alho, azeite e um fio de limão — o calor rápido reduz a mucilagem natural e preserva a textura macia e a cor verde vibrante. Em caldos de feijão, sopas de legumes, panquecas, tortas salgadas e omeletes, acrescenta corpo e frescor sem mascarar o sabor dos temperos.",
          "Para quem deseja secar em casa e preparar pequenas porções de farinha verde para pães e massas, lave apenas folhas impecáveis, seque muito bem com pano limpo e deixe desidratar à sombra em tela fina até ficarem quebradiças antes de triturar no liquidificador. Guarde sempre em vidro bem fechado e ao abrigo da luz.",
          "Na hortinha residencial, lembre-se de planejar o suporte desde cedo: uma treliça simples de madeira ou cerca firme no fundo ensolarado do quintal impede que os galhos avancem sobre caminhos estreitos. Ao pé do suporte, flores rasteiras como calêndula, capuchinha e manjericão aproveitam a meia-sombra leve criada pela copa e atraem ainda mais polinizadores nativos, transformando um único canto produtivo em alimento para a mesa e abrigo para o ecossistema local.",
        ],
      },
    ],
    references: [
      {
        title: "Cultivo, propagação e perfil nutricional da ora-pro-nóbis (Pereskia aculeata)",
        source: "Embrapa Hortaliças / Embrapa Agroindústria de Alimentos",
        note: "Estaquia caulinar, plantio adensado e teor proteico em matéria seca.",
      },
      {
        title: "Arquivo Naturalizou — Como fazer muda de ora-pro-nóbis",
        source: "naturalizou.com.br",
        note: "Guia expandido com cuidados de manejo em vaso e cozinha cotidiana.",
      },
    ],
  },
];
