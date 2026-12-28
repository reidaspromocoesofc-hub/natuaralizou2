import { mediaAssets } from "../assets/media";
import { defaultAuthor, type Article } from "./articleTypes";

export const expansaoLote2PlantasArticles: Article[] = [
  {
    id: "27",
    slug: "cha-de-lavanda-e-alfazema-aroma-sono-e-cultivo",
    title: "Lavanda e alfazema (Lavandula angustifolia): chá noturno, aroma e cultivo em sol pleno",
    subtitle: "Como usar flores culinárias na infusão sem gosto de sabonete, criar saches naturais e atrair abelhas para a varanda",
    excerpt:
      "Icônica pelo perfume calmo e flores lilases adoradas por polinizadores, a lavanda pede medida delicada na xícara e drenagem impecável no vaso.",
    category: "Plantas e Flores",
    coverImage: mediaAssets.lavenderGardenTea,
    coverAlt: "Maço fresco de flores lilases de lavanda amarrado com barbante ao lado de bule e xícara de cerâmica sobre mesa de madeira no jardim",
    isoDate: "2026-04-20",
    reviewedDate: "2026-04-20",
    author: defaultAuthor,
    tags: ["Lavanda", "Alfazema", "Sono", "Paisagismo", "Polinizadores"],
    scientificNames: ["Lavandula angustifolia", "Lavandula dentata"],
    healthNotice:
      "Use apenas flores de lavanda próprias para consumo alimentar (nunca óleos essenciais de difusor ou flores ornamentais com agrotóxicos). Gestantes, crianças pequenas e pessoas em uso de sedativos devem consultar profissional antes de consumir o chá regularmente.",
    openingParagraph:
      "No Brasil, os nomes lavanda e alfazema costumam se misturar nos viveiros — mas na hora de fazer chá ou cuidar do jardim vale conhecer qual espécie você levou para casa. A lavanda-inglesa (Lavandula angustifolia) é a variedade clássica de uso culinário e infusão delicada; já a lavanda-francesa ou dentada (Lavandula dentata), muito comum no clima tropical úmido brasileiro, tem folhas serrilhadas mais perfumadas e brilha mesmo como planta ornamental de jardim de mel.",
    quote: {
      text: "Na xícara de lavanda, menos é sempre mais: meia colher de chá basta para perfumar a noite sem transformar a bebida em perfume forte.",
      author: "Redação Naturalizou",
    },
    recipe: {
      baseServings: 2,
      servingLabel: "xícaras",
      method: "Infusão",
      temperature: "90 °C",
      duration: "4–5 min abafado",
      yieldLabel: "2 xícaras (400 mL)",
      ingredients: [
        { item: "Água filtrada", amount: 400, unit: "mL" },
        { item: "Botões florais secos culinários de Lavandula angustifolia", amount: 1, unit: "colher de chá" },
        { item: "Flores secas de camomila (opcional, suaviza o aroma)", amount: 1, unit: "colher de chá" },
      ],
      steps: [
        "Aqueça a água até formar pequenas bolhas, desligando antes de ferver forte.",
        "Despeje sobre as flores em bule de cerâmica ou vidro.",
        "Tampe por apenas 4 a 5 minutos — tempo maior libera notas canforadas intensas.",
        "Coe e aprecie morno uma hora antes de dormir.",
      ],
    },
    sections: [
      {
        id: "aroma-sono-e-usos-seguros",
        heading: "Aroma, descanso noturno e o cuidado com flores ornamentais",
        paragraphs: [
          "O perfume característico da lavanda vem principalmente do linalol e do acetato de linalila, compostos muito estudados na aromaterapia para sensação de acolhimento e relaxamento antes do sono. Seja em um sachê de tecido sob a fronha, em um escalda-pés morno ou combinada à camomila na xícara, ela convida o corpo a desacelerar no fim do dia.",
          "Nunca prepare chá com ramos comprados em floriculturas comuns ou viveiros convencionais: plantas ornamentais frequentemente recebem defensivos não próprios para ingestão. Para beber, use sempre botões rotulados como culinários ou cultivados organicamente por você.",
        ],
        factTable: [
          { label: "Lavanda culinária", value: "Lavandula angustifolia · Aroma doce e delicado" },
          { label: "Alfazema brasileira", value: "Lavandula dentata · Rústica em clima úmido" },
          { label: "Cultivo ideal", value: "Sol pleno (6h+) · Solo arenoso drenado" },
          { label: "Polinizadores", value: "Néctar muito disputado por abelhas nativas" },
        ],
      },
      {
        id: "cultivo-lavanda-no-brasil",
        heading: "Como fazer a lavanda sobreviver ao verão chuvoso brasileiro",
        paragraphs: [
          "Assim como o alecrim, a lavanda detesta raízes encharcadas e solo argiloso pesado. No Brasil, o segredo para mantê-la bonita por anos é simular o solo pedregoso mediterrâneo: misture terra vegetal com bastante areia grossa ou pedrisco, plante em vaso de barro sem prato acumulando água e garanta pelo menos 6 horas de sol direto. Regue somente quando o substrato secar bem.",
        ],
        bullets: [
          "Após cada floração, faça poda leve tirando apenas as hastes florais secas — nunca corte a parte lenhosa velha.",
          "Em regiões muito úmidas e quentes, escolha Lavandula dentata para o jardim externo.",
          "Para sachês perfumados, colha as espigas quando metade das flores estiver aberta e seque de cabeça para baixo à sombra.",
        ],
      },
      {
        id: "jardim-mediterraneo-e-usos-domesticos",
        heading: "Combinações no paisagismo, propagação e usos caseiros além da xícara",
        paragraphs: [
          "No desenho de jardins secos e ensolarados, a lavanda fica espetacular formando pequenas bordaduras cinza-esverdeadas ao lado de alecrim, tomilho, sálvia e calêndula. Todas compartilham a mesma exigência de drenagem rápida, sol abundante e regas espaçadas — o que facilita imensamente a manutenção do canteiro e cria um verdadeiro corredor aromático para abelhas nativas sem ferrão logo nos primeiros raios de sol da manhã.",
          "Para multiplicar suas mudas em casa sem gastar muito, faça a estaquia de primavera ou início do outono: corte ramos firmes não floridos de cerca de 10 a 12 centímetros, retire suavemente as folhas da metade inferior e apoie em substrato arenoso úmido (nunca encharcado) à meia-sombra iluminada. Em poucas semanas surgem as primeiras raízes brancas, prontas para migrar para o vaso de barro definitivo.",
          "Na rotina da casa, as flores secas colhidas à sombra também rendem um ótimo sachê natural para gavetas de roupas de cama, um escalda-pés morno com sal grosso após dias longos em pé ou um vinagre aromático de limpeza suave (basta macerar ramos secos em vinagre de álcool branco por duas semanas antes de coar). Evite sempre pingar óleo essencial puro diretamente na pele ou oferecer preparos aromáticos concentrados a bebês e gatos domésticos. Quando quiser variar a experiência noturna, experimente combinar meia colher de chá de lavanda com folhas de melissa fresca ou capim-limão colhido na hora: a mistura equilibra o toque floral intenso e cria uma pausa sensorial leve que convida ao descanso tranquilo sem cafeína nem promessas exageradas.",
          "Como última dica prática de armazenamento, guarde os botões secos longe de fogão e umidade em vidro âmbar com tampa bem vedada. Se abrir o frasco e não sentir mais o aroma característico da planta, prefira renovar o estoque da próxima estação em vez de exagerar na dose dentro da chaleira.",
        ],
      },
    ],
    references: [
      {
        title: "Arquivo Naturalizou — Consolidação das pautas de lavanda e alfazema",
        source: "naturalizou.com.br",
        note: "Guia único reunindo chá noturno, cuidados contra ansiedade e cultivo.",
      },
      {
        title: "Cultivo de Lavandula spp. em clima subtropical e tropical",
        source: "Literatura de horticultura e floricultura brasileira",
        note: "Diferenças entre angustifolia e dentata, drenagem e atração de polinizadores.",
      },
    ],
  },
  {
    id: "28",
    slug: "aroeira-beneficios-naturais-e-cuidados-essenciais-para-seu-uso",
    title: "Aroeira (Schinus terebinthifolia): usos reconhecidos, cuidados e força para abelhas",
    subtitle: "Conheça a árvore nativa brasileira da lista RENISUS, suas frutinhas conhecidas como pimenta-rosa e por que ela exige uso responsável",
    excerpt:
      "Nativa da Mata Atlântica e restingas, a aroeira-vermelha une importância medicinal oficial, tempero aromático e farta florada para abelhas nativas.",
    category: "Plantas e Flores",
    coverImage: mediaAssets.aroeiraRedBerries,
    coverAlt: "Ramo fresco de aroeira-vermelha com folhas delicadas e cachos de bagas rosa-avermelhadas sobre linho natural ao lado de pilão de pedra",
    isoDate: "2026-04-14",
    reviewedDate: "2026-04-14",
    author: defaultAuthor,
    tags: ["Aroeira", "Schinus terebinthifolia", "RENISUS", "Pimenta-rosa", "Pasto meliponícola"],
    scientificNames: ["Schinus terebinthifolia", "Myracrodruon urundeuva"],
    healthNotice:
      "O uso interno ou tópico concentrado da aroeira é contraindicado na gravidez, amamentação e em pessoas com pele muito sensível ou alérgica (risco de dermatite de contato). Infecções íntimas ou cutâneas persistentes exigem avaliação médica.",
    openingParagraph:
      "Quem já caminhou perto do litoral brasileiro certamente reconheceu os cachinhos vibrantes de frutos vermelhos da aroeira-vermelha (Schinus terebinthifolia) — colhidos maduros na gastronomia sob o nome de pimenta-rosa. Mas além de bela na paisagem e disputada na cozinha, essa espécie nativa ocupa lugar oficial na lista RENISUS do Ministério da Saúde e figura entre as árvores mais generosas para abelhas sem ferrão e apicultura brasileira.",
    quote: {
      text: "Na floresta, no jardim ou na fitoterapia séria, a aroeira prova que plantas nativas brasileiras reúnem beleza, biodiversidade e ciência no mesmo galho.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "renisus-e-usos-tradicionais",
        heading: "Usos respaldados oficialmente e cuidados essenciais",
        paragraphs: [
          "Rica em taninos, resinas e óleos essenciais, a casca da aroeira-da-praia apresenta ação adstringente, cicatrizante e antimicrobiana validada em estudos farmacológicos brasileiros. Seu uso mais formalizado — inclusive em fitoterápicos padronizados registrados na Anvisa — é em formulações ginecológicas tópicas prescritas para cuidado de inflamações leves.",
          "Na medicina popular, o decocto da casca é empregado tradicionalmente de forma externa em banhos de assento ou compressas brandas sobre pele íntegra irritada. Ainda assim, vale máxima prudência: banhos muito concentrados ou uso em feridas abertas podem causar ardência e reações alérgicas. Gestantes e lactantes não devem utilizar chás ou preparados concentrados de aroeira.",
        ],
        factTable: [
          { label: "Nome científico", value: "Schinus terebinthifolia (aroeira-da-praia / pimenta-rosa)" },
          { label: "Status oficial", value: "Incluída na RENISUS / Ministério da Saúde" },
          { label: "Aroeira-do-sertão", value: "Myracrodruon urundeuva (espécie distinta do Cerrado/Caatinga)" },
          { label: "Valor melífero", value: "Alto · Pólen e néctar para abelhas nativas" },
        ],
      },
      {
        id: "aroeira-e-abelhas",
        heading: "A força da aroeira no paisagismo para polinizadores",
        paragraphs: [
          "Poucas árvores de porte médio entregam tanto retorno ecológico quanto a aroeira-vermelha. Adaptável a solos pobres, ventos costeiros e áreas urbanas amplas, suas flores pequenas e claras surgem em cachos que atraem centenas de abelhas nativas sem ferrão (como jataí, mirim e mandaçaia) e outros polinizadores. No Cerrado e Norte de Minas, outra espécie parente — a aroeira-do-sertão (Myracrodruon urundeuva) — origina o célebre mel monofloral escuro de aroeira.",
        ],
        bullets: [
          "Evite confundir a aroeira-da-praia (muito mais mansa) com espécies altamente alergênicas da mesma família (como a aroeira-brava).",
          "Jamais arranque grandes placas de casca ao redor do tronco — anelar a árvore mata o exemplar adulto.",
          "Na cozinha, os grãos secos de pimenta-rosa dão toque adocicado e floral a peixes, queijos e molhos de mel.",
        ],
      },
      {
        id: "cultivo-aroeira-quintal",
        heading: "Como plantar e podar aroeira em terrenos e calçadas",
        paragraphs: [
          "Por ter raízes firmes e copa arredondada de 5 a 10 metros, a aroeira cresce muito bem em fundos de quintais amplos, sítios e projetos de restauração ecológica. Em áreas urbanas compactas, prefira mantê-la conduzida por podas leves de formação ou longe de fiações elétricas e encanamentos superficiais. Ao oferecer abrigo para pássaros que dispersam suas sementes, ela literalmente multiplica a vida do bairro inteiro.",
        ],
      },
      {
        id: "pimenta-rosa-colheita-e-cuidados",
        heading: "Pimenta-rosa na cozinha, conservação e atenção a alergias",
        paragraphs: [
          "Colhidos quando atingem cor rosa-avermelhada brilhante, os frutos da aroeira-vermelha — comercializados internacionalmente como pimenta-rosa — revelam sabor adocicado, resinoso e levemente picante que não lembra em nada a ardência da pimenta-preta. Secos naturalmente à sombra em peneira bem arejada por cerca de uma semana, podem ser conservados em pote de vidro escuro e esmagados na hora sobre molhos cítricos, saladas de folhas verdes, peixes assados, queijos frescos e até doces artesanais com chocolate amargo ou mel de jataí.",
          "Vale, porém, um cuidado pouco comentado: a aroeira pertence à família Anacardiaceae — a mesma da manga e do caju. Pessoas com alergia conhecida a castanha-de-caju, pistache ou resinas de manga devem experimentar pequenas quantidades com atenção redobrada, tanto na culinária quanto em banhos ou compressas tópicas.",
          "Para projetos de paisagismo ecológico, sítios ou quintais amplos em áreas de Mata Atlântica, Cerrado ou restinga, plantar uma muda de aroeira é um dos investimentos mais simples e generosos que existem. De crescimento rápido e baixíssima exigência de adubação, ela recupera rapidamente áreas degradadas, fornece sombra leve, abriga ninhos de sabiás e sanhaços e assegura farta oferta de alimento para polinizadores nativos em períodos em que outras espécies do jardim estão em descanso. Vale apenas acompanhar o espaçamento inicial de ao menos quatro metros de muros e tubulações, permitindo que a copa respire livremente e ofereça flores e frutos ano após ano com baixa intervenção.",
          "Sempre que comprar casca seca para uso externo tradicional, priorize fornecedores idôneos que identifiquem claramente o nome botânico Schinus terebinthifolia e a data de validade. A procedência correta evita confusão com outras árvores de mesmo nome popular, garante conservação adequada contra fungos e sustenta um manejo mais seguro para toda a família.",
        ],
      },
    ],
    references: [
      {
        title: "RENISUS — Schinus terebinthifolius (Aroeira-da-praia)",
        source: "Ministério da Saúde / Embrapa / UFSC",
        note: "Reconhecimento oficial, uso tópico padronizado e contraindicações.",
      },
      {
        title: "Importância melífera das aroeiras brasileiras",
        source: "Embrapa / Programa Arboretum",
        note: "Oferta de pólen e néctar para meliponíneos e distinção da aroeira-do-sertão.",
      },
    ],
  },
  {
    id: "29",
    slug: "jabuticaba-pitanga-e-acerola-frutiferas-brasileiras-no-quintal",
    title: "Jabuticaba, pitanga e acerola: três frutíferas brasileiras fáceis para quintal e vaso",
    subtitle: "Como colher frutas frescas o ano todo, atrair abelhas sem ferrão e preparar chá aromático com folhas de pitanga",
    excerpt:
      "Com raízes mansas e floradas adoradas por polinizadores, jabuticabeira, pitangueira e aceroleira transformam qualquer varanda ensolarada em pomar vivo.",
    category: "Frutas e Horta",
    coverImage: mediaAssets.brazilianBackyardFruits,
    coverAlt: "Cesta rasa de palha cheia de jabuticabas pretas brilhantes, pitangas vermelhas frisadas e acerolas maduras sobre banco rústico no jardim",
    isoDate: "2026-04-08",
    reviewedDate: "2026-04-08",
    author: defaultAuthor,
    tags: ["Jabuticaba", "Pitanga", "Acerola", "Frutíferas em vaso", "Pasto meliponícola"],
    scientificNames: ["Plinia cauliflora", "Eugenia uniflora", "Malpighia emarginata"],
    openingParagraph:
      "Quem sonha em colher fruta madura direto do pé não precisa de um sítio no interior. Três estrelas da jardinagem produtiva brasileira — jabuticabeira (Plinia cauliflora), pitangueira (Eugenia uniflora) e aceroleira (Malpighia emarginata) — possuem porte amigável, aceitam vasos grandes de 50 a 100 litros e oferecem florações brancas e rosadas que viram banquete imediato para abelhas nativas sem ferrão.",
    quote: {
      text: "A jabuticaba no tronco, a pitanga no galho e a acerola na ponta formam o trio clássico dos quintais brasileiros que alimentam gente, pássaros e abelhas.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "escolha-e-vaso-ideal",
        heading: "Comparativo prático: qual frutífera escolher para o seu espaço",
        paragraphs: [
          "Para varandas ensolaradas ou quintais revestidos, o segredo está em comprar mudas enxertadas ou já produzindo (especialmente a jabuticabeira híbrida, que frutifica várias vezes por ano e não exige esperar uma década). Escolha vasos largos e profundos com furos amplos de drenagem, argila expandida no fundo e substrato fértil enriquecido com húmus de minhoca e composto orgânico bem curtido.",
        ],
        factTable: [
          { label: "Jabuticaba híbrida", value: "Plinia cauliflora · Ama água · Frutifica várias vezes/ano" },
          { label: "Pitanga", value: "Eugenia uniflora · Muito rústica · Folhas aromáticas p/ chá" },
          { label: "Acerola", value: "Malpighia emarginata · Sol pleno · Alta vitamina C" },
          { label: "Vaso mínimo", value: "50 a 100 L com excelente drenagem" },
        ],
      },
      {
        id: "rega-poda-e-abelhas",
        heading: "Rega, adubação orgânica e a festa silenciosa das abelhas",
        paragraphs: [
          "A jabuticabeira é apaixonada por umidade regular — deixar o substrato estorricar durante a floração faz as flores caírem antes de virar fruto. Já a pitanga e a acerola toleram intervalos um pouco maiores entre regas, mas exigem sol pleno firme (mínimo de 5 a 6 horas diárias) para frutificar com doçura.",
          "Na época das flores, evite pulverizar qualquer inseticida ou óleo forte pela manhã: é justamente quando operárias de jataí, mirim e mandaçaia visitam os estames garantindo frutos maiores e mais doces. Em especial, a acerola depende intensamente da polinização realizada por abelhas nativas coletoras de óleo.",
        ],
      },
      {
        id: "cha-de-pitanga-e-aproveitamento",
        heading: "Do pomar para a xícara: chá de folhas de pitanga e sucos naturais",
        paragraphs: [
          "Além da fruta vibrante colhida madura, as folhas frescas e limpas da pitangueira rendem uma infusão aromática muito tradicional no Brasil: use 4 a 5 folhas verdes lavadas para 250 mL de água recém-fervida, abafando por 6 minutos. Já a casca escura da jabuticaba — muitas vezes descartada — concentra antocianinas valiosas e pode ser fervida rapidamente em caldas leves ou batida com polpa de fruta para sucos naturais intensos.",
        ],
        bullets: [
          "Renove a camada superficial do vaso a cada 4 meses com húmus de minhoca, composto maduro e cinza de madeira limpa.",
          "Cubra a superfície da terra com folhas secas (mulching) para segurar umidade e proteger as raízes superficiais.",
          "Faça podas suaves de limpeza retirando apenas ramos secos ou que cruzem para o interior da copa.",
        ],
      },
      {
        id: "calendario-cuidados-e-sinais-das-plantas",
        heading: "Calendário simples de cuidados e como evitar erros comuns em vaso",
        paragraphs: [
          "Manter frutíferas saudáveis em vasos grandes não depende de produtos caros nem de receitas mirabolantes da internet, mas de constância em três pontos básicos: sol, drenagem e matéria orgânica. Nos meses de primavera e verão, quando o crescimento acelera e o calor evapora a água rapidamente, faça o teste simples do dedo na terra: se os primeiros três centímetros estiverem secos, regue abundantemente até escorrer levemente pelos furos inferiores. No inverno mais fresco, espace naturalmente as regas para não sufocar as raízes.",
          "Se as folhas da jabuticabeira ou da aceroleira começarem a ficar amareladas com nervuras verdes, o problema costuma ser compactação do substrato antigo, falta de drenagem ou carência leve de micronutrientes. A cada início de estação quente, revolva suavemente apenas a superfície do solo sem machucar as raízes finas e reponha uma camada generosa de húmus de minhoca bem escuro junto a uma colher de farinha de osso ou torta de mamona — sempre respeitando a distância segura de animais domésticos.",
          "Por fim, lembre-se de que frutas de quintal cultivadas sem agrotóxicos podem atrair visitas inesperadas de passarinhos, formigas e abelhas nativas. Em vez de combater todo inseto, celebre o equilíbrio: colher algumas jabuticabas rachadas ao sol enquanto divide outra parte com bem-te-vis e jataís é justamente a beleza viva de transformar um pedaço de casa em ecossistema produtivo. Mesmo em varandas de apartamento bem ensolaradas, uma única pitangueira ou aceroleira bem conduzida já aproxima a família dos ciclos naturais das estações e inspira as crianças a valorizar alimentos colhidos no próprio pé.",
        ],
      },
    ],
    references: [
      {
        title: "Cultivo de frutíferas nativas e acerola em quintais e vasos",
        source: "Embrapa Mandioca e Fruticultura / Embrapa Agroindústria Tropical",
        note: "Polinização por abelhas nativas, exigência de sol e adubação orgânica.",
      },
      {
        title: "Arquivo Naturalizou — Consolidação de jabuticaba, pitanga e acerola",
        source: "naturalizou.com.br",
        note: "Guia unificado reunindo 6 artigos sobre frutíferas brasileiras e chá de pitanga.",
      },
    ],
  },
  {
    id: "30",
    slug: "beneficios-e-cuidados-para-cultivar-babosa-em-casa",
    title: "Babosa (Aloe vera) pura: como retirar a aloína, cultivar em casa e usar com segurança",
    subtitle: "Guia completo de colheita segura do gel translúcido, verdades sobre olheiras e cabelos e o alerta essencial sobre o chá de babosa",
    excerpt:
      "Uma das plantas mais queridas dos quintais brasileiros funciona maravilhas na pele e no cabelo quando preparada direito — mas o líquido amarelado exige descarte rigoroso.",
    category: "Receitas Naturais",
    coverImage: mediaAssets.aloeVeraPureGel,
    coverAlt: "Folha gorda de babosa recém-cortada revelando gel cristalino ao lado de tigela branca com gel puro, colher de inox e vaso de barro",
    isoDate: "2026-04-02",
    reviewedDate: "2026-04-02",
    author: defaultAuthor,
    tags: ["Babosa", "Aloe vera", "Aloína", "Autocuidado", "Cultivo em vaso"],
    scientificNames: ["Aloe vera", "Aloe barbadensis"],
    healthNotice:
      "A ANVISA proíbe a comercialização de alimentos com babosa no Brasil e alerta contra a ingestão caseira sem purificação industrial devido à aloína (látex amarelado com risco laxativo severo e hepatotóxico). Use a folha caseira exclusivamente de forma externa (tópica) e faça teste de sensibilidade no antebraço antes.",
    openingParagraph:
      "Nenhuma planta doméstica simboliza tão bem o autocuidado simples quanto a babosa (Aloe vera). Suas folhas carnudas armazenam um gel translúcido fresco e calmante que atravessa gerações em máscaras faciais, compressas leves pós-sol e hidratação capilar. Ainda assim, preparar a folha em casa com segurança exige respeitar uma regra inegociável: eliminar totalmente a aloína — aquele líquido amarelo-esverdeado amargo que escorre logo abaixo da casca.",
    quote: {
      text: "A folha de babosa é generosa na pele, mas implacável na pressa: reserve ao menos 20 minutos para escorrer a aloína antes de extrair o gel cristalino.",
      author: "Redação Naturalizou",
    },
    sections: [
      {
        id: "como-retirar-aloina",
        heading: "Passo a passo para retirar a aloína e extrair o gel puro",
        paragraphs: [
          "Escolha sempre uma folha externa madura e firme, cortando bem próximo à base com faca limpa. Em seguida, apoie a folha cortada na vertical dentro de um copo ou sobre uma peneira alta por cerca de 20 a 30 minutos: você verá um líquido amarelado forte escorrer — essa é a aloína, substância altamente irritante tanto para a pele sensível quanto para o sistema digestivo.",
          "Depois de escorrer completamente, lave muito bem a folha em água corrente, retire os espinhos laterais com faca afiada e abra a casca verde para raspar suavemente apenas o gel completamente transparente. Lave novamente o gel em água filtrada antes de aplicar.",
        ],
        factTable: [
          { label: "Espécie correta", value: "Aloe vera (sin. Aloe barbadensis)" },
          { label: "Tempo para escorrer aloína", value: "20 a 30 min na vertical + lavagem abundante" },
          { label: "Uso doméstico seguro", value: "Exclusivamente externo / tópico" },
          { label: "Conservação do gel puro", value: "Pote de vidro limpo na geladeira · Até 3 dias" },
        ],
      },
      {
        id: "uso-pele-cabelo-e-alerta-cha",
        heading: "Pele, área dos olhos, cabelos e a verdade sobre o chá de babosa",
        paragraphs: [
          "Sobre a pele limpa e íntegra, uma fina camada de gel puro oferece sensação imediata de frescor após sol leve ou depilação suave — e, quando combinada ao óleo de rosa-mosqueta ou mel cru (como detalhado no nosso guia de hidratante de babosa, mel e alfazema), entrega maciez natural sem fragrância sintética. Na região sensível abaixo dos olhos, aplique sempre uma quantidade mínima fria e nunca deixe escorrer para dentro dos olhos.",
          "Quanto ao antigo 'chá de babosa' frequentemente citado na internet: a ANVISA alerta contra o consumo oral de sucos ou chás caseiros da folha inteira, pois resíduos de aloína provocam cólicas intensas, diarreia desidratante, alterações renais e sobrecarga no fígado. Prefira deixar a babosa brilhar onde ela é segura e soberana: no cuidado externo e na beleza arquitetônica do jardim.",
        ],
      },
      {
        id: "cultivo-sem-erro",
        heading: "Como cultivar babosa em vaso cheio de mudinhas",
        paragraphs: [
          "Como boa suculenta, a Aloe vera adora sol direto (ou janela muito luminosa), vaso de barro com drenagem generosa e solo arenoso. Regue apenas quando a terra estiver seca vários centímetros abaixo da superfície: folhas moles e escurecidas na base são quase sempre sinal de excesso de água. A cada primavera, a planta-mãe produz dezenas de filhotes laterais fáceis de separar para presentear amigos.",
        ],
        bullets: [
          "Faça sempre teste de alergia passando um pouco de gel no antebraço e aguardando 24 horas antes de usar no rosto.",
          "Evite aplicar babosa caseira sobre cortes profundos, queimaduras graves ou feridas infeccionadas — procure atendimento médico.",
          "Para hidratar fios ressecados, misture 2 colheres de gel batido e coado à sua máscara capilar habitual no banho.",
        ],
      },
      {
        id: "multiplicacao-e-cuidados-no-ano",
        heading: "Como separar mudas filhotes, conservar no frio e evitar erros comuns",
        paragraphs: [
          "Um dos maiores presentes de manter um vaso saudável de babosa em casa é a facilidade com que ela se multiplica. Quando os brotos laterais atingirem cerca de 10 a 15 centímetros de altura e já exibirem raízes próprias discretas, retire o torrão suavemente do vaso principal em um dia ameno, separe cada filhote com cuidado (ou com faca limpa e esterilizada) e deixe a base cicatrizar à sombra seca por dois dias antes de replantar em substrato arenoso.",
          "Essa pequena espera antes do replantio e da primeira rega evita o apodrecimento fúngico — principal causa de morte da babosa em apartamentos úmidos. Nos primeiros meses após a muda ganhar vaso novo, basta luminosidade indireta brilhante até as folhas firmarem bem; depois ela pode voltar aos poucos ao sol direto da manhã.",
          "No autocuidado externo, lembre-se sempre de que o gel puro recém-extraído não contém conservantes sintéticos. Em vez de preparar grandes potes para guardar por semanas, colha apenas o pedaço que vai utilizar naquele momento — o restante da folha cortada pode ficar embrulhado em papel-toalha limpo dentro de recipiente fechado na geladeira por cerca de três dias. Antes de reutilizar a parte cortada, apare uma fatia fina da ponta oxidada para reencontrar o gel transparente e fresco.",
        ],
      },
    ],
    references: [
      {
        title: "Alerta sobre consumo oral de Aloe vera (babosa) e segurança sanitária",
        source: "ANVISA — Informe Técnico sobre Alimentos com Aloe vera",
        note: "Proibição de uso oral não padronizado e orientação para uso tópico externo.",
      },
      {
        title: "Arquivo Naturalizou — Consolidação das pautas de babosa (Aloe vera)",
        source: "naturalizou.com.br",
        note: "Guia pilar substituindo 6 variações duplicadas sobre pele, olheiras, rosa-mosqueta e chá de babosa.",
      },
    ],
  },
];
