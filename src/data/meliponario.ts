import type { FloralResource, PasturePlantFilterable } from "../lib/editorial";

export interface StinglessBeeSpecies {
  id: string;
  popularName: string;
  scientificName: string;
  temperament: string;
  sizeMm: string;
  flightRadius: string;
  boxModel: string;
  honeyProfile: string;
  regions: string;
  summary: string;
}

export interface PasturePlant extends PasturePlantFilterable {
  floweringMonths: string;
  notes: string;
  isNative: boolean;
}

export const beeSpecies: StinglessBeeSpecies[] = [
  {
    id: "jatai",
    popularName: "Jataí",
    scientificName: "Tetragonisca angustula",
    temperament: "Muito dócil",
    sizeMm: "4–5 mm",
    flightRadius: "600 m",
    boxModel: "INPA 12 × 12 cm",
    honeyProfile: "Âmbar claro, leve acidez cítrica, bem fluido",
    regions: "Praticamente todo o Brasil",
    summary:
      "A mais popular entre iniciantes em casas e apartamentos. Constrói um pequeno tubo de cera na entrada e poliniza flores delicadas de hortas e temperos.",
  },
  {
    id: "mandacaia",
    popularName: "Mandaçaia",
    scientificName: "Melipona quadrifasciata",
    temperament: "Dócil",
    sizeMm: "10–11 mm",
    flightRadius: "1.200 m",
    boxModel: "INPA 20 × 20 cm",
    honeyProfile: "Floral, encorpado, notas herbais e cítricas",
    regions: "Sul, Sudeste e áreas de Mata Atlântica",
    summary:
      "Reconhecida pelas faixas amarelas interrompidas no abdômen e pela entrada em formato de estrela feita com barro (geoprópolis). Excelente polinizadora de frutíferas.",
  },
  {
    id: "urucu-capixaba",
    popularName: "Uruçu-capixaba",
    scientificName: "Melipona capixaba",
    temperament: "Mansa",
    sizeMm: "10–12 mm",
    flightRadius: "1.400 m",
    boxModel: "INPA 20 × 20 cm",
    honeyProfile: "Floral de altitude, acidez elegante e geoprópolis rica",
    regions: "Região serrana do Espírito Santo (Mata Atlântica)",
    summary:
      "Espécie emblemática das montanhas capixabas, símbolo da conservação da Mata Atlântica e destaque em pesquisas sobre geoprópolis e projetos educativos no estado.",
  },
  {
    id: "urucu",
    popularName: "Uruçu-nordestina",
    scientificName: "Melipona scutellaris",
    temperament: "Mansa",
    sizeMm: "10–12 mm",
    flightRadius: "1.500 m",
    boxModel: "INPA 20 × 20 cm",
    honeyProfile: "Aromático, levemente ácido, tradicional na culinária regional",
    regions: "Nordeste e faixa úmida litorânea",
    summary:
      "De porte robusto e coloração castanho-dourada, é valorizada tanto pela preservação da flora regional quanto pela boa produção artesanal de mel e pólen.",
  },
  {
    id: "mirim",
    popularName: "Mirim-droryana",
    scientificName: "Plebeia droryana",
    temperament: "Muito dócil",
    sizeMm: "3–4 mm",
    flightRadius: "400 m",
    boxModel: "INPA 10 × 10 cm",
    honeyProfile: "Delicado, em pequenos volumes",
    regions: "Sul e Sudeste",
    summary:
      "Discreta e encantadora para pequenos espaços. Na estação fria costuma recolher-se mais cedo e exige proteção extra contra vento gelado.",
  },
  {
    id: "irai",
    popularName: "Iraí",
    scientificName: "Nannotrigona testaceicornis",
    temperament: "Muito dócil",
    sizeMm: "4–5 mm",
    flightRadius: "550 m",
    boxModel: "INPA 12 × 12 cm",
    honeyProfile: "Doce suave, menos ácido que o da jataí",
    regions: "Diversos biomas brasileiros",
    summary:
      "Fácil de reconhecer pelo pequeno pito esbranquiçado e frágil. Convive em paz com jardins urbanos ricos em manjericão, alecrim e cosmos.",
  },
];

