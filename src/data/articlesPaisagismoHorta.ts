import { mediaAssets } from "../assets/media";
import { defaultAuthor, type Article } from "./articleTypes";

export const paisagismoHortaArticles: Article[] = [
  {
    id: "10",
    slug: "cronograma-manutencao-para-paisagismo-residencial",
    title: "Cronograma de manutenção para paisagismo residencial e jardim de mel",
    subtitle: "Organize regas, podas, adubação e quatro camadas de floração para manter o jardim equilibrado sem venenos",
    excerpt:
      "Um bom paisagismo diminui o trabalho em vez de multiplicá-lo. Veja como estruturar o cuidado semanal, mensal e sazonal acolhendo polinizadores nativos.",
    category: "Paisagismo",
    coverImage: mediaAssets.livingLandscape,
    coverAlt: "Caminho curvo de pedras cercado por sálvias roxas, cosmos brancos, alecrim e árvores frutíferas",
    isoDate: "2026-08-05",
    reviewedDate: "2026-08-05",
    author: defaultAuthor,
    tags: ["Paisagismo", "Manutenção", "Jardim de mel", "Poda", "Controle natural"],
    scientificNames: ["Antigonon leptopus", "Cosmos bipinnatus", "Schinus terebinthifolia", "Varronia curassavica"],
    mostReadRank: 3,
    openingParagraph:
      "Muitos jardins residenciais parecem impecáveis no dia da inauguração e exaustivos seis meses depois. Quando o projeto ignora o ciclo natural das plantas e depende de gramados aparados demais ou pulverizações químicas frequentes, a manutenção vira obrigação pesada. Um paisagismo vivo — estruturado em camadas e guiado por um cronograma simples — amadurece com beleza, retém umidade e transforma o quintal em santuário para abelhas nativas sem ferrão.",
    quote: {
      text: "Jardim que tem abelha trabalhando de manhã é jardim equilibrado: onde há diversidade floral, raramente há espaço para praga dominante.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "quatro-camadas-jardim-de-mel",
        heading: "Desenhe em quatro camadas para garantir flores o ano inteiro",
        paragraphs: [
          "Inspirado na arquitetura natural de bordas de floresta, o jardim de mel combina espécies de portes diferentes. As forrações e ervas baixas protegem o solo do sol direto; as herbáceas floríferas oferecem néctar acessível; trepadeiras aproveitam muros e pérgolas; e arbustos ou pequenas árvores garantem sombra filtrada, resinas e floração de estiagem.",
          "Sempre que possível, dê preferência a flores de pétalas simples em vez de híbridos muito dobrados. As variedades excessivamente cheias de pétalas costumam esconder o néctar e dificultar o pouso de pequenos meliponíneos como jataí, mirim e iraí.",
        ],
        factTable: [
          { label: "Semanal", value: "Testar umidade do solo · Regar no início da manhã · Trocar água das abelhas" },
          { label: "Mensal", value: "Poda leve de pontas secas · Inspecionar verso das folhas contra pulgões" },
          { label: "Trimestral", value: "Cobertura com composto/húmus · Repor folhas secas (mulch) nos canteiros" },
          { label: "Semestral / Estações", value: "Renovar anuais (cosmos, zínias) · Avaliar sombreamento de inverno" },
        ],
      },
      {
        id: "poda-e-cobertura-morta",
        heading: "Por que as folhas secas caídas são parte do projeto",
        paragraphs: [
          "Varrer totalmente a terra dos canteiros até deixá-la exposta ao sol de meio-dia resseca raízes superficiais e compacta o solo com a chuva. Manter uma camada de 3 a 5 cm de cobertura morta (folhas secas trituradas, casca de árvore ou aparas de poda sem herbicida) reduz drasticamente a evaporação e alimenta fungos benéficos que soltam a terra naturalmente.",
          "Quanto às podas, evite tosar arbustos aromáticos como lavanda, alecrim e erva-baleeira de forma drástica durante o pico da floração. Realize podas leves de formação sempre após o fechamento de cada florada principal, estimulando brotação jovem sem deixar o jardim sem alimento.",
        ],
      },
      {
        id: "controle-ecologico-de-pragas",
        heading: "Controle natural de pragas sem prejudicar abelhas",
        paragraphs: [
          "Se você mantém caixas de abelhas sem ferrão ou deseja atrair polinizadores, inseticidas sintéticos devem ficar totalmente fora do quintal. Na maioria dos casos, pequenos focos de pulgões ou cochonilhas aparecem quando a planta está fraca por excesso de água ou falta de sol.",
        ],
        bullets: [
          "Aumente a circulação de ar e o sol da manhã antes de aplicar qualquer solução.",
          "Para focos localizados, use jato suave de água ou solução leve de sabão de coco neutro aplicada apenas no fim da tarde, nunca sobre flores abertas.",
          "Mantenha plantas atrativas para joaninhas e crisopídeos — predadores naturais que controlam pragas em silêncio.",
          "Higienize tesouras de poda com álcool 70% ao passar de uma planta doente para outra saudável.",
        ],
      },
      {
        id: "rega-e-ajuste-sazonal",
        heading: "Horário da rega e adaptação do cronograma às estações do Brasil",
        paragraphs: [
          "O erro mais comum na rotina semanal é regar pelo relógio em vez de observar o substrato. Antes de ligar a mangueira ou pegar o regador, pressione o dedo cerca de 3 centímetros na terra: se ainda estiver fria e úmida, aguarde mais um dia. Regar sempre no início da manhã permite que as raízes absorvam água antes do calor forte e evita que as folhas permaneçam molhadas durante a noite fria — condição que favorece fungos e oídio.",
          "Em regiões de inverno seco, como grande parte do Sudeste e do Centro-Oeste, diminua as podas verdes e reforce a cobertura morta ao redor de ervas e frutíferas. Aproveite o período para plantar árvores e arbustos nativos que florescem justamente na estiagem, garantindo comida para as abelhas quando quase todo o restante da paisagem entra em dormência. Já no verão chuvoso, revise a drenagem de vasos e cachepôs para que a água nunca empoce junto às raízes.",
          "Para compor um jardim equilibrado desde o primeiro ano, experimente combinar forração de tomilho ou manjericão, maciços de sálvia e cosmos na faixa intermediária, amor-agarradinho (Antigonon leptopus) em um trecho de cerca ensolarada e uma pequena árvore nativa como aroeira-mansa ou pitangueira no fundo. Com o tempo, as próprias espécies assumem o controle do solo, reduzem o crescimento de mato indesejado e transformam a manutenção em um passeio tranquilo de fim de semana.",
        ],
      },
    ],
    references: [
      {
        title: "Arquivo Naturalizou — Cronograma de paisagismo, poda e controle de pragas",
        source: "naturalizou.com.br/paisagismo/",
        note: "Consolidação das pautas práticas de manutenção residencial.",
      },
      {
        title: "Pasto Meliponícola e Calendários de Floração",
        source: "Embrapa",
        note: "Planejamento de espécies com floração complementar ao longo do ano.",
      },
    ],
  },
  {
    id: "11",
    slug: "adubacao-organica-em-paisagismo-dicas-para-um-jardim-mais-saudavel",
    title: "Adubação orgânica, bokashi e minhocário doméstico para solo vivo",
    subtitle: "Como transformar resíduos da cozinha em húmus rico e entender o papel dos microrganismos na recuperação de vasos e canteiros",
    excerpt:
      "Solo fértil não se constrói apenas com fertilizantes rápidos. Aprenda a combinar compostagem, húmus de minhoca e bokashi com base nas orientações da Embrapa.",
    category: "Paisagismo",
    coverImage: mediaAssets.compostBokashiGarden,
    coverAlt: "Húmus de minhoca escuro e úmido em cocho de madeira ao lado de mudas saudáveis e composteira no jardim",
    isoDate: "2026-07-28",
    reviewedDate: "2026-07-28",
    author: defaultAuthor,
    tags: ["Adubação orgânica", "Bokashi", "Minhocário", "Húmus", "Compostagem"],
    scientificNames: ["Eisenia fetida"],
    openingParagraph:
      "Quando uma planta em vaso para de florescer e a terra fica dura como tijolo, o problema raramente se resolve apenas com mais água. A vitalidade de um jardim depende da biologia invisível do solo: milhões de bactérias benéficas, fungos e pequenas minhocas que convertem matéria orgânica em nutrientes assimiláveis pelas raízes. Integrar compostagem doméstica, húmus de minhoca e bokashi fecha o ciclo da casa e reduz o lixo orgânico enviado aos aterros.",
    quote: {
      text: "Cuidar do solo é alimentar o jardim inteiro de baixo para cima: raízes fortes resistem melhor à seca, ao frio e às pragas.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "compostagem-e-minhocario",
        heading: "Compostagem aeróbia e minhocário doméstico sem mau cheiro",
        paragraphs: [
          "Na compostagem tradicional, o segredo para evitar odor desagradável e mosquitinhos é o equilíbrio entre resíduos ricos em nitrogênio (úmidos: cascas de legumes, frutas e borra de café) e materiais ricos em carbono (secos: folhas caídas, serragem limpa sem verniz ou papelão picado). Na prática doméstica, recomenda-se sempre cobrir a porção úmida com aproximadamente o dobro em volume de matéria seca.",
          "O minhocário residencial — geralmente feito com caixas empilháveis bem sombreadas — conta com a ajuda das minhocas californianas (Eisenia fetida). Segundo cartilhas técnicas da Embrapa, o húmus produzido melhora simultaneamente as qualidades físicas (retenção de água e aeração), químicas (disponibilidade gradual de nutrientes) e biológicas do substrato.",
        ],
        factTable: [
          { label: "Composto orgânico", value: "Ideal para grandes canteiros · Liberação gradual" },
          { label: "Húmus de minhoca", value: "Estrutura fofa e rica · Ótimo para vasos e mudas" },
          { label: "Bokashi fermentado", value: "Condicionador biológico · Reativa solos cansados" },
          { label: "O que evitar no minhocário", value: "Carnes, óleos, sal em excesso e cítricos concentrados" },
        ],
      },
      {
        id: "como-funciona-bokashi",
        heading: "Bokashi: o fermentado japonês pesquisado pela Embrapa",
        paragraphs: [
          "Difundido no Brasil por pesquisas de unidades como a Embrapa Agrobiologia e a Embrapa Hortaliças, o bokashi é obtido pela fermentação de farelos vegetais (como farelo de trigo ou arroz) enriquecidos com inoculantes de microrganismos eficientes (EM). Ao contrário de adubos solúveis que apenas forçam um pico rápido de crescimento, o bokashi atua como tônico da microbiota do solo.",
          "Em vasos esgotados, basta afastar levemente a cobertura morta e aplicar uma pequena colher de chá a uma colher de sopa (conforme o tamanho do vaso) próximo à borda, nunca encostada diretamente no caule, cobrindo novamente e regando com água limpa. O efeito costuma aparecer em poucas semanas com folhas mais viçosas e brotação uniforme.",
        ],
      },
      {
        id: "rotina-simples-jardim",
        heading: "Como combinar os três recursos no seu calendário",
        paragraphs: [
          "Você não precisa escolher apenas um método. Uma rotina muito eficiente consiste em direcionar cascas cruas da cozinha para o minhocário, juntar folhas secas de poda na composteira de canto de quintal e usar o bokashi como reforço biológico trimestral em roseiras, frutíferas em vaso e hortas medicinais.",
        ],
        bullets: [
          "Posicione o minhocário na sombra fresca; sol direto acima de 32 °C prejudica as minhocas.",
          "Regue sempre após aplicar adubação orgânica de cobertura para ativar a integração ao solo.",
          "O líquido coletado na base (chorume/biofertilizante aeróbio) deve ser diluído na proporção de 1 parte para 10 de água antes de regar o solo.",
          "Guarde o composto pronto em local abrigado da chuva direta para não perder nutrientes solúveis por lixiviação.",
        ],
      },
      {
        id: "diagnostico-e-ponto-de-uso",
        heading: "Como resolver problemas comuns e reconhecer o húmus pronto",
        paragraphs: [
          "Quem monta a primeira composteira ou minhocário costuma recear mau cheiro ou excesso de mosquitinhos. Na maioria das vezes, esses sinais apontam apenas desequilíbrio de umidade e aeração: se o conteúdo parecer encharcado e pesado, acrescente imediatamente uma camada generosa de serragem limpa ou folhas secas trituradas e revolva delicadamente para devolver oxigênio às bactérias aeróbias. Se estiver seco demais e parado, umedeça de leve com borrifador e mantenha a tampa fechada.",
          "O húmus de minhoca e o composto maduro são fáceis de identificar sem qualquer equipamento: possuem cor marrom-escura uniforme, textura solta que lembra borra de café úmida e aroma agradável de terra de floresta após a chuva. Quando ainda é possível reconhecer cascas inteiras ou cheiro doce de fermentação, dê mais algumas semanas antes de usar em mudas jovens, pois matéria crua em decomposição pode aquecer o vaso e competir por nitrogênio com as raízes.",
          "Diferente de fertilizantes químicos concentrados — que alimentam rapidamente a planta, mas podem salinizar o substrato e empobrecer a microbiota com o uso contínuo —, a adubação orgânica constrói reserva duradoura. Em menos de uma estação, você perceberá que a água infiltra com mais facilidade, os canteiros seguram umidade por mais dias e até as flores de abelhas passam a durar mais tempo abertas.",
        ],
      },
    ],
    references: [
      {
        title: "Compostagem, minhocários e húmus de minhoca",
        source: "Embrapa Tabuleiros Costeiros / Clima Temperado",
        note: "Recomendações de umidade, aeração e melhoria físico-química do solo.",
      },
      {
        title: "Produção e uso do Bokashi na agricultura familiar e hortas",
        source: "Embrapa Agrobiologia / Embrapa Hortaliças",
        note: "Ação microbiológica e revitalização de substratos.",
      },
    ],
  },
  {
    id: "12",
    slug: "2024-o-ano-dos-jardins-comestiveis",
    title: "Jardins comestíveis e hortaliças de sol pleno junto a flores para abelhas",
    subtitle: "Como integrar acelga arco-íris, tomate-cereja, manjericão e calêndula em canteiros elevados bonitos e produtivos",
    excerpt:
      "Unir beleza paisagística e colheita fresca na mesma borda é possível até em quintais compactos. Veja espécies fáceis de sol pleno e dicas de consórcio.",
    category: "Frutas e Horta",
    coverImage: mediaAssets.edibleGardenSunlit,
    coverAlt: "Canteiros elevados de madeira com acelga arco-íris, tomate-cereja, manjericão florido, calêndulas e alecrim ao sol da tarde",
    isoDate: "2026-07-20",
    reviewedDate: "2026-07-20",
    author: defaultAuthor,
    tags: ["Jardim comestível", "Acelga arco-íris", "Horta", "Sol pleno", "Calêndula"],
    scientificNames: ["Beta vulgaris subsp. vulgaris", "Solanum lycopersicum", "Calendula officinalis", "Ocimum basilicum"],
    openingParagraph:
      "A velha separação entre jardim bonito na frente da casa e horta escondida nos fundos está ficando no passado. Os jardins comestíveis combinam folhagens coloridas, flores atrativas e hortaliças rústicas no mesmo canteiro — criando espaços que alimentam tanto a mesa da família quanto as abelhas nativas sem ferrão da vizinhança.",
    quote: {
      text: "Quando a acelga arco-íris encontra a calêndula e o manjericão em flor, o canteiro deixa de ser apenas horta e vira paisagem viva.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "melhores-especies-sol-pleno",
        heading: "Cinco espécies generosas para canteiros com 5 a 6 horas de sol",
        paragraphs: [
          "Para quem deseja resultados consistentes sem depender de estufas complexas, o caminho é começar com hortaliças e ervas de ciclo simples e bom valor visual. A acelga arco-íris (Beta vulgaris) traz talos vibrantes em amarelo, laranja e vermelho e permite colheita folha por folha ao longo de vários meses. O tomate-cereja tutorado em estacas de madeira verticaliza o canteiro e se beneficia enormemente da polinização realizada por abelhas nativas.",
          "Na borda frontal, calêndulas amarelas e alaranjadas (que também rendem flores secas para pomadas e infusões), manjericão-roxo e pequenos pés de alecrim criam uma moldura aromática que ajuda a confundir insetos-praga e atrai polinizadores desde cedo.",
        ],
        factTable: [
          { label: "Acelga arco-íris", value: "Sol pleno · Rega regular · Colheita contínua de folhas" },
          { label: "Tomate-cereja", value: "Sol pleno (6h+) · Tutoramento + polinização por abelhas" },
          { label: "Manjericão-roxo", value: "Sol pleno · Parte das hastes livres para florescer" },
          { label: "Calêndula", value: "Sol pleno · Flores atrativas e uso botânico" },
        ],
      },
      {
        id: "canteiros-elevados-e-drenagem",
        heading: "Vantagens dos canteiros elevados de madeira",
        paragraphs: [
          "Canteiros elevados com 30 a 45 cm de profundidade em madeira resistente (sem tratamento químico tóxico) facilitam o controle da drenagem, aquecem mais rápido após dias chuvosos e tornam a colheita confortável para as costas. Preencha a base com pequena camada de galhos secos ou argila expandida apenas quando necessário e utilize uma mistura solta de terra vegetal, composto orgânico e húmus de minhoca.",
        ],
      },
      {
        id: "consorcio-e-rotacao",
        heading: "Consórcio inteligente e rotação para manter o solo descansado",
        paragraphs: [
          "Evite plantar sempre o mesmo grupo de hortaliças no mesmo canto ano após ano. Alternar folhas (como acelga e alface) com frutos (tomate-cereja, pimenta) e raízes leves (cenoura, rabanete) reduz o acúmulo natural de patógenos de solo e aproveita diferentes profundidades de nutrientes.",
          "Por fim, colha pela manhã enquanto as folhas ainda estão túrgidas e frescas. O sabor das ervas e hortaliças colhidas a poucos passos da cozinha é o melhor incentivo para manter a rotina de cuidado o ano inteiro.",
        ],
        bullets: [
          "Agrupe plantas com necessidade semelhante de rega no mesmo canteiro (ex.: alecrim mais seco na ponta ensolarada).",
          "Sempre deixe ao menos 2 ou 3 flores abertas de manjericão e ervas aromáticas para alimentar as abelhas.",
          "Renove a cobertura morta ao redor das mudas após cada chuva forte.",
          "Respeite o espaçamento entre raízes: folhas apertadas demais retêm umidade e favorecem fungos.",
        ],
      },
      {
        id: "substrato-e-flores-comestiveis",
        heading: "Proporção ideal de substrato e flores comestíveis na borda",
        paragraphs: [
          "O sucesso de um canteiro elevado ou de vasos grandes começa no preenchimento. Uma mistura equilibrada e fácil de preparar combina 2 partes de terra vegetal peneirada, 1 parte de composto orgânico bem curtido ou húmus de minhoca e 1 parte de areia grossa de construção lavada (ou fibra de coco/casca de arroz carbonizada) para garantir aeração e impedir que o solo compacte após algumas semanas de rega.",
          "Para valorizar ainda mais o aspecto paisagístico, reserve as extremidades ensolaradas para flores comestíveis e companheiras clássicas da horta. A capuchinha (Tropaeolum majus) derrama ramos coloridos sobre a borda de madeira com flores alaranjadas de sabor levemente picante que enriquecem saladas; a calêndula oferece pétalas douradas para infusões e pomadas; e o manjericão-roxo traz contraste de folhagem enquanto atrai abelhas desde as primeiras horas da manhã.",
          "Em climas quentes, proteja as hortaliças mais sensíveis com pequenas faixas de sombra parcial nas tardes de verão e mantenha rega constante na base das plantas — evitando molhar diretamente os tomates e folhas de acelga sob sol forte. Com um canteiro bem desenhado de apenas dois metros de comprimento, já é possível colher temperos frescos, folhas coloridas e flores botânicas durante boa parte do ano, integrando cozinha, jardim e polinizadores num único gesto cotidiano.",
          "Uma última recomendação de ouro para iniciantes é escalonar o plantio: em vez de semear todo o pacote de uma só vez, plante metade hoje e o restante duas ou três semanas depois. Esse ritmo simples evita excesso repentino na cozinha e mantém o canteiro sempre vivo, produtivo e florido para as abelhas em diferentes momentos da estação.",
        ],
      },
    ],
    references: [
      {
        title: "Arquivo Naturalizou — Jardins comestíveis, acelga arco-íris e hortaliças de sol pleno",
        source: "naturalizou.com.br",
        note: "Pilar unificado reunindo as pautas de horta doméstica e paisagismo produtivo.",
      },
      {
        title: "Hortaliças em pequenos espaços e manejo orgânico",
        source: "Embrapa Hortaliças",
        note: "Recomendações de profundidade de canteiro, luminosidade e rotação de culturas.",
      },
    ],
  },
];
