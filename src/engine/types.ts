export type SubjectId =
  | 'apple'
  | 'banana'
  | 'orange'
  | 'strawberry'
  | 'pineapple'
  | 'watermelon'
  | 'cherry'
  | 'grape'
  | 'lemon'
  | 'coffee'
  | 'icecream'
  | 'pizza'
  | 'cake'
  | 'house'
  | 'castle'
  | 'tree'
  | 'flower'
  | 'sunflower'
  | 'mushroom'
  | 'mountain'
  | 'cat'
  | 'dog'
  | 'fish'
  | 'bird'
  | 'butterfly'
  | 'rocket'
  | 'planet'
  | 'car'
  | 'robot'
  | 'heart'
  | 'star'
  | 'diamond'
  | 'crown'
  | 'sword'
  | 'book'
  | 'guitar'
  | 'sun'
  | 'moon'
  | 'cloud'
  | 'flame'
  | 'eye'
  | 'abstract';

export type ColorId =
  | 'red'
  | 'green'
  | 'blue'
  | 'yellow'
  | 'gold'
  | 'purple'
  | 'pink'
  | 'orange'
  | 'black'
  | 'white'
  | 'cyan'
  | 'silver'
  | 'brown';

export type EnvironmentId =
  | 'studio'
  | 'table'
  | 'day'
  | 'sunset'
  | 'night'
  | 'space'
  | 'ocean'
  | 'forest'
  | 'snow'
  | 'rain';

export type RenderStyleId =
  | 'illustration'
  | 'minimal'
  | 'pixel'
  | 'watercolor'
  | 'geometric'
  | 'sketch';

export type AspectRatioId = '1:1' | '16:9' | '4:3' | '3:4';

export interface SubjectDefinition {
  id: SubjectId;
  label: string;
  category: 'Frutas & Comida' | 'Natureza & Paisagem' | 'Animais' | 'Objetos & Fantasia' | 'Espaço & Formas';
  keywords: string[];
  defaultColor: ColorId;
  samplePrompt: string;
}

export interface ColorPalette {
  id: ColorId;
  label: string;
  keywords: string[];
  base: string;
  light: string;
  dark: string;
  accent: string;
}

export interface EnvironmentDefinition {
  id: EnvironmentId;
  label: string;
  keywords: string[];
}

export interface StyleDefinition {
  id: RenderStyleId;
  label: string;
  description: string;
  keywords: string[];
}

export interface AspectRatioDefinition {
  id: AspectRatioId;
  label: string;
  width: number;
  height: number;
}

export interface ParsedPrompt {
  rawPrompt: string;
  normalized: string;
  subjects: SubjectId[];
  primaryColor: ColorId | null;
  secondaryColor: ColorId | null;
  environment: EnvironmentId;
  detectedStyle: RenderStyleId | null;
  quantity: number;
  sizeScale: 'small' | 'normal' | 'large';
  bright: boolean;
  isProceduralFallback: boolean;
  matchedTokens: string[];
}

export interface GenerationParams {
  prompt: string;
  style: RenderStyleId;
  aspectRatio: AspectRatioId;
  seed: number;
}

export interface SavedArtwork {
  id: string;
  prompt: string;
  style: RenderStyleId;
  aspectRatio: AspectRatioId;
  seed: number;
  dataUrl: string;
  createdAt: number;
  subjectsLabel: string;
}
