import { mediaAssets } from "../assets/media";
import type { ArticleCategory } from "../lib/editorial";
import { meliponiculturaArticles } from "./articlesMeliponicultura";
import { chasReceitasArticles } from "./articlesChasReceitas";
import { paisagismoHortaArticles } from "./articlesPaisagismoHorta";
import { expansaoMeliPaisagismoArticles } from "./articlesExpansaoMeliPaisagismo";
import { expansaoChasPlantasArticles } from "./articlesExpansaoChasPlantas";
import { expansaoLote2ChasArticles } from "./articlesExpansaoLote2Chas";
import { expansaoLote2PlantasArticles } from "./articlesExpansaoLote2Plantas";

export type {
  Author,
  RecipeIngredient,
  RecipeSpec,
  FactRow,
  ArticleSection,
  EditorialReference,
  Article,
} from "./articleTypes";
export { defaultAuthor } from "./articleTypes";

export const articleCategories: Array<ArticleCategory | "Todos"> = [
  "Todos",
  "Meliponicultura",
  "Chás",
  "Receitas Naturais",
  "Paisagismo",
  "Plantas e Flores",
  "Frutas e Horta",
];

export const articles = [
  ...meliponiculturaArticles,
  ...chasReceitasArticles,
  ...paisagismoHortaArticles,
  ...expansaoMeliPaisagismoArticles,
  ...expansaoChasPlantasArticles,
  ...expansaoLote2ChasArticles,
  ...expansaoLote2PlantasArticles,
];

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  location: string;
  aspect: "wide" | "standard" | "portrait";
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: mediaAssets.heroMeliponario,
    alt: "Meliponário urbano cercado de lavanda e cosmos ao amanhecer",
    caption: "Três caixas INPA ao sol da manhã entre canteiros de lavanda e cosmos.",
    location: "Meliponicultura",
    aspect: "wide",
  },
  {
    src: mediaAssets.jataiMacro,
    alt: "Abelha jataí dourada voando sobre flores de manjericão-roxo",
    caption: "Operária de Tetragonisca angustula em coleta de pólen no manjericão-roxo.",
    location: "Plantas e Flores",
    aspect: "standard",
  },
  {
    src: mediaAssets.urucuCapixabaForest,
    alt: "Mata Atlântica de altitude no Espírito Santo com caixa rústica para uruçu-capixaba",
    caption: "Habitat serrano de Melipona capixaba entre bromélias e neblina matinal.",
    location: "Espírito Santo",
    aspect: "wide",
  },
  {
    src: mediaAssets.inpaBeehiveCraft,
    alt: "Caixa racional modular de madeira modelo INPA sobre cavalete firme",
    caption: "Estrutura modular INPA em madeira maciça com proteção física contra formigas.",
    location: "Manejo Racional",
    aspect: "standard",
  },
  {
    src: mediaAssets.teaRitual,
    alt: "Bule de vidro com infusão dourada de capim-limão e camomila",
    caption: "Infusão aromática com folhas frescas, camomila e mel cru de jataí.",
    location: "Chás e Infusões",
    aspect: "standard",
  },
  {
    src: mediaAssets.teaLeavesComparison,
    alt: "Tigelas de cerâmica com chá branco, chá verde e chá preto com bergamota",
    caption: "Três expressões da Camellia sinensis conforme o grau de oxidação.",
    location: "Curadoria de Chás",
    aspect: "standard",
  },
  {
    src: mediaAssets.botanicalRemedies,
    alt: "Pomada artesanal de calêndula, cera de abelha e frascos âmbar",
    caption: "Macerações de alecrim, calêndula e cera pura após envasamento.",
    location: "Receitas Naturais",
    aspect: "standard",
  },
  {
    src: mediaAssets.aloeHoneySkincare,
    alt: "Folha de babosa fresca, pote de mel cru e ramos de alfazema",
    caption: "Ingredientes frescos para cuidado suave da pele sem aditivos sintéticos.",
    location: "Autocuidado",
    aspect: "standard",
  },
  {
    src: mediaAssets.livingLandscape,
    alt: "Caminho curvo de pedras entre sálvias, cosmos e frutíferas",
    caption: "Corredor de polinizadores em quatro camadas de altura no fim da tarde.",
    location: "Paisagismo",
    aspect: "wide",
  },
  {
    src: mediaAssets.compostBokashiGarden,
    alt: "Húmus de minhoca escuro e úmido em cocho de madeira ao lado de mudas",
    caption: "Solo vivo enriquecido com húmus de minhoca e cobertura seca.",
    location: "Solo & Adubação",
    aspect: "standard",
  },
  {
    src: mediaAssets.edibleGardenSunlit,
    alt: "Canteiros elevados com acelga arco-íris, tomate-cereja, manjericão e calêndulas",
    caption: "Jardim comestível de sol pleno integrando hortaliças e flores para abelhas.",
    location: "Frutas e Horta",
    aspect: "wide",
  },
  {
    src: mediaAssets.authorPortrait,
    alt: "Poda cuidadosa de alecrim dentro de estufa iluminada",
    caption: "Poda de renovação de alecrim e preparo de mudas em vasos de barro.",
    location: "Estufa & Cultivo",
    aspect: "portrait",
  },
  {
    src: mediaAssets.mandacaiaEntrance,
    alt: "Abelha mandaçaia pousada no tubo estriado de barro na entrada da caixa de madeira",
    caption: "Entrada raiada de barro típica da Melipona quadrifasciata (mandaçaia).",
    location: "Meliponicultura",
    aspect: "standard",
  },
  {
    src: mediaAssets.baitHiveForest,
    alt: "Ninho-isca artesanal preso ao tronco de árvore nativa em mata sombreada",
    caption: "Instalação ética de ninho-isca em sombra ventilada durante a enxameação.",
    location: "Manejo Ético",
    aspect: "standard",
  },
  {
    src: mediaAssets.nativeHoneyPots,
    alt: "Potes de mel de cerume escuro dentro de caixa racional de abelhas sem ferrão",
    caption: "Potes globulares de mel e pólen fermentado (samburá) típicos de ANSF.",
    location: "Meliponário",
    aspect: "standard",
  },
  {
    src: mediaAssets.pollinatorHotel,
    alt: "Hotel rústico para insetos polinizadores com bambus ocos e blocos de madeira furados",
    caption: "Abrigo complementar para abelhas solitárias em jardins urbanos sem venenos.",
    location: "Paisagismo",
    aspect: "standard",
  },
  {
    src: mediaAssets.hibiscusTeaRuby,
    alt: "Bule de vidro e xícara com chá vermelho-rubi de hibisco e cálices secos",
    caption: "Infusão rubi de Hibiscus sabdariffa preparada sem fervura prolongada.",
    location: "Chás e Infusões",
    aspect: "standard",
  },
  {
    src: mediaAssets.freshMintTea,
    alt: "Folhas frescas de hortelã em cerâmica ao lado de infusão clara e vaso de barro",
    caption: "Hortelã cultivada em vaso próprio pronta para infusão digestiva fresca.",
    location: "Chás e Horta",
    aspect: "standard",
  },
  {
    src: mediaAssets.ervaBaleeiraBranch,
    alt: "Ramos frescos de erva-baleeira com folhas verdes serrilhadas e flores brancas",
    caption: "Varronia curassavica, espécie nativa da Mata Atlântica incluída na RENISUS.",
    location: "Plantas e Flores",
    aspect: "standard",
  },
  {
    src: mediaAssets.rosemaryInfusion,
    alt: "Ramos frescos de alecrim amarrados com barbante ao lado de infusão âmbar",
    caption: "Alecrim (Salvia rosmarinus) colhido pela manhã para secagem à sombra.",
    location: "Plantas e Flores",
    aspect: "standard",
  },
  {
    src: mediaAssets.oraProNobisCuttings,
    alt: "Mudas de ora-pro-nóbis propagadas em vasos de barro sobre bancada rústica",
    caption: "Estacas caulinares de Pereskia aculeata prontas para enraizamento leve.",
    location: "Frutas e Horta",
    aspect: "standard",
  },
  {
    src: mediaAssets.boldoLeavesTea,
    alt: "Folhas frescas de boldo-brasileiro ao lado de folhas secas de boldo-do-chile e xícara",
    caption: "Distinção visual entre boldo-brasileiro fresco e boldo-do-chile seco.",
    location: "Chás e Infusões",
    aspect: "standard",
  },
  {
    src: mediaAssets.gingerTurmericTea,
    alt: "Bule de vidro servindo infusão dourada de gengibre e cúrcuma com limão e pimenta-preta",
    caption: "Decocção leve de rizomas frescos de gengibre e açafrão-da-terra.",
    location: "Chás e Infusões",
    aspect: "standard",
  },
  {
    src: mediaAssets.espinheiraCarquejaTea,
    alt: "Ramos frescos de espinheira-santa e hastes secas aladas de carqueja junto ao bule",
    caption: "Espinheira-santa (Monteverdia ilicifolia) e carqueja verdadeira do Sul e Sudeste.",
    location: "Plantas Nativas",
    aspect: "standard",
  },
  {
    src: mediaAssets.cinnamonCloveTea,
    alt: "Caneca de vidro com chá de canela e cravo, cascas finas do Ceilão e fatia de maçã",
    caption: "Cascas finas e macias de canela-do-ceilão (Cinnamomum verum).",
    location: "Chás e Especiarias",
    aspect: "standard",
  },
  {
    src: mediaAssets.dandelionHorsetailTea,
    alt: "Folhas e flor amarela de dente-de-leão ao lado de hastes finas de cavalinha",
    caption: "Dente-de-leão (PANC comestível) e hastes de cavalinha em infusão clara.",
    location: "Chás e Infusões",
    aspect: "standard",
  },
  {
    src: mediaAssets.lavenderGardenTea,
    alt: "Maço de lavanda fresca ao lado de bule e xícara de cerâmica no jardim",
    caption: "Flores de Lavandula angustifolia colhidas para infusão noturna suave.",
    location: "Plantas e Flores",
    aspect: "standard",
  },
  {
    src: mediaAssets.aroeiraRedBerries,
    alt: "Ramo de aroeira-vermelha com cachos de pimenta-rosa sobre linho natural",
    caption: "Schinus terebinthifolia: planta da RENISUS e pasto nobre para abelhas.",
    location: "Plantas Nativas",
    aspect: "standard",
  },
  {
    src: mediaAssets.brazilianBackyardFruits,
    alt: "Cesta de palha com jabuticabas, pitangas e acerolas frescas no jardim",
    caption: "Colheita doméstica de frutíferas brasileiras polinizadas por abelhas nativas.",
    location: "Frutas e Horta",
    aspect: "wide",
  },
  {
    src: mediaAssets.aloeVeraPureGel,
    alt: "Folha gorda de babosa aberta revelando gel transparente puro em tigela branca",
    caption: "Gel translúcido de Aloe vera após descarte completo da aloína amarela.",
    location: "Autocuidado",
    aspect: "standard",
  },
];
