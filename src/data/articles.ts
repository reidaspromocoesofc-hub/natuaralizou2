import { mediaAssets } from "../assets/media";
import type { ArticleCategory } from "../lib/editorial";
import { meliponiculturaArticles } from "./articlesMeliponicultura";
import { chasReceitasArticles } from "./articlesChasReceitas";
import { paisagismoHortaArticles } from "./articlesPaisagismoHorta";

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
  "Frutas e Horta",
];

export const articles = [
  ...meliponiculturaArticles,
  ...chasReceitasArticles,
  ...paisagismoHortaArticles,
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
];
