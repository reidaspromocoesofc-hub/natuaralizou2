import { mediaAssets } from "../assets/media";
import { defaultAuthor, type Article } from "./articleTypes";

export const meliponiculturaArticles: Article[] = [
  {
    id: "1",
    slug: "propolis-de-abelhas-nativas-sem-ferrao-saude-sustentabilidade-e-um-mercado-promissor",
    title: "Própolis de abelhas nativas sem ferrão: saúde, sustentabilidade e um mercado promissor",
    subtitle: "Como funciona a produção de própolis e geoprópolis nas espécies brasileiras, cuidados na coleta e perspectivas para produtores familiares",
    excerpt:
      "A própolis das abelhas nativas sem ferrão (ANSF) une propriedades terapêuticas estudadas, conservação da Mata Atlântica e valorização crescente entre meliponicultores.",
    category: "Meliponicultura",
    coverImage: mediaAssets.heroMeliponario,
    coverAlt: "Três caixas racionais de madeira para abelhas sem ferrão cercadas por lavanda, manjericão e cosmos ao sol da manhã",
    isoDate: "2026-09-14",
    reviewedDate: "2026-09-14",
    author: defaultAuthor,
    tags: ["Própolis", "Geoprópolis", "ANSF", "Meliponicultura", "Sustentabilidade"],
    scientificNames: [
      "Tetragonisca angustula",
      "Melipona quadrifasciata",
      "Melipona capixaba",
      "Scaptotrigona",
    ],
    mostReadRank: 1,
    healthNotice:
      "A própolis é tradicionalmente utilizada como cuidado complementar. Pessoas alérgicas a produtos apícolas, gestantes, lactantes ou em uso de medicação contínua devem consultar profissional de saúde antes do uso.",
    openingParagraph:
      "Reconhecida há séculos pelas suas propriedades protetoras, a própolis é um dos materiais mais fascinantes elaborados pelas abelhas. Ao coletar resinas aromáticas de brotos, cascas e botões florais e combiná-las com cerume, enzimas e saliva, as operárias criam um composto multifuncional essencial para a sobrevivência da colmeia. Quando voltamos o olhar para as abelhas nativas sem ferrão (ANSF), esse universo ganha camadas ainda mais ricas de diversidade química, cultural e econômica.",
    quote: {
      text: "As abelhas nativas produzem própolis com características únicas, variando de acordo com a flora local e a espécie, o que agrega valor e diversidade ao produto.",
      author: "Thaiz Romão",
      source: "Acervo Naturalizou — Especial Meliponicultura",
    },
    sections: [
      {
        id: "diferenca-propolis-geopropolis",
        heading: "Própolis e geoprópolis: entenda as diferenças entre os gêneros",
        paragraphs: [
          "Nem toda abelha sem ferrão produz o mesmo tipo de material resinoso. Espécies como jataí (Tetragonisca angustula), borá (Tetragona clavipes), mirins (Plebeia) e mandaguaris (Scaptotrigona) elaboram a própolis propriamente dita, mais maleável e composta basicamente por resinas vegetais e cerume. Já abelhas do gênero Melipona — como mandaçaia, uruçu-nordestina, uruçu-capixaba (Melipona capixaba), guaraipo e manduri — misturam barro ou argila fina à resina, formando a chamada geoprópolis.",
          "Dentro do ninho, tanto a própolis quanto a geoprópolis cumprem funções indispensáveis: vedam frestas contra correntes de ar e chuva, reduzem a entrada de inimigos naturais como formigas e forídeos e mantêm um microambiente mais protegido contra fungos e bactérias. Por isso, a coleta nunca deve deixar a colônia exposta ou fragilizada em épocas frias.",
        ],
        factTable: [
          { label: "Jataí (T. angustula)", value: "Própolis aromática de cerume fino · Colmeias INPA 12×12 cm" },
          { label: "Mandaçaia (M. quadrifasciata)", value: "Geoprópolis escura · Excelente vedação estrutural" },
          { label: "Uruçu-capixaba (M. capixaba)", value: "Geoprópolis de altitude · Bioindicadora ambiental" },
          { label: "Primeira coleta estimada", value: "20 a 30 dias após instalação em colônias fortes" },
        ],
      },
      {
        id: "potencial-terapeutico-e-pesquisa",
        heading: "O que a ciência observa na própolis das abelhas nativas",
        paragraphs: [
          "Estudos acadêmicos brasileiros realizados em universidades e centros ligados à Embrapa apontam que a composição da própolis e da geoprópolis de meliponíneos varia profundamente conforme a vegetação num raio de 400 a 1.500 metros do meliponário. Compostos fenólicos, flavonoides e terpenos extraídos de espécies nativas como aroeira-mansa (Schinus terebinthifolia) e alecrim conferem à substância potencial antioxidante, antimicrobiano e anti-inflamatório.",
          "Ainda que o conhecimento popular valorize seu uso tradicional no cuidado complementar da garganta e da pele, é importante evitar promessas exageradas. Cada lote possui concentração distinta de princípios ativos, o que reforça o papel da padronização e de laudos laboratoriais na profissionalização do setor.",
        ],
        bullets: [
          "Nunca raspe toda a proteção interna da colmeia: retire apenas o excesso nas bordas ou coletores apropriados.",
          "Evite instalar caixas próximas a lavouras com pulverização intensiva de agrotóxicos, pois resinas concentram resíduos.",
          "Prefira armazenar a própolis bruta limpa em potes de vidro bem fechados, ao abrigo da luz e do calor.",
        ],
      },
      {
        id: "mercado-e-sustentabilidade",
        heading: "Um mercado promissor com desafios de padronização",
        paragraphs: [
          "Com o crescimento da meliponicultura no Brasil, a procura por meliprodutos — incluindo mel cru, pólen fermentado (samburá), própolis e geoprópolis — vem ampliando a renda de pequenos produtores e associações familiares. Em levantamentos publicados pelo Naturalizou, meliprodutos como a própolis de ANSF chegam a ser comercializados com margens de 10% a 20% superiores às da própolis convencional de Apis mellifera, refletindo a raridade e a origem botânica regional.",
          "Como destaca o meliponicultor Wilton Montebeller, um dos principais desafios ainda é ampliar pesquisas clínicas e análises laboratoriais acessíveis para certificar cada variedade. Quanto maior o investimento em boas práticas de higiene, rastreabilidade da flora e educação do consumidor, mais sólido será o futuro dessa cadeia produtiva que protege florestas inteiras.",
        ],
        image: {
          src: mediaAssets.jataiMacro,
          alt: "Abelha jataí dourada coletando recursos em flores roxas de manjericão",
          caption: "A biodiversidade do pasto meliponícola define diretamente o aroma e a composição da própolis produzida em cada estação.",
          figureNumber: "Fig. 01",
        },
      },
      {
        id: "manejo-etico-coleta",
        heading: "Boas práticas na coleta sem estressar a colônia",
        paragraphs: [
          "Técnicos e criadores experientes recomendam priorizar a coleta em meses quentes e com boa florada, quando as operárias conseguem recompor rapidamente as vedações. Em alguns modelos de caixa, utiliza-se uma faixa estreita de acetato transparente ou fresta controlada na tampa — sempre protegida contra luz solar direta e predadores — para estimular a deposição organizada de própolis limpa, sem sujar o ninho.",
          "Em colônias recém-divididas ou em períodos de estiagem prolongada, o ideal é suspender totalmente a retirada e reforçar o pasto meliponícola do entorno. Cuidar primeiro da saúde da colmeia é o caminho mais seguro para manter um meliponário produtivo por décadas.",
          "Quanto ao beneficiamento caseiro ou artesanal, a própolis bruta passa por limpeza manual leve para remoção de lascas de madeira ou poeira e pode ser destinada à maceração em álcool de cereais próprio para consumo ou, em preparos sem álcool, à extração aquosa controlada em laboratório. Como cada região imprime cor e aroma distintos — do âmbar-claro ao marrom-esverdeado escuro —, registrar no rótulo a espécie, o município e o período da coleta aumenta a confiança de quem consome e valoriza a origem botânica brasileira.",
        ],
      },
    ],
    references: [
      {
        title: "Arquivo Naturalizou — Própolis de abelhas nativas sem ferrão",
        source: "naturalizou.com.br (depoimentos de Thaiz Romão e Wilton Montebeller)",
        note: "Base editorial original sobre geoprópolis, coleta e mercado de meliprodutos.",
      },
      {
        title: "Guia Ilustrado de Plantas para Meliponicultura",
        source: "Embrapa",
        note: "Referência sobre plantas fornecedoras de resinas, pólen e néctar.",
      },
      {
        title: "Geoprópolis de Melipona capixaba e monitoramento ambiental",
        source: "Rede de pesquisa FEST / UFV / UFES / INMA",
        note: "Papel da geoprópolis como indicador de qualidade ambiental na Mata Atlântica.",
      },
    ],
  },
  {
    id: "2",
    slug: "abelha-jatai-tetragonisca-angustula-o-guia-definitivo-da-abelha-dos-iniciantes",
    title: "Abelha jataí (Tetragonisca angustula): guia completo para iniciantes",
    subtitle: "Como identificar, posicionar a caixa, escolher flores ideais e observar a saúde da colônia sem abrir o ninho",
    excerpt:
      "Dócil, adaptável a quintais urbanos e fundamental para hortas domésticas, a jataí é a espécie mais indicada para quem deseja iniciar na meliponicultura responsável.",
    category: "Meliponicultura",
    coverImage: mediaAssets.jataiMacro,
    coverAlt: "Abelha jataí dourada em voo aproximando-se de flores roxas de manjericão",
    isoDate: "2026-09-10",
    reviewedDate: "2026-09-10",
    author: defaultAuthor,
    tags: ["Jataí", "Tetragonisca angustula", "Iniciantes", "Meliponicultura urbana"],
    scientificNames: ["Tetragonisca angustula", "Ocimum basilicum"],
    mostReadRank: 4,
    openingParagraph:
      "Medindo apenas entre 4 e 5 milímetros de comprimento, a abelha jataí (Tetragonisca angustula) conquistou o carinho de famílias, jardineiros e pesquisadores em praticamente todo o Brasil. Extremamente dócil e silenciosa, ela não possui ferrão funcional e convive pacificamente com crianças e animais domésticos — tornando-se a melhor porta de entrada para quem quer transformar uma varanda ou quintal em refúgio de polinizadores nativos.",
    quote: {
      text: "Observar uma colônia pela manhã é o melhor curso de ecologia que existe: sem abrir a tampa, as abelhas contam tudo sobre o tempo e a florada.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "como-identificar-jatai",
        heading: "Como reconhecer a jataí e entender o papel do pito de entrada",
        paragraphs: [
          "O sinal mais inconfundível de uma colônia de jataí é o pequeno tubo cilíndrico de cera amarelada — conhecido popularmente como pito — projetado para fora da entrada. Esse portal flexível possui múltiplas funções: facilita o controle térmico interno, dificulta a entrada de vento forte e concentra o trabalho das abelhas guardiãs.",
          "Durante o dia, é comum ver de três a dez operárias pairando imóveis em frente ao tubo como pequenas sentinelas. Elas monitoram a aproximação de invasores, enquanto as campeiras chegam carregando pólen em bolinhas alaranjadas ou amarelas presas nas corbículas das patas traseiras. À noite, a colônia frequentemente tece uma delicada renda de cera fechando parcialmente a abertura até o amanhecer.",
        ],
        factTable: [
          { label: "Tamanho médio", value: "4 a 5 mm · Coloração dourada com tórax escuro" },
          { label: "Raio de forrageio", value: "Cerca de 500 a 600 metros ao redor da caixa" },
          { label: "População típica", value: "2.000 a 5.000 indivíduos em colônia madura" },
          { label: "Caixa recomendada", value: "INPA 12×12 cm internos · Madeira de 2 a 2,5 cm" },
        ],
      },
      {
        id: "onde-instalar-caixa",
        heading: "Onde instalar sua primeira caixa no quintal ou varanda",
        paragraphs: [
          "Escolha um local abrigado de ventos fortes, chuvas diretas e sol intenso da tarde. O ideal é que a caixa receba apenas o sol suave da manhã ou luz filtrada sob a copa de uma árvore, permanecendo em sombra arejada entre 11h e 16h. Superaquecimento pode derreter os potes de mel e levar a colônia ao colapso.",
          "A altura recomendada varia de 60 cm a 1,5 metro do solo, sempre com entrada desobstruída para o voo livre das campeiras. Evite apontar o pito diretamente para corredores de passagem de pessoas ou lâmpadas externas acesas à noite, pois a iluminação artificial desorienta operárias que saem fora de hora.",
        ],
        bullets: [
          "Adquira sempre colônias de meliponicultores regularizados; nunca retire enxames de matas nativas.",
          "Não abra a caixa por curiosidade toda semana: cada abertura desfaz a vedação térmica e atrai forídeos.",
          "Disponibilize água limpa em prato raso com pedrinhas ou rolhas flutuantes para pouso seguro.",
        ],
      },
      {
        id: "flores-favoritas-jatai",
        heading: "Plantas e temperos que sustentam a jataí o ano todo",
        paragraphs: [
          "Por ter um alcance de voo mais curto que o das abelhas maiores, a jataí valoriza muito a proximidade das flores. Vasos de manjericão-roxo, alecrim, tomilho, orégano, cosmos e assa-peixe já fazem enorme diferença em apartamentos e pequenos quintais. O segredo é deixar ao menos parte dos ramos florir em vez de podar tudo de uma só vez.",
          "Muitos iniciantes também relatam melhora visível na frutificação de pimenteiras, morangueiros, tomate-cereja e maracujá-do-mato depois que a colônia se estabelece — resultado direto da polinização contínua realizada logo nas primeiras horas da manhã.",
        ],
        image: {
          src: mediaAssets.heroMeliponario,
          alt: "Caixas racionais de madeira cercadas por canteiros floridos",
          caption: "Mesmo poucos metros quadrados com flores abertas e ervas aromáticas fortalecem a alimentação diária das colônias.",
          figureNumber: "Fig. 02",
        },
      },
      {
        id: "ninhos-em-muros",
        heading: "Encontrou um ninho na parede? O que fazer com responsabilidade",
        paragraphs: [
          "A jataí adora cavidades quentes e secas como tijolos baianos, caixas de passagem antigas e troncos ocos. Ela não perfura concreto nem danifica alvenaria. Se o ninho estiver em um local que não prejudica ninguém, o melhor gesto é mantê-lo ali e proteger a área contra pulverizações químicas.",
          "Apenas em casos de reforma inevitável procure um meliponicultor ou associação regional para fazer o resgate técnico seguro e a transferência para caixa racional no momento adequado do ano.",
        ],
      },
      {
        id: "sinais-saude-e-expectativa-mel",
        heading: "Sinais externos de saúde e o que esperar da colheita de mel",
        paragraphs: [
          "Acompanhar a colônia pelo lado de fora evita intervenções desnecessárias. Em dias ensolarados e amenos, o fluxo intenso de campeiras voltando com as patas carregadas de pólen e a presença firme das guardiãs na entrada indicam equilíbrio. Se notar movimento muito reduzido fora do inverno, presença repetida de pequenas moscas rápidas (forídeos) rondando frestas ou cheiro ácido incomum próximo à tampa, vale inspecionar com cuidado e reforçar a vedação externa com fita crepe larga até que as operárias fechem novamente com cerume.",
          "Sobre o mel, é importante alinhar a expectativa desde o início: uma única colônia forte de jataí costuma produzir entre 500 mL e 1 litro por ano, dependendo da riqueza floral da região e do clima. Seu mel é naturalmente mais líquido, levemente ácido e muito aromático, exigindo refrigeração após colhido para evitar fermentação natural.",
        ],
      },
    ],
    references: [
      {
        title: "Criação de abelhas sem ferrão (Meliponicultura)",
        source: "Embrapa Amazônia Ocidental / Embrapa Semiárido",
        note: "Parâmetros técnicos de manejo racional, raio de voo e proteção de ninhos.",
      },
      {
        title: "Arquivo Naturalizou — Guia da abelha Jataí e espécies iniciais",
        source: "naturalizou.com.br",
        note: "Consolidação das pautas sobre Tetragonisca angustula e observação do pito.",
      },
    ],
  },
  {
    id: "3",
    slug: "mulheres-na-meliponicultura-conectando-sustentabilidade-empreendedorismo-e-empoderamento-feminino",
    title: "Mulheres na meliponicultura e a conservação da uruçu-capixaba (Melipona capixaba)",
    subtitle: "Como redes comunitárias, pesquisadoras e associações no Espírito Santo protegem uma espécie ameaçada da Mata Atlântica",
    excerpt:
      "Das montanhas de Santa Teresa aos projetos comunitários em Vitória, o protagonismo feminino fortalece a educação ambiental e salva a emblemática uruçu-capixaba.",
    category: "Meliponicultura",
    coverImage: mediaAssets.urucuCapixabaForest,
    coverAlt: "Floresta nebular de Mata Atlântica no Espírito Santo com caixa rústica de madeira para abelhas nativas entre bromélias e orquídeas",
    isoDate: "2026-09-05",
    reviewedDate: "2026-09-05",
    author: defaultAuthor,
    tags: ["Melipona capixaba", "Uruçu-capixaba", "AMECAP-ES", "Conservação", "Espírito Santo"],
    scientificNames: ["Melipona capixaba"],
    mostReadRank: 2,
    openingParagraph:
      "Entre as montanhas úmidas da Mata Atlântica do Espírito Santo, geralmente entre 800 e 1.200 metros de altitude, vive uma das abelhas sem ferrão mais raras do planeta: a Melipona capixaba, conhecida como uruçu-capixaba ou uruçu-negra. Sua área de ocorrência natural é tão restrita que cada floresta preservada — e cada meliponicultor comprometido com o manejo ético — faz diferença real para o futuro da espécie.",
    quote: {
      text: "Quando uma comunidade aprende a cuidar das abelhas sem ferrão, protege também as árvores, as nascentes e os quintais ao redor.",
      author: "Redação Naturalizou",
      source: "Especial Meliponicultura Capixaba",
    },
    sections: [
      {
        id: "protagonismo-feminino-e-redes",
        heading: "Mulheres à frente da educação ambiental e da geração de renda",
        paragraphs: [
          "A meliponicultura brasileira vive uma transformação silenciosa liderada por mulheres — pesquisadoras, agricultoras familiares, educadoras e empreendedoras que encontram na criação de abelhas sem ferrão um caminho de autonomia financeira alinhado à preservação ambiental. Por não exigir trajes pesados de proteção nem grande esforço físico, a atividade se integra facilmente à rotina de sítios, escolas e quintais comunitários.",
          "No Espírito Santo, iniciativas acompanhadas pelo acervo do Naturalizou — como oficinas educativas no Ifes Santa Teresa, projetos comunitários em Vitória e ações de mobilização de associações como a AMECAP-ES — mostram como a troca de conhecimento multiplica resultados: crianças aprendem a valorizar polinizadores cedo, produtores reduzem o uso de químicos e meliprodutos ganham espaço na gastronomia regional.",
        ],
      },
      {
        id: "conservacao-melipona-capixaba",
        heading: "Por que a uruçu-capixaba está classificada como Em Perigo (EN)",
        paragraphs: [
          "Segundo o Livro Vermelho da Fauna Brasileira Ameaçada de Extinção publicado pelo ICMBio, a Melipona capixaba encontra-se na categoria Em Perigo (EN). Sua sobrevivência em municípios serranos como Santa Teresa, Domingos Martins, Afonso Cláudio, Castelo e Venda Nova do Imigrante depende diretamente da integridade da mata de altitude e do manejo correto nos criatórios.",
          "Além do desmatamento e do uso inadequado de defensivos agrícolas, especialistas de instituições como INMA, UFV, UFES e Embrapa alertam para um risco menos visível: a introdução descontrolada de espécies exóticas da mesma família (como a uruçu-nordestina fora de sua área natural), que pode provocar competição por alimento e hibridação genética indesejada.",
        ],
        factTable: [
          { label: "Status oficial (ICMBio)", value: "Em Perigo (EN) — Fauna Ameaçada" },
          { label: "Habitat principal", value: "Mata Atlântica de altitude (800–1.200 m)" },
          { label: "Núcleo de pesquisa", value: "Santa Teresa (INMA), UFES, UFV, IEMA e Incaper" },
          { label: "Principal ameaça extra", value: "Retirada ilegal de ninhos e hibridação genética" },
        ],
      },
      {
        id: "ciencia-e-geopropolis",
        heading: "Geoprópolis e mel como sentinelas da saúde da floresta",
        paragraphs: [
          "Projetos multidisciplinares de conservação apoiados por redes científicas capixabas utilizam o mel, o pólen e principalmente a geoprópolis da uruçu-capixaba para mapear a variabilidade genética e monitorar impactos ambientais. Como as operárias visitam dezenas de espécies florais — entre elas orquídeas e árvores silvestres de altitude —, os resíduos encontrados no interior das colônias revelam com precisão a saúde da paisagem ao redor.",
          "Para quem mora em outras regiões do Brasil, a melhor forma de apoiar a uruçu-capixaba é respeitar sua distribuição geográfica: não compre colônias fora do habitat natural e valorize sempre as abelhas nativas típicas do seu próprio bioma.",
        ],
      },
      {
        id: "como-apoiar-projetos-locais",
        heading: "Três atitudes concretas para fortalecer a rede de conservação",
        paragraphs: [
          "A proteção das abelhas nativas não acontece apenas em reservas florestais. Pátios domésticos, hortas escolares e propriedades rurais formam corredores essenciais que ligam fragmentos isolados de mata.",
          "Do ponto de vista físico, a uruçu-capixaba distingue-se pela pelagem escura no tórax e no abdômen, adaptada às manhãs frias e úmidas das serras capixabas. Sua atividade de polinização sustenta desde árvores frutíferas silvestres até espécies ornamentais da Mata Atlântica, mantendo o ciclo de sementes que alimenta aves e pequenos mamíferos.",
          "Para atuar dentro da legalidade, todo criador brasileiro deve observar as normas da Resolução CONAMA nº 496/2020 e as diretrizes do órgão ambiental do seu estado (no Espírito Santo, o IEMA). O cadastro correto protege o produtor, evita o comércio irregular de enxames silvestres e fortalece políticas públicas voltadas à preservação de espécies ameaçadas.",
          "Nos municípios serranos, pequenas pousadas rurais e propriedades de café sombreado também têm descoberto o valor do turismo pedagógico: instalar meliponários educativos bem identificados transforma a curiosidade do visitante em engajamento direto pela proteção da floresta e pela compra consciente de produtos regionais.",
        ],
        bullets: [
          "Apoie associações locais de meliponicultores e produtores que trabalhem com rastreabilidade de origem.",
          "Mantenha árvores nativas e flores silvestres em bordas de terreno, evitando a roçada total do sub-bosque.",
          "Compartilhe informação verificada sobre a diferença entre abelhas sem ferrão e vespas ou marimbondos.",
          "Em caso de dúvida sobre criação de espécies ameaçadas, consulte o órgão ambiental estadual ou universidades locais antes de adquirir qualquer colônia.",
        ],
      },
    ],
    references: [
      {
        title: "Livro Vermelho da Fauna Brasileira Ameaçada de Extinção — Melipona capixaba",
        source: "ICMBio / MMA",
        note: "Classificação oficial Em Perigo (EN) e ameaças no Espírito Santo.",
      },
      {
        title: "Conservação e ações de manejo da uruçu-capixaba",
        source: "AMECAP-ES / INMA / UFV / IEMA-ES",
        note: "Iniciativas de educação, genética e proteção da espécie na região serrana.",
      },
      {
        title: "Arquivo Naturalizou — Mulheres na Meliponicultura e Projetos Capixabas",
        source: "naturalizou.com.br/meliponicultura/",
        note: "Reportagens sobre Projeto Guananira, Ifes Santa Teresa e AMECAP-ES.",
      },
    ],
  },
  {
    id: "4",
    slug: "caixas-racionais-o-guia-para-escolher-o-lar-perfeito-para-suas-abelhas",
    title: "Caixas racionais e cavaletes: proteção térmica, umidade e defesa contra formigas",
    subtitle: "Espessura correta da madeira no padrão INPA, tipos de suporte e erros comuns que colocam a colônia em risco",
    excerpt:
      "A saúde de uma colmeia de abelhas sem ferrão começa pela qualidade da madeira e pela firmeza do cavalete. Confira medidas recomendadas e dicas de manutenção.",
    category: "Meliponicultura",
    coverImage: mediaAssets.inpaBeehiveCraft,
    coverAlt: "Caixa racional modular de madeira modelo INPA sobre cavalete firme com potes cerâmicos de proteção contra formigas",
    isoDate: "2026-08-30",
    reviewedDate: "2026-08-30",
    author: defaultAuthor,
    tags: ["Caixas INPA", "Cavaletes", "Manejo", "Meliponicultura"],
    scientificNames: ["Tetragonisca angustula", "Melipona quadrifasciata", "Plebeia droryana"],
    openingParagraph:
      "Na natureza, as abelhas nativas sem ferrão procuram ocos em troncos de árvores vivas, cujas paredes grossas garantem temperatura estável durante madrugadas frias e tardes quentes. Ao trazer o manejo para caixas racionais — como o consagrado modelo modular INPA —, o papel do meliponicultor é reproduzir esse conforto térmico e proteger a base contra umidade e predadores.",
    quote: {
      text: "Madeira fina economiza no dia da compra, mas cobra caro em estresse térmico e perda de colônias no primeiro inverno.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "anatomia-caixa-inpa",
        heading: "Como funciona a caixa racional vertical modelo INPA",
        paragraphs: [
          "Desenvolvido pelo Instituto Nacional de Pesquisas da Amazônia e difundido em manuais da Embrapa, o sistema INPA divide a colmeia em módulos empilháveis. Isso permite expandir o espaço à medida que a população cresce e colher o mel com higiene sem destruir a área de cria.",
          "De baixo para cima, a estrutura reúne: fundo com pequena abertura de entrada (onde se forma o pito), módulo de ninho (onde ficam os discos de cria e a rainha), sobreninho (para expansão da cria em colônias vigorosas), melgueiras (destinadas aos potes de mel e pólen) e tampa com encaixe firme.",
        ],
      },
      {
        id: "espessura-e-madeiras",
        heading: "Espessura da madeira e materiais que você deve evitar",
        paragraphs: [
          "Um dos erros mais frequentes de quem começa é comprar caixas de tábua fina (1,2 cm a 1,5 cm) ou compensados comuns. Chapas finas transferem calor rapidamente para o interior, e compensados costumam conter colas à base de formol e resinas sintéticas prejudiciais às abelhas.",
          "Prefira madeiras maciças secas, sem cheiro forte e sem tratamento químico em autoclave — como cedro, freijó, louro ou eucalipto bem curado. Encaixes precisos evitam frestas excessivas, diminuindo o esforço das operárias na vedação e bloqueando a entrada de forídeos.",
        ],
        factTable: [
          { label: "Mirim-droryana (Plebeia)", value: "10×10 cm internos · Parede de 2,0 a 2,5 cm" },
          { label: "Jataí / Iraí", value: "12×12 cm internos · Parede de 2,0 a 2,5 cm" },
          { label: "Mandaçaia / Uruçu", value: "20×20 cm internos · Parede de 3,0 a 4,0 cm" },
          { label: "Acabamento externo", value: "Apenas óleo mineral/linhaça ou tinta atóxica à base d'água" },
        ],
      },
      {
        id: "importancia-dos-cavaletes",
        heading: "Cavaletes: a primeira linha de defesa contra umidade e formigas",
        paragraphs: [
          "Apoiar a caixa diretamente no chão ou encostada em muros úmidos convida fungos, cupins e formigas predadoras. O cavalete — seja de madeira dura, alvenaria ou ferro pintado — mantém a base seca e eleva a colônia para uma altura ergonômica de manejo, geralmente entre 70 cm e 1 metro.",
          "Para bloquear formigas sem recorrer a venenos, utilize barreiras físicas nos pés do suporte: potes com óleo mineral/vegetal, graxa renovada periodicamente ou cones invertidos feitos de garrafa PET rígida ou chapa metálica. Evite também que galhos e folhas altas encostem na caixa, criando pontes naturais para o acesso de insetos.",
        ],
        bullets: [
          "Nivele levemente o cavalete com pequena inclinação para a frente, impedindo acúmulo de água da chuva na entrada.",
          "Proteja o topo da caixa com pequeno telhado de fibrocimento sem amianto ou madeira sobressalente.",
          "Mantenha distância de pelo menos 50 cm a 1 metro entre caixas de espécies diferentes para reduzir brigas.",
          "Reaplique o óleo nos potes antipredadores a cada dois meses e mantenha o capim sempre aparado sob o suporte.",
        ],
      },
      {
        id: "inpa-vs-modelos-horizontais",
        heading: "Caixa vertical INPA ou modelo horizontal: qual escolher?",
        paragraphs: [
          "Embora o padrão vertical INPA seja hoje o mais difundido pela facilidade de inspeção e colheita nas melgueiras superiores, regiões com inverno rigoroso ou criadores de espécies menores também utilizam caixas horizontais (como o modelo AF ou versões com divisória interna). O modelo horizontal imita a disposição natural de certos ninhos em troncos inclinados, facilitando o manejo em épocas frias sem expor todo o volume da cria ao ar externo.",
          "Independentemente do desenho adotado, um detalhe técnico faz enorme diferença: manter uma folha rígida de acetato transparente sob a tampa permite observar potes de mel, estoque de pólen e vigor populacional sem provocar fuga de calor nem agitar a colônia. Por fora, aplique apenas óleo mineral, óleo de linhaça ou tinta atóxica em tons claros (como branco, areia ou ocre) para refletir a radiação solar e aumentar a durabilidade da madeira exposta ao sereno.",
          "Antes de adquirir ou fabricar suas caixas, confirme sempre a espécie nativa recomendada para sua região e o volume interno compatível. Uma caixa grande demais dificulta a defesa e o aquecimento inicial do enxame; já um módulo apertado demais estimula enxameações frequentes. Medida correta, boa madeira e sombra filtrada formam o tripé mais seguro da meliponicultura doméstica.",
        ],
      },
    ],
    references: [
      {
        title: "Modelos de caixas racionais INPA e conforto térmico",
        source: "INPA / Embrapa",
        note: "Diretrizes de volume interno, espessura de madeira e manejo modular.",
      },
      {
        title: "Arquivo Naturalizou — Caixas racionais e a importância dos cavaletes",
        source: "naturalizou.com.br/meliponicultura/",
        note: "Consolidação dos guias de estrutura física e prevenção de umidade e pragas.",
      },
    ],
  },
];
