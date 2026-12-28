import { mediaAssets } from "../assets/media";
import { defaultAuthor, type Article } from "./articleTypes";

export const expansaoMeliPaisagismoArticles: Article[] = [
  {
    id: "13",
    slug: "criacao-de-mandacaia-melipona-quadrifasciata-dicas-para-a-vigia-bonita",
    title: "Criação de mandaçaia (Melipona quadrifasciata): dicas para cuidar da vigia bonita",
    subtitle: "Diferenças entre as subespécies MQQ e MQA, entrada raiada de barro, manejo em caixa INPA e perfil do mel",
    excerpt:
      "Dócil, robusta e reconhecida pelas quatro faixas amarelas no abdômen, a mandaçaia é uma das abelhas nativas mais admiradas na meliponicultura brasileira.",
    category: "Meliponicultura",
    coverImage: mediaAssets.mandacaiaEntrance,
    coverAlt: "Abelha mandaçaia com listras amarelas pousada no tubo estriado de barro na entrada da caixa de madeira",
    isoDate: "2026-07-15",
    reviewedDate: "2026-07-15",
    author: defaultAuthor,
    tags: ["Mandaçaia", "Melipona quadrifasciata", "MQQ", "MQA", "Meliponicultura"],
    scientificNames: ["Melipona quadrifasciata", "Schinus terebinthifolia"],
    openingParagraph:
      "Em tupi, mandaçaia significa literalmente 'vigia bonita' — uma homenagem precisa à operária solitária que costuma permanecer atenta na entrada estriada de barro e resina da colônia. Com cerca de 10 a 12 milímetros de comprimento e quatro listras amarelas marcantes no abdômen escuro, a Melipona quadrifasciata conquistou meliponicultores do Sul ao Sudeste e parte do Centro-Leste pela combinação rara de docilidade, rusticidade e mel agridoce altamente valorizado.",
    quote: {
      text: "Uma única guarda calma na entrada raiada de barro já conta ao observador que a colônia de mandaçaia está segura, bem alimentada e em equilíbrio térmico.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "subespecies-mqq-e-mqa",
        heading: "Como diferenciar mandaçaia MQQ e MQA e respeitar cada bioma",
        paragraphs: [
          "Existem duas subespécies naturais muito conhecidas no Brasil. A Melipona quadrifasciata quadrifasciata (MQQ) ocorre em áreas mais frias do Sul e apresenta as faixas amarelas do abdômen contínuas e inteiras. Já a Melipona quadrifasciata anthidioides (MQA) é típica do Sudeste e regiões de clima ligeiramente mais ameno, exibindo faixas interrompidas no centro do dorso.",
          "Respeitar a região de ocorrência natural de cada subespécie evita cruzamentos desordenados e garante melhor adaptação ao inverno e às floradas locais. Mesmo quando o criador mora perto de áreas de transição, o caminho mais ético é adquirir colônias de meliponicultores regularizados da própria região.",
        ],
        factTable: [
          { label: "Comprimento médio", value: "10 a 12 mm · Abdômen escuro com 4 listras amarelas" },
          { label: "Raio de voo efetivo", value: "Até 1.000 m · Coleta concentrada nos primeiros 500 m" },
          { label: "Caixa racional padrão", value: "INPA modular · 15×15 cm a 20×20 cm internos" },
          { label: "Parede térmica", value: "Madeira maciça de 3,0 a 4,0 cm sem tratamento tóxico" },
        ],
      },
      {
        id: "entrada-de-barro-e-comportamento",
        heading: "O papel da entrada de barro e o comportamento calmo na abertura",
        paragraphs: [
          "Diferente da jataí, que constrói um pequeno pito macio de cera clara, a mandaçaia molda uma entrada característica com geoprópolis — mistura de barro úmido e resinas aromáticas que forma raias ou estrias ao redor do orifício. O acesso é estreito o bastante para que uma única operária funcione como porta viva, dificultando a entrada de formigas e pequenos intrusos.",
          "Durante revisões necessárias em dias quentes e sem vento, o manejo costuma ser surpreendentemente tranquilo. A mandaçaia não possui ferrão funcional: quando incomodada, pode pousar nas roupas ou puxar suavemente fios de cabelo, sem risco de ferroadas. Ainda assim, manter inspeções breves e raras protege o equilíbrio térmico da cria e evita o ataque de forídeos.",
        ],
      },
      {
        id: "mel-polinizacao-e-manejo-embrapa",
        heading: "Perfil do mel, flora visitada e papel na polinização de hortaliças",
        paragraphs: [
          "O mel produzido pela mandaçaia possui umidade naturalmente maior do que o mel de Apis mellifera, exibindo consistência fluida, perfume floral fresco e um equilíbrio agridoce com acidez delicada. Pesquisas conduzidas pela Embrapa Florestas apontam que o espectro polínico costuma refletir árvores e arbustos como aroeira-mansa, eucaliptos, uva-do-japão e flora nativa da Mata Atlântica.",
          "Na agricultura, a espécie também se destaca pela polinização por vibração (buzz pollination), fundamental para flores como tomate-cereja, pimentão, berinjela e maracujá. Em estudos de cultivos protegidos, colônias de mandaçaia elevam expressivamente a taxa de frutificação e a uniformidade dos frutos — um recurso valioso inclusive para pequenas hortas urbanas.",
        ],
        bullets: [
          "Mantenha floradas contínuas num raio de 500 metros para reduzir o gasto energético das campeiras.",
          "Proteja as caixas contra sol forte da tarde e ventos frios diretos, garantindo sempre um pouco de sol suave da manhã.",
          "Reserve a alimentação de reforço (xarope leve) apenas para invernos rigorosos, secas extremas ou colônias recém-divididas.",
          "Após a colheita higiênica nas melgueiras, armazene o mel cru refrigerado para preservar aroma e evitar fermentação natural.",
        ],
      },
      {
        id: "erros-frequentes-iniciantes",
        heading: "Cuidados essenciais no primeiro inverno com sua colônia",
        paragraphs: [
          "Em noites frias abaixo de 12 °C, colônias instaladas em caixas de madeira fina gastam muita energia tentando manter os discos de cria próximos de 28 °C a 32 °C. Por isso, investir em paredes grossas (pelo menos 3 cm), vedar frestas externas com fita crepe larga após qualquer revisão e nunca retirar mel na entrada do outono são atitudes que garantem atravessar a estiagem com segurança e vigor na primavera seguinte.",
          "Com manejo respeitoso, sombra filtrada e água limpa nas proximidades, uma colônia forte de mandaçaia pode permanecer produtiva por muitos anos, tornando-se o coração vivo de qualquer quintal ou pequena propriedade rural.",
          "Antes de iniciar a criação, lembre-se também de conferir a presença de espécies inimigas na vizinhança (como formigas-lava-pés e lagartixas próximas ao suporte) e instalar barreiras físicas simples nos pés do cavalete. Com temperatura estável, florada variada e pouca intervenção humana, a mandaçaia recompensa o cuidado com um dos méis mais perfumados da biodiversidade brasileira.",
        ],
      },
    ],
    references: [
      {
        title: "Meliponicultura e manejo de Melipona quadrifasciata",
        source: "Embrapa Florestas / Epagri",
        note: "Espectro polínico, raio de voo e uso em polinização de cultivos protegidos.",
      },
      {
        title: "Arquivo Naturalizou — Criação de Mandaçaia (Vigia Bonita)",
        source: "naturalizou.com.br",
        note: "Reconstrução aprofundada a partir do guia original sobre MQQ e MQA.",
      },
    ],
  },
  {
    id: "14",
    slug: "como-fazer-e-instalar-ninhos-isca-para-capturar-enxames-naturalmente",
    title: "Ninhos-isca e atrativo natural: como atrair enxames sem ferrão com ética",
    subtitle: "Passo a passo com garrafa escura, papelão isolante, loção de própolis e época ideal para respeitar a natureza",
    excerpt:
      "Atrair enxames naturais que buscam moradia nova é a forma mais sustentável de começar — quando feita com materiais corretos, sombra e responsabilidade legal.",
    category: "Meliponicultura",
    coverImage: mediaAssets.baitHiveForest,
    coverAlt: "Ninho-isca artesanal em garrafa envolta em papel kraft e plástico escuro preso com sisal em tronco musgoso de Mata Atlântica",
    isoDate: "2026-07-10",
    reviewedDate: "2026-07-10",
    author: defaultAuthor,
    tags: ["Ninhos-isca", "Atrativo", "Captura ética", "Meliponicultura", "Enxameação"],
    scientificNames: ["Tetragonisca angustula", "Plebeia droryana", "Melipona quadrifasciata"],
    openingParagraph:
      "Quando uma colônia saudável de abelhas sem ferrão cresce demais em seu ninho natural, ela se prepara para dividir família — um processo conhecido como enxameação. Nesse momento, abelhas batedoras saem explorando ocos de árvores, muros e cavidades secas em busca de um lar seguro. Montar um ninho-isca bem isolado permite oferecer um abrigo temporário a esses enxames que, nas cidades, muitas vezes acabariam em lugares expostos a reformas ou venenos.",
    quote: {
      text: "Ninho-isca não é armadilha nem retirada de mata: é um convite silencioso para uma colônia nova que já está à procura de casa.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "materiais-do-ninho-isca",
        heading: "Materiais corretos para simular um oco de árvore escuro e seco",
        paragraphs: [
          "As garrafas PET recicladas de 1,5 L a 2 L funcionam bem para espécies pequenas como jataí e mirins, enquanto recipientes de 3 L a 5 L são mais procurados por abelhas maiores como mandaçaia e borá. O segredo para ser aceito pelas batedoras não está no plástico em si, mas no conforto térmico e na escuridão absoluta do interior.",
          "Enrole primeiro duas ou três camadas de papelão ondulado ou papel kraft seco ao redor da garrafa (para isolar contra oscilações térmicas e absorver condensação) e cubra tudo com lona ou plástico preto resistente. Deixe sempre pequenos furos de dreno na base oposta ao bico, protegidos por tela fina ou cobertos pelo papelão, impedindo que água de chuva ou condensação afogue a colônia.",
        ],
        factTable: [
          { label: "Volume para Jataí / Mirim", value: "Garrafa de 1,5 L a 2 L · Bico/joelho de 12–16 mm" },
          { label: "Volume para Mandaçaia / Uruçu", value: "Garrafa de 3 L a 5 L · Entrada curva mais ampla" },
          { label: "Altura de instalação", value: "1,5 m a 2,5 m do solo · Face abrigada de vento" },
          { label: "Tempo para transferência", value: "60 a 90 dias após consolidação do enxame" },
        ],
      },
      {
        id: "atrativo-natural-vale-a-pena",
        heading: "Como preparar ou escolher a loção atrativa sem exageros",
        paragraphs: [
          "A loção atrativa tradicional nada mais é do que um extrato alcoólico suave feito com própolis, geoprópolis ou cerume limpo de abelhas sem ferrão da própria região macerados em álcool de cereais ou cachaça de boa qualidade. O cheiro de ninho antigo tranquiliza as abelhas exploradoras e acelera o interesse pela isca.",
          "Despeje apenas uma pequena quantidade dentro da garrafa, gire devagar para banhar toda a parede interna e escorra o excesso. Em seguida, deixe a garrafa destampada na sombra por um ou dois dias antes de fechar o bico: o álcool evapora, restando somente uma película perfumada de resina natural. Para quem está começando e ainda não tem colônia própria, adquirir uma loção artesanal de procedência conhecida vale muito a pena e evita desperdício.",
        ],
      },
      {
        id: "onde-instalar-e-erros-comuns",
        heading: "Melhor época e cinco regras para escolher o ponto ideal",
        paragraphs: [
          "No Brasil, a primavera e o início do verão costumam concentrar o maior número de enxameações por conta da abundância de néctar e pólen. Instale suas iscas em árvores saudáveis, beirais de varandas ou pilares sombreados que nunca recebam sol forte à tarde. Evite amarrar arames apertados diretamente na casca da árvore: prefira barbante de sisal ou fita larga, revisando a cada estação.",
        ],
        bullets: [
          "Nunca abra uma isca com movimento recente de abelhas: sacudir ou destampar afugenta o enxame em formação.",
          "Espalhe a loção com moderação apenas dentro da garrafa e na ponta externa do bico de entrada.",
          "Identifique com discrição a data de instalação e visite a cada duas ou três semanas observando de longe.",
          "Jamais capture ninhos já estabelecidos dentro de áreas de preservação ambiental; a prática é irregular.",
        ],
      },
      {
        id: "quando-transferir-para-caixa",
        heading: "Como saber a hora certa de transferir para a caixa racional",
        paragraphs: [
          "A pressa é o maior inimigo da transferência. Depois que o enxame começa a carregar pólen todos os dias e constrói o pito definitivo na entrada da garrafa, aguarde pelo menos 60 a 90 dias (em meses quentes) para que a rainha já tenha postura consolidada e potes de alimento suficientes. Em regiões frias, vale esperar o retorno da primavera.",
          "Por fim, lembre-se de que a captura ética com ninhos-isca vem acompanhada do compromisso de cuidar da nova família. Respeite o limite da Resolução CONAMA nº 496/2020 e, caso receba uma espécie fora da sua lista de manejo, consulte associações locais ou órgãos ambientais do estado para garantir o melhor destino à colônia.",
          "Durante a transferência para a caixa racional definitiva, prepare tudo na sombra e com o máximo de silêncio: mantenha os discos de cria sempre na mesma orientação vertical original, preserve os potes fechados de pólen e vede qualquer fresta externa imediatamente com fita crepe larga para afastar forídeos e facilitar o trabalho de reorganização das operárias.",
        ],
      },
    ],
    references: [
      {
        title: "Resolução CONAMA nº 496/2020 — Criação de abelhas silvestres nativas",
        source: "CONAMA / Ministério do Meio Ambiente",
        note: "Diretrizes legais para captura com iscas e manutenção de colônias.",
      },
      {
        title: "Arquivo Naturalizou — Ninhos-isca, atrativo e colmeias fortes",
        source: "naturalizou.com.br",
        note: "Consolidação das pautas práticas de atração ética e manejo inicial.",
      },
    ],
  },
  {
    id: "15",
    slug: "apicultura-e-meliponicultura-entenda-as-principais-diferencas-e-vantagens",
    title: "Apicultura e meliponicultura: diferenças, vantagens e dicionário essencial",
    subtitle: "Compare abelhas com e sem ferrão, entenda a organização social da colmeia e domine termos como alvado, cerume e samburá",
    excerpt:
      "Embora ambas produzam mel e polinizem flores, criar Apis mellifera e abelhas nativas sem ferrão exige equipamentos, legislação e cuidados completamente distintos.",
    category: "Meliponicultura",
    coverImage: mediaAssets.nativeHoneyPots,
    coverAlt: "Interior de caixa de madeira de abelha sem ferrão revelando potes arredondados de mel em cerume dourado ao lado de colher de vidro",
    isoDate: "2026-07-04",
    reviewedDate: "2026-07-04",
    author: defaultAuthor,
    tags: ["Apicultura", "Meliponicultura", "Dicionário", "Samburá", "Cerume"],
    scientificNames: ["Apis mellifera", "Tetragonisca angustula", "Melipona quadrifasciata"],
    openingParagraph:
      "Quem começa a pesquisar sobre criação de abelhas rapidamente percebe que existem dois universos paralelos: a apicultura, dedicada à abelha exótica europeia ou africanizada (Apis mellifera), e a meliponicultura, voltada às centenas de espécies nativas sem ferrão do Brasil. Conhecer as diferenças entre elas — além do vocabulário básico de manejo — ajuda a escolher o caminho certo para o seu espaço e evita confusões técnicas.",
    quote: {
      text: "Na apicultura os quadros se repetem em favos hexagonais; na meliponicultura cada espécie desenha seus próprios potes orgânicos de cerume.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "comparativo-direto",
        heading: "Principais diferenças entre apicultura e meliponicultura",
        paragraphs: [
          "A primeira distinção está na segurança e na proximidade com residências. Como a Apis mellifera possui ferrão defensivo, o apicultor precisa de macacão, luvas, véu e fumigador, além de instalar o apiário longe de casas, escolas e estradas movimentadas. Já os meliponíneos têm ferrão atrofiado, permitindo a educação ambiental em quintais, varandas e hortas escolares sem risco de ferroadas graves.",
          "Outra diferença decisiva aparece na arquitetura interna da colmeia e no mel. Enquanto a abelha com ferrão armazena mel e pólen em favos hexagonais verticais de cera pura, as abelhas nativas constroem discos horizontais para a cria e potes arredondados de cerume para guardar o mel — que tende a ser mais úmido, mais ácido e em volume menor, porém com valor agregado bastante elevado.",
        ],
        factTable: [
          { label: "Espécies", value: "Apicultura: Apis mellifera · Meliponicultura: 300+ nativas" },
          { label: "Equipamento", value: "Apicultura: macacão/fumigador · Meliponicultura: formão/fita" },
          { label: "Armazenamento", value: "Apicultura: favos hexagonais · Meliponicultura: potes de cerume" },
          { label: "Produção média", value: "Apicultura: 20–40 kg/ano · Meliponicultura: 0,5–4 L/ano" },
        ],
      },
      {
        id: "sociedade-e-castas",
        heading: "A sociedade das abelhas: rainha, operárias e zangões",
        paragraphs: [
          "Tanto na apicultura quanto na meliponicultura, as colônias funcionam como superorganismos altamente organizados divididos em três castas. A rainha é responsável pela postura dos ovos e pela coesão química da família por meio de feromônios. Os zangões têm função reprodutiva durante os voos nupciais. Já as operárias executam todas as tarefas conforme a idade: limpam células, cuidam das larvas, constroem potes, guardam a entrada e buscam néctar, pólen, água e resina fora do ninho.",
          "Uma curiosidade marcante da meliponicultura é a longevidade das colônias e a forma delicada de comunicação perto das flores. Cada espécie mantém um ritmo próprio de trabalho e depende profundamente da biodiversidade ao redor — motivo pelo qual a criação responsável funciona como aliada direta da conservação da flora brasileira.",
        ],
      },
      {
        id: "dicionario-do-meliponicultor",
        heading: "De alvado a samburá: dicionário essencial para iniciantes",
        paragraphs: [
          "Dominar alguns termos básicos torna a leitura de artigos, manuais da Embrapa e conversas com criadores muito mais clara desde o primeiro dia:",
        ],
        bullets: [
          "Alvado (ou pito): orifício ou tubo externo por onde as abelhas entram e saem da caixa.",
          "Cerume: mistura maleável de cera produzida pelas operárias e resinas vegetais coletadas nas plantas.",
          "Samburá: pólen fermentado pelas próprias abelhas dentro dos potes de alimento, rico em proteínas e ácidos orgânicos.",
          "Invólucro: camadas finas de cerume que envolvem os discos de cria como um cobertor natural contra variações de temperatura.",
          "Batume: camada mais dura de barro, própolis e resinas usada por espécies como mandaçaia e uruçu para vedar frestas.",
        ],
      },
      {
        id: "qual-escolher-para-comecar",
        heading: "Afinal, qual atividade combina mais com você?",
        paragraphs: [
          "As duas práticas não competem — ao contrário, complementam a economia rural e a polinização de lavouras. Se o objetivo é grande escala de mel com baixo custo por litro em propriedade rural isolada, a apicultura segue sendo muito eficiente. Se a prioridade é contato próximo com a natureza, manejo leve em pequenos terrenos, conservação de espécies brasileiras e produção artesanal de meliprodutos diferenciados, a meliponicultura é a escolha natural.",
        ],
      },
      {
        id: "convivencia-e-conservacao",
        heading: "É possível ter abelhas nativas e cuidar da polinização urbana?",
        paragraphs: [
          "Uma dúvida recorrente de iniciantes é se caixas de abelhas sem ferrão podem ficar próximas de apiários de Apis mellifera. Em áreas com boa oferta floral contínua, ambas costumam conviver sem grandes problemas; porém, em períodos severos de seca e escassez de néctar, a competição por alimento aumenta bastante em favor das colônias maiores de abelhas com ferrão. Por isso, em sítios pequenos com foco conservacionista, priorizar espécies nativas locais e ampliar o pasto meliponícola traz resultados mais equilibrados.",
          "No dia a dia de manejo da meliponicultura, o kit básico cabe em uma pequena caixa de ferramentas: formão fino de aço inox (para soltar módulos propolizados sem trancos), fita crepe larga (para vedação provisória pós-revisão), lupa simples para observar pólen e cria, pano de algodão limpo e caneta permanente para anotar datas na lateral externa. Menos equipamentos significam menos intervenção e mais atenção ao comportamento natural da colônia.",
        ],
        bullets: [
          "Ferramenta limpa sempre: higienize o formão antes de passar de uma caixa para outra.",
          "Registre em caderno a data de cada divisão, alimentação de reforço e observação de floração.",
          "Valorize o mel nativo pela origem floral e umidade natural — nunca compare apenas por preço de gôndola.",
        ],
      },
    ],
    references: [
      {
        title: "Diferenças entre apicultura e meliponicultura",
        source: "Embrapa Amazônia Ocidental / Embrapa Semiárido",
        note: "Comparativos técnicos de equipamento, manejo e características dos méis.",
      },
      {
        title: "Arquivo Naturalizou — Castas e Dicionário do Meliponicultor",
        source: "naturalizou.com.br",
        note: "Pilar consolidado unindo sociedade das abelhas e glossário técnico.",
      },
    ],
  },
  {
    id: "16",
    slug: "como-construir-um-hotel-para-insetos-polinizadores-e-ajudar-seu-jardim",
    title: "Hotel para insetos polinizadores e jardim amigo dos beija-flores",
    subtitle: "Como abrigar abelhas solitárias nativas com bambu, madeira não tratada e flores tubulares livres de pesticidas",
    excerpt:
      "Nem toda abelha vive em colmeia: muitas espécies brasileiras são solitárias e fundamentais para hortas e pomares. Aprenda a construir um refúgio seguro e funcional.",
    category: "Paisagismo",
    coverImage: mediaAssets.pollinatorHotel,
    coverAlt: "Hotel artesanal de madeira para insetos polinizadores com tubos de bambu, blocos furados, pinhas e gravetos entre sálvias e cosmos",
    isoDate: "2026-06-28",
    reviewedDate: "2026-06-28",
    author: defaultAuthor,
    tags: ["Hotel de insetos", "Abelhas solitárias", "Beija-flores", "Paisagismo ecológico"],
    scientificNames: ["Salvia splendens", "Cosmos bipinnatus", "Antigonon leptopus"],
    openingParagraph:
      "Quando falamos em polinizadores, é comum pensar apenas em abelhas sociais vivendo em grandes caixas de madeira. No entanto, grande parte das abelhas nativas do planeta tem hábitos solitários: cada fêmea constrói seu próprio pequeno túnel em madeira seca ou talos ocos, abastece com pólen e sela o ninho com folhas ou barro. Instalar um hotel para insetos bem projetado — cercado por flores certas — devolve abrigo a esses aliados discretos em quintais e varandas.",
    quote: {
      text: "A beleza de um hotel para polinizadores não está no tamanho da estrutura, mas no silêncio de um jardim livre de venenos e cheio de flores simples.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "anatomia-do-abrigo-seguro",
        heading: "Materiais seguros e diâmetros ideais para abrigos úteis",
        paragraphs: [
          "Um erro comum em hotéis decorativos vendidos prontos é misturar materiais demais sem profundidade adequada. Para abelhas solitárias (como cortadeiras e pedreiras) e pequenas vespas benéficas, o ideal são tubos de bambu secos ou blocos de madeira maciça dura — sempre sem verniz, cola sintética ou tratamento químico em autoclave.",
          "Os furos e gomos devem ter entre 10 cm e 15 cm de profundidade, com apenas uma das extremidades aberta e a parte traseira fechada contra correntes de ar. Variar o diâmetro entre 4 mm e 10 mm acolhe diferentes tamanhos de insetos. Lixe delicadamente a entrada de cada furo para retirar farpas que possam rasgar as asas delicadas dos visitantes.",
        ],
        factTable: [
          { label: "Diâmetro dos tubos", value: "4 mm a 10 mm · Profundidade de 10 a 15 cm" },
          { label: "Fundo fechado", value: "Obrigatório para bloquear vento e predadores" },
          { label: "Cobertura", value: "Beiral sobressalente de madeira ou telha leve" },
          { label: "Altura e posição", value: "1,2 m a 1,8 m · Sol da manhã e sombra à tarde" },
        ],
      },
      {
        id: "higiene-e-prevencao-de-parasitas",
        heading: "Como evitar mofo e parasitas ao longo das estações",
        paragraphs: [
          "Estruturas grandes demais e permanentes costumam acumular ácaros e fungos se nunca forem renovadas. Por isso, especialistas recomendam montar pequenos abrigos modulares onde os feixes de bambu possam ser substituídos após dois ciclos de uso (sempre quando estiverem vazios, após a emergência dos filhotes). A proteção contra chuva direta e o beiral inclinado são indispensáveis para impedir apodrecimento.",
          "Fixe o hotel com firmeza em um pilar, muro ou tronco seco: estruturas penduradas que balançam com o vento raramente são escolhidas pelas fêmeas para nidificação.",
        ],
      },
      {
        id: "plantas-para-polinizadores-e-beija-flores",
        heading: "Combinando o hotel com flores para abelhas e beija-flores",
        paragraphs: [
          "O abrigo sozinho não resolve se não houver alimento por perto. Para criar um corredor que sustente tanto abelhas solitárias e sem ferrão quanto beija-flores, combine plantas de formatos complementares: flores abertas e ricas em pólen (cosmos, zínias, manjericão e calêndula) ao lado de espécies tubulares vibrantes muito visitadas por beija-flores, como sálvia, camarão-vermelho, malvavisco e primavera.",
        ],
        bullets: [
          "Elimine inseticidas sistêmicos e acaricidas em todo o terreno: eles contaminam o néctar e as folhas usadas nos ninhos.",
          "Deixe sempre um pequeno canto do canteiro com solo limpo e não encharcado, pois algumas abelhas solitárias fazem ninhos na terra.",
          "Ofereça água rasa com pedrinhas para pouso de insetos e, se usar bebedouro para beija-flores, lave diariamente com água quente e bucha exclusiva.",
        ],
      },
      {
        id: "observacao-educativa-em-familia",
        heading: "O que observar sem atrapalhar os visitantes",
        paragraphs: [
          "Nos primeiros meses da primavera e do verão, observe em silêncio de uma distância de um metro: em breve você poderá notar tubos selados com círculos precisos de folha verde ou barro seco. Isso significa que o hotel cumpriu sua função. Não remova os lacres nem vire a peça — apenas fotografe, anote a estação e deixe a natureza concluir o ciclo.",
          "Para ampliar ainda mais o impacto educativo em casa ou na escola, combine o hotel de insetos com uma pequena placa identificando as flores do canteiro ao redor e o nome popular dos principais polinizadores da região. Crianças que aprendem cedo a reconhecer uma abelha solitária inofensiva ou um beija-flor construindo ninho crescem com outra relação diante da natureza urbana.",
          "Se você mora em apartamento com varanda ventilada, um abrigo compacto de 20 × 20 cm fixado acima da altura dos vasos já pode receber visitantes discretos em bairros arborizados. Basta garantir que a face aberta fique voltada para o sol brando da manhã, protegida da chuva forte de fim de tarde e longe de luminárias intensas acesas durante toda a noite.",
        ],
      },
      {
        id: "checklist-construcao-rapida",
        heading: "Lista rápida antes de instalar o seu hotel de insetos",
        paragraphs: [
          "Antes de pendurar a estrutura definitivamente, vale fazer uma revisão simples de cinco minutos:",
        ],
        bullets: [
          "Confirme se nenhuma madeira utilizada recebeu verniz, tinta sintética ou tratamento químico contra cupins.",
          "Passe o dedo na borda dos bambus e furos para garantir acabamento liso, sem farpas internas.",
          "Garanta que não haja água empoçada perto da base e que a estrutura não balança com rajadas de vento.",
          "Mantenha distância mínima de alguns metros de portas movimentadas e de lâmpadas noturnas fortes.",
        ],
      },
    ],
    references: [
      {
        title: "Polinizadores no jardim e conservação de abelhas solitárias",
        source: "A.B.E.L.H.A. / Embrapa",
        note: "Orientações sobre diversidade de ninhos, profundidade dos furos e ausência de defensivos.",
      },
      {
        title: "Arquivo Naturalizou — Hotel de insetos e jardim para beija-flores",
        source: "naturalizou.com.br/paisagismo/",
        note: "Consolidação das pautas práticas de paisagismo ecológico.",
      },
    ],
  },
];