export const pasturePlants: PasturePlant[] = [
  {
    id: "manjericao",
    popularName: "Manjericão-roxo",
    scientificName: "Ocimum basilicum",
    resources: ["nectar", "polen"],
    sunExposure: "Sol pleno",
    stratum: "Herbácea",
    floweringMonths: "Quase o ano todo",
    notes: "Vai bem em vasos de 30 cm. Deixe parte das hastes florir para alimentar jataí e iraí.",
    isNative: false,
  },
  {
    id: "amor-agarradinho",
    popularName: "Amor-agarradinho",
    scientificName: "Antigonon leptopus",
    resources: ["nectar"],
    sunExposure: "Sol pleno",
    stratum: "Trepadeira",
    floweringMonths: "Out – Abr",
    notes: "Uma das trepadeiras mais visitadas em meliponários residenciais durante o verão.",
    isNative: false,
  },
  {
    id: "aroeira-mansa",
    popularName: "Aroeira-mansa",
    scientificName: "Schinus terebinthifolia",
    resources: ["nectar", "resina"],
    sunExposure: "Sol pleno",
    stratum: "Árvore",
    floweringMonths: "Set – Jan",
    notes: "Essencial para resinas usadas na vedação das caixas e na defesa da colônia.",
    isNative: true,
  },
  {
    id: "erva-baleeira",
    popularName: "Erva-baleeira",
    scientificName: "Varronia curassavica",
    resources: ["nectar", "polen"],
    sunExposure: "Sol pleno / Meia-sombra",
    stratum: "Arbusto",
    floweringMonths: "Ano todo (picos na primavera)",
    notes: "Planta medicinal do RENISUS com dupla função no jardim: anti-inflamatória e forrageira.",
    isNative: true,
  },
  {
    id: "cosmos",
    popularName: "Cosmos",
    scientificName: "Cosmos bipinnatus",
    resources: ["nectar", "polen"],
    sunExposure: "Sol pleno",
    stratum: "Herbácea",
    floweringMonths: "Nov – Mai",
    notes: "Flores abertas e de fácil pouso; propaga-se sozinho pelas sementes maduras.",
    isNative: false,
  },
  {
    id: "ora-pro-nobis",
    popularName: "Ora-pro-nóbis",
    scientificName: "Pereskia aculeata",
    resources: ["nectar", "polen"],
    sunExposure: "Sol pleno",
    stratum: "Trepadeira",
    floweringMonths: "Jan – Abr",
    notes: "Quando floresce, forma nuvens de pequenas flores brancas extremamente atrativas para meliponíneos.",
    isNative: true,
  },
  {
    id: "alecrim",
    popularName: "Alecrim",
    scientificName: "Salvia rosmarinus",
    resources: ["nectar", "resina"],
    sunExposure: "Sol pleno",
    stratum: "Arbusto",
    floweringMonths: "Inverno e primavera",
    notes: "Preenche a janela fria quando muitas outras ervas diminuem a floração.",
    isNative: false,
  },
  {
    id: "assa-peixe",
    popularName: "Assa-peixe",
    scientificName: "Vernonanthura polysphaera",
    resources: ["nectar", "polen"],
    sunExposure: "Sol pleno",
    stratum: "Arbusto",
    floweringMonths: "Jun – Set",
    notes: "Planta nativa fundamental para o sustento das abelhas durante a estiagem de inverno.",
    isNative: true,
  },
  {
    id: "pitangueira",
    popularName: "Pitangueira",
    scientificName: "Eugenia uniflora",
    resources: ["polen", "nectar"],
    sunExposure: "Sol pleno / Meia-sombra",
    stratum: "Árvore",
    floweringMonths: "Ago – Nov",
    notes: "Boa opção para pequenos quintais ou vasos grandes; oferece pólen abundante e frutos comestíveis.",
    isNative: true,
  },
];

export const resourceLabels: Record<FloralResource | "todos", string> = {
  todos: "Todos os recursos",
  nectar: "Néctar",
  polen: "Pólen",
  resina: "Resina",
};
