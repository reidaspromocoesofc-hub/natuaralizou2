import { mediaAssets } from "../assets/media";
import type { ArticleCategory } from "../lib/editorial";

export interface Author {
  name: string;
  role: string;
  avatar: string;
  bio: string;
  facebook: string;
  email: string;
}

export interface RecipeIngredient {
  item: string;
  amount?: number;
  unit?: string;
}

export interface RecipeSpec {
  baseServings: number;
  servingLabel: string;
  method: "Infusão" | "Decocção" | "Maceração" | "Emulsão a quente" | "Mistura a frio";
  temperature: string;
  duration: string;
  yieldLabel: string;
  ingredients: RecipeIngredient[];
  steps: string[];
  caution?: string;
}

export interface FactRow {
  label: string;
  value: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  factTable?: FactRow[];
  image?: {
    src: string;
    alt: string;
    caption: string;
    figureNumber: string;
  };
}

export interface EditorialReference {
  title: string;
  source: string;
  note: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: ArticleCategory;
  coverImage: string;
  coverAlt: string;
  isoDate: string;
  reviewedDate: string;
  author: Author;
  tags: string[];
  scientificNames: string[];
  mostReadRank?: number;
  healthNotice?: string;
  openingParagraph: string;
  quote: {
    text: string;
    author: string;
    source?: string;
  };
  recipe?: RecipeSpec;
  sections: ArticleSection[];
  references: EditorialReference[];
}

export const defaultAuthor: Author = {
  name: "Vinicius",
  role: "Editor · Naturalizou Saúde e Bem-Estar",
  avatar: mediaAssets.authorPortrait,
  bio: "Editor do Naturalizou, portal dedicado à saúde natural baseada em referências confiáveis, chás, receitas botânicas, paisagismo sustentável e conservação das abelhas nativas sem ferrão.",
  facebook: "https://www.facebook.com/Naturalizouofc",
  email: "contato@naturalizou.com.br",
};
