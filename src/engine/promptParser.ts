import type {
  AspectRatioDefinition,
  AspectRatioId,
  ColorId,
  ColorPalette,
  EnvironmentDefinition,
  EnvironmentId,
  ParsedPrompt,
  RenderStyleId,
  StyleDefinition,
  SubjectDefinition,
  SubjectId,
} from './types';

export const SUBJECT_CATALOG: SubjectDefinition[] = [
  {
    id: 'apple',
    label: 'Maçã',
    category: 'Frutas & Comida',
    keywords: ['maca', 'macas', 'apple', 'apples'],
    defaultColor: 'red',
    samplePrompt: 'crie uma maçã vermelha brilhante na mesa',
  },
  {
    id: 'banana',
    label: 'Banana',
    category: 'Frutas & Comida',
    keywords: ['banana', 'bananas'],
    defaultColor: 'yellow',
    samplePrompt: 'duas bananas amarelas na mesa',
  },
  {
    id: 'orange',
    label: 'Laranja',
    category: 'Frutas & Comida',
    keywords: ['laranja', 'laranjas', 'tangerina', 'mexerica', 'orange'],
    defaultColor: 'orange',
    samplePrompt: 'laranja fresca com folha verde',
  },
  {
    id: 'strawberry',
    label: 'Morango',
    category: 'Frutas & Comida',
    keywords: ['morango', 'morangos', 'strawberry'],
    defaultColor: 'red',
    samplePrompt: 'morango vermelho detalhado',
  },
  {
    id: 'pineapple',
    label: 'Abacaxi',
    category: 'Frutas & Comida',
    keywords: ['abacaxi', 'abacaxis', 'pineapple'],
    defaultColor: 'yellow',
    samplePrompt: 'abacaxi dourado na praia',
  },
  {
    id: 'watermelon',
    label: 'Melancia',
    category: 'Frutas & Comida',
    keywords: ['melancia', 'melancias', 'watermelon'],
    defaultColor: 'red',
    samplePrompt: 'fatia de melancia em dia ensolarado',
  },
  {
    id: 'cherry',
    label: 'Cereja',
    category: 'Frutas & Comida',
    keywords: ['cereja', 'cerejas', 'cherry', 'cherries'],
    defaultColor: 'red',
    samplePrompt: 'cerejas brilhantes com cabo verde',
  },
  {
    id: 'grape',
    label: 'Uva',
    category: 'Frutas & Comida',
    keywords: ['uva', 'uvas', 'cacho de uva', 'grape', 'grapes'],
    defaultColor: 'purple',
    samplePrompt: 'cacho de uvas roxas na mesa',
  },
  {
    id: 'lemon',
    label: 'Limão',
    category: 'Frutas & Comida',
    keywords: ['limao', 'limoes', 'lemon', 'lime'],
    defaultColor: 'green',
    samplePrompt: 'limão verde refrescante',
  },
  {
    id: 'coffee',
    label: 'Xícara de Café',
    category: 'Frutas & Comida',
    keywords: ['cafe', 'xicara', 'xicaras', 'coffee', 'espresso', 'capuccino', 'cha'],
    defaultColor: 'brown',
    samplePrompt: 'xícara de café quente na mesa',
  },
  {
    id: 'icecream',
    label: 'Sorvete',
    category: 'Frutas & Comida',
    keywords: ['sorvete', 'sorvetes', 'casquinha', 'ice cream', 'icecream', 'gelato'],
    defaultColor: 'pink',
    samplePrompt: 'sorvete de casquinha rosa no verão',
  },
  {
    id: 'pizza',
    label: 'Pizza',
    category: 'Frutas & Comida',
    keywords: ['pizza', 'pizzas', 'fatia de pizza'],
    defaultColor: 'orange',
    samplePrompt: 'fatia de pizza quente na mesa',
  },
  {
    id: 'cake',
    label: 'Bolo',
    category: 'Frutas & Comida',
    keywords: ['bolo', 'bolos', 'cupcake', 'torta', 'cake'],
    defaultColor: 'pink',
    samplePrompt: 'bolo decorado com morango',
  },
  {
    id: 'house',
    label: 'Casa',
    category: 'Natureza & Paisagem',
    keywords: ['casa', 'casas', 'casinha', 'cabana', 'chale', 'house', 'houses', 'cabin', 'home'],
    defaultColor: 'orange',
    samplePrompt: 'casa aconchegante na montanha ao pôr do sol',
  },
  {
    id: 'castle',
    label: 'Castelo',
    category: 'Objetos & Fantasia',
    keywords: ['castelo', 'castelos', 'torre', 'fortaleza', 'castle'],
    defaultColor: 'purple',
    samplePrompt: 'castelo medieval à noite com lua',
  },
  {
    id: 'tree',
    label: 'Árvore',
    category: 'Natureza & Paisagem',
    keywords: ['arvore', 'arvores', 'pinheiro', 'coqueiro', 'tree', 'trees'],
    defaultColor: 'green',
    samplePrompt: 'árvore frondosa na montanha de dia',
  },
  {
    id: 'sunflower',
    label: 'Girassol',
    category: 'Natureza & Paisagem',
    keywords: ['girassol', 'girassois', 'sunflower'],
    defaultColor: 'yellow',
    samplePrompt: 'girassol vibrante sob o sol',
  },
  {
    id: 'flower',
    label: 'Flor',
    category: 'Natureza & Paisagem',
    keywords: ['flor', 'flores', 'rosa', 'tulipa', 'margarida', 'flower', 'flowers'],
    defaultColor: 'pink',
    samplePrompt: 'flor delicada em estilo aquarela',
  },
  {
    id: 'mushroom',
    label: 'Cogumelo',
    category: 'Natureza & Paisagem',
    keywords: ['cogumelo', 'cogumelos', 'mushroom', 'mushrooms'],
    defaultColor: 'red',
    samplePrompt: 'cogumelo vermelho na floresta',
  },
  {
    id: 'mountain',
    label: 'Montanha',
    category: 'Natureza & Paisagem',
    keywords: ['montanha', 'montanhas', 'serra', 'morro', 'mountain', 'mountains'],
    defaultColor: 'blue',
    samplePrompt: 'montanha nevada ao pôr do sol',
  },
  {
    id: 'cat',
    label: 'Gato',
    category: 'Animais',
    keywords: ['gato', 'gatos', 'gata', 'gatinho', 'felino', 'cat', 'cats', 'kitten'],
    defaultColor: 'orange',
    samplePrompt: 'gato laranja fofo à noite com lua',
  },
  {
    id: 'dog',
    label: 'Cachorro',
    category: 'Animais',
    keywords: ['cachorro', 'cachorros', 'cao', 'caes', 'cachorrinho', 'dog', 'dogs', 'puppy'],
    defaultColor: 'brown',
    samplePrompt: 'cachorro amigável no parque',
  },
  {
    id: 'fish',
    label: 'Peixe',
    category: 'Animais',
    keywords: ['peixe', 'peixes', 'peixinho', 'carpa', 'tubarao', 'fish'],
    defaultColor: 'orange',
    samplePrompt: 'peixe colorido no fundo do mar',
  },
  {
    id: 'bird',
    label: 'Pássaro',
    category: 'Animais',
    keywords: ['passaro', 'passaros', 'passarinho', 'ave', 'aves', 'aguia', 'coruja', 'bird', 'birds'],
    defaultColor: 'blue',
    samplePrompt: 'pássaro azul voando sob nuvens',
  },
  {
    id: 'butterfly',
    label: 'Borboleta',
    category: 'Animais',
    keywords: ['borboleta', 'borboletas', 'butterfly'],
    defaultColor: 'purple',
    samplePrompt: 'borboleta roxa brilhante com flores',
  },
  {
    id: 'rocket',
    label: 'Foguete',
    category: 'Espaço & Formas',
    keywords: ['foguete', 'foguetes', 'nave', 'naves', 'espaconave', 'rocket', 'spaceship'],
    defaultColor: 'red',
    samplePrompt: 'foguete espacial viajando entre estrelas',
  },
  {
    id: 'planet',
    label: 'Planeta',
    category: 'Espaço & Formas',
    keywords: ['planeta', 'planetas', 'saturno', 'terra', 'marte', 'planet', 'planets', 'saturn'],
    defaultColor: 'blue',
    samplePrompt: 'planeta com anéis no espaço profundo',
  },
  {
    id: 'car',
    label: 'Carro',
    category: 'Objetos & Fantasia',
    keywords: ['carro', 'carros', 'automovel', 'fusca', 'esportivo', 'car', 'cars'],
    defaultColor: 'blue',
    samplePrompt: 'carro esportivo azul ao pôr do sol',
  },
  {
    id: 'robot',
    label: 'Robô',
    category: 'Objetos & Fantasia',
    keywords: ['robo', 'robos', 'androide', 'mecha', 'robot', 'robots'],
    defaultColor: 'cyan',
    samplePrompt: 'robô simpático em estilo pixel art',
  },
  {
    id: 'heart',
    label: 'Coração',
    category: 'Espaço & Formas',
    keywords: ['coracao', 'coracoes', 'amor', 'heart', 'hearts'],
    defaultColor: 'red',
    samplePrompt: 'coração vermelho brilhante',
  },
  {
    id: 'star',
    label: 'Estrela',
    category: 'Espaço & Formas',
    keywords: ['estrela', 'estrelas', 'star', 'stars'],
    defaultColor: 'gold',
    samplePrompt: 'estrela dourada brilhante à noite',
  },
  {
    id: 'diamond',
    label: 'Diamante',
    category: 'Objetos & Fantasia',
    keywords: ['diamante', 'diamantes', 'cristal', 'cristais', 'gema', 'joia', 'diamond', 'crystal'],
    defaultColor: 'cyan',
    samplePrompt: 'diamante azul brilhante geométrico',
  },
  {
    id: 'crown',
    label: 'Coroa',
    category: 'Objetos & Fantasia',
    keywords: ['coroa', 'coroas', 'rei', 'rainha', 'crown'],
    defaultColor: 'gold',
    samplePrompt: 'coroa dourada real com gemas',
  },
  {
    id: 'sword',
    label: 'Espada',
    category: 'Objetos & Fantasia',
    keywords: ['espada', 'espadas', 'lamina', 'adaga', 'sword'],
    defaultColor: 'silver',
    samplePrompt: 'espada prateada brilhante em estilo fantasia',
  },
  {
    id: 'book',
    label: 'Livro',
    category: 'Objetos & Fantasia',
    keywords: ['livro', 'livros', 'caderno', 'diario', 'book', 'books'],
    defaultColor: 'blue',
    samplePrompt: 'livro aberto na mesa de madeira',
  },
  {
    id: 'guitar',
    label: 'Violão',
    category: 'Objetos & Fantasia',
    keywords: ['violao', 'violoes', 'guitarra', 'musica', 'guitar'],
    defaultColor: 'brown',
    samplePrompt: 'violão acústico de madeira no estúdio',
  },
  {
    id: 'sun',
    label: 'Sol',
    category: 'Natureza & Paisagem',
    keywords: ['sol', 'ensolarado', 'sun'],
    defaultColor: 'gold',
    samplePrompt: 'sol dourado radiante sobre o mar',
  },
  {
    id: 'moon',
    label: 'Lua',
    category: 'Espaço & Formas',
    keywords: ['lua', 'luar', 'crescente', 'moon'],
    defaultColor: 'silver',
    samplePrompt: 'lua cheia prateada no céu estrelado',
  },
  {
    id: 'cloud',
    label: 'Nuvem',
    category: 'Natureza & Paisagem',
    keywords: ['nuvem', 'nuvens', 'cloud', 'clouds'],
    defaultColor: 'white',
    samplePrompt: 'nuvens fofas no céu azul',
  },
  {
    id: 'flame',
    label: 'Fogo / Chama',
    category: 'Natureza & Paisagem',
    keywords: ['fogo', 'chama', 'fogueira', 'labareda', 'fire', 'flame'],
    defaultColor: 'orange',
    samplePrompt: 'chama brilhante à noite',
  },
  {
    id: 'eye',
    label: 'Olho',
    category: 'Espaço & Formas',
    keywords: ['olho', 'visao', 'iris', 'eye'],
    defaultColor: 'blue',
    samplePrompt: 'olho azul detalhado com brilho',
  },
  {
    id: 'abstract',
    label: 'Arte Abstrata',
    category: 'Espaço & Formas',
    keywords: ['abstrato', 'abstrata', 'mandala', 'ondas', 'fractal', 'abstract'],
    defaultColor: 'purple',
    samplePrompt: 'arte abstrata geométrica roxa e dourada',
  },
];

export const COLOR_CATALOG: ColorPalette[] = [
  {
    id: 'red',
    label: 'Vermelho',
    keywords: ['vermelho', 'vermelha', 'rubi', 'escarlate', 'carmesim', 'red'],
    base: '#DC2626',
    light: '#FCA5A5',
    dark: '#7F1D1D',
    accent: '#FEF2F2',
  },
  {
    id: 'green',
    label: 'Verde',
    keywords: ['verde', 'esmeralda', 'musgo', 'menta', 'green'],
    base: '#16A34A',
    light: '#86EFAC',
    dark: '#14532D',
    accent: '#DCFCE7',
  },
  {
    id: 'blue',
    label: 'Azul',
    keywords: ['azul', 'safira', 'marinho', 'celeste', 'blue'],
    base: '#2563EB',
    light: '#93C5FD',
    dark: '#1E3A8A',
    accent: '#EFF6FF',
  },
  {
    id: 'yellow',
    label: 'Amarelo',
    keywords: ['amarelo', 'amarela', 'canario', 'yellow'],
    base: '#EAB308',
    light: '#FEF08A',
    dark: '#854D0E',
    accent: '#FEFCE8',
  },
  {
    id: 'gold',
    label: 'Dourado',
    keywords: ['dourado', 'dourada', 'ouro', 'gold', 'golden'],
    base: '#D97706',
    light: '#FDE68A',
    dark: '#78350F',
    accent: '#FFFBEB',
  },
  {
    id: 'purple',
    label: 'Roxo',
    keywords: ['roxo', 'roxa', 'violeta', 'lilas', 'ametista', 'purple', 'violet'],
    base: '#7C3AED',
    light: '#C4B5FD',
    dark: '#4C1D95',
    accent: '#F5F3FF',
  },
  {
    id: 'pink',
    label: 'Rosa',
    keywords: ['rosa', 'pink', 'magenta', 'fucsia'],
    base: '#DB2777',
    light: '#F9A8D4',
    dark: '#831843',
    accent: '#FDF2F8',
  },
  {
    id: 'orange',
    label: 'Laranja',
    keywords: ['alaranjado', 'coral', 'ambar', 'orange'],
    base: '#EA580C',
    light: '#FDBA74',
    dark: '#7C2D12',
    accent: '#FFF7ED',
  },
  {
    id: 'cyan',
    label: 'Ciano',
    keywords: ['ciano', 'turquesa', 'aqua', 'cyan', 'neon'],
    base: '#0891B2',
    light: '#67E8F9',
    dark: '#164E63',
    accent: '#ECFEFF',
  },
  {
    id: 'black',
    label: 'Preto',
    keywords: ['preto', 'preta', 'negro', 'negra', 'escuro', 'black', 'dark'],
    base: '#1E293B',
    light: '#64748B',
    dark: '#020617',
    accent: '#CBD5E1',
  },
  {
    id: 'white',
    label: 'Branco',
    keywords: ['branco', 'branca', 'neve', 'claro', 'white'],
    base: '#F1F5F9',
    light: '#FFFFFF',
    dark: '#94A3B8',
    accent: '#FFFFFF',
  },
  {
    id: 'silver',
    label: 'Prateado',
    keywords: ['prata', 'prateado', 'prateada', 'cinza', 'metalico', 'silver', 'gray'],
    base: '#94A3B8',
    light: '#E2E8F0',
    dark: '#334155',
    accent: '#F8FAFC',
  },
  {
    id: 'brown',
    label: 'Marrom',
    keywords: ['marrom', 'castanho', 'madeira', 'chocolate', 'cafe', 'brown'],
    base: '#92400E',
    light: '#D97706',
    dark: '#451A03',
    accent: '#FEF3C7',
  },
];

export const ENVIRONMENT_CATALOG: EnvironmentDefinition[] = [
  { id: 'space', label: 'Espaço', keywords: ['espaco', 'galaxia', 'universo', 'cosmos', 'estrelado', 'space'] },
  { id: 'sunset', label: 'Pôr do Sol', keywords: ['por do sol', 'entardecer', 'crepúsculo', 'crepusculo', 'sunset'] },
  { id: 'night', label: 'Noite', keywords: ['noite', 'noturno', 'madrugada', 'night'] },
  { id: 'ocean', label: 'Mar & Praia', keywords: ['mar', 'oceano', 'praia', 'fundo do mar', 'agua', 'ocean', 'beach', 'sea'] },
  { id: 'forest', label: 'Floresta', keywords: ['floresta', 'bosque', 'parque', 'campo', 'grama', 'jardim', 'forest', 'park'] },
  { id: 'snow', label: 'Neve', keywords: ['neve', 'nevada', 'inverno', 'gelo', 'snow', 'winter'] },
  { id: 'rain', label: 'Chuva', keywords: ['chuva', 'tempestade', 'chuvoso', 'rain'] },
  { id: 'table', label: 'Mesa de Madeira', keywords: ['mesa', 'bancada', 'prato', 'table', 'desk'] },
  { id: 'day', label: 'Dia Claro', keywords: ['dia', 'ceu', 'verao', 'ensolarado', 'day', 'sky'] },
  { id: 'studio', label: 'Estúdio Neutro', keywords: ['estudio', 'fundo limpo', 'fundo branco', 'studio'] },
];

export const STYLE_CATALOG: StyleDefinition[] = [
  {
    id: 'illustration',
    label: 'Ilustração 3D',
    description: 'Gradientes suaves, luz especular e sombras volumétricas.',
    keywords: ['ilustracao', '3d', 'realista', 'detalhado', 'detalhada', 'illustration'],
  },
  {
    id: 'minimal',
    label: 'Minimalista',
    description: 'Formas limpas, cores planas e contorno discreto.',
    keywords: ['minimalista', 'flat', 'simples', 'vetor', 'minimal'],
  },
  {
    id: 'pixel',
    label: 'Pixel Art',
    description: 'Quantização em grade retrô com bordas nítidas.',
    keywords: ['pixel', 'pixel art', 'pixelado', 'retro', '8bit', '16bit'],
  },
  {
    id: 'watercolor',
    label: 'Aquarela',
    description: 'Textura orgânica de papel e pinceladas difusas.',
    keywords: ['aquarela', 'pintura', 'tinta', 'watercolor'],
  },
  {
    id: 'geometric',
    label: 'Geométrico',
    description: 'Facetas angulares e sobreposição poligonal.',
    keywords: ['geometrico', 'geometrica', 'poligonal', 'lowpoly', 'geometric'],
  },
  {
    id: 'sketch',
    label: 'Rascunho a Lápis',
    description: 'Traços monocromáticos sobre papel texturizado.',
    keywords: ['rascunho', 'desenho', 'lapis', 'esboco', 'sketch', 'pencil'],
  },
];

export const ASPECT_RATIOS: AspectRatioDefinition[] = [
  { id: '1:1', label: '1:1 Quadrado', width: 1024, height: 1024 },
  { id: '16:9', label: '16:9 Paisagem', width: 1280, height: 720 },
  { id: '4:3', label: '4:3 Clássico', width: 1024, height: 768 },
  { id: '3:4', label: '3:4 Retrato', width: 768, height: 1024 },
];

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function hashPrompt(text: string): number {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function createRng(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function findKeywordPosition(normalized: string, keyword: string): number {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(?:^|\\s)${escaped}(?=\\s|$)`);
  const match = regex.exec(normalized);
  return match ? match.index : -1;
}

function inferDefaultEnvironment(subjects: SubjectId[]): EnvironmentId {
  if (subjects.includes('rocket') || subjects.includes('planet')) return 'space';
  if (subjects.includes('fish')) return 'ocean';
  if (subjects.includes('moon')) return 'night';
  if (
    subjects.includes('house') ||
    subjects.includes('tree') ||
    subjects.includes('mountain') ||
    subjects.includes('sunflower') ||
    subjects.includes('bird')
  ) {
    return 'day';
  }
  if (
    subjects.includes('apple') ||
    subjects.includes('banana') ||
    subjects.includes('orange') ||
    subjects.includes('strawberry') ||
    subjects.includes('coffee') ||
    subjects.includes('pizza') ||
    subjects.includes('cake') ||
    subjects.includes('book')
  ) {
    return 'table';
  }
  return 'studio';
}

export function parsePrompt(rawPrompt: string): ParsedPrompt {
  const normalized = normalizeText(rawPrompt);
  const matchedTokens: string[] = [];

  // Match subjects sorted by longest keyword first to prevent partial overlaps (e.g. "girassol" before "sol")
  const subjectHits: Array<{ id: SubjectId; index: number; keyword: string; label: string }> = [];
  const usedRanges: Array<[number, number]> = [];

  const allSubjectKeywords = SUBJECT_CATALOG.flatMap((subject) =>
    subject.keywords.map((kw) => ({
      id: subject.id,
      label: subject.label,
      keyword: kw,
    }))
  ).sort((a, b) => b.keyword.length - a.keyword.length);

  for (const item of allSubjectKeywords) {
    const pos = findKeywordPosition(normalized, item.keyword);
    if (pos !== -1) {
      const start = pos;
      const end = pos + item.keyword.length + 1;
      const overlaps = usedRanges.some(([s, e]) => start < e && end > s);
      if (!overlaps && !subjectHits.some((hit) => hit.id === item.id)) {
        usedRanges.push([start, end]);
        subjectHits.push({
          id: item.id,
          index: pos,
          keyword: item.keyword,
          label: item.label,
        });
      }
    }
  }

  subjectHits.sort((a, b) => a.index - b.index);
  const subjects = subjectHits.slice(0, 3).map((hit) => hit.id);
  for (const hit of subjectHits.slice(0, 3)) {
    matchedTokens.push(hit.label);
  }

  // Match colors (exclude "laranja" if already consumed as the fruit "laranja" when no other color appears, unless explicitly paired)
  const colorHits: Array<{ id: ColorId; index: number; label: string }> = [];
  for (const color of COLOR_CATALOG) {
    for (const kw of color.keywords) {
      const pos = findKeywordPosition(normalized, kw);
      if (pos !== -1) {
        if (!colorHits.some((c) => c.id === color.id)) {
          colorHits.push({ id: color.id, index: pos, label: color.label });
        }
        break;
      }
    }
  }
  colorHits.sort((a, b) => a.index - b.index);

  // Special case: "laranja" keyword is in SUBJECT_CATALOG for orange fruit; if "laranja" was the only subject and no other color was given, default is already orange.
  const primaryColor = colorHits[0]?.id ?? null;
  const secondaryColor = colorHits[1]?.id ?? null;
  if (colorHits[0]) matchedTokens.push(colorHits[0].label);
  if (colorHits[1]) matchedTokens.push(colorHits[1].label);

  // Match environment
  let environment: EnvironmentId | null = null;
  for (const env of ENVIRONMENT_CATALOG) {
    for (const kw of env.keywords) {
      if (findKeywordPosition(normalized, kw) !== -1) {
        environment = env.id;
        matchedTokens.push(env.label);
        break;
      }
    }
    if (environment) break;
  }

  // Match style
  let detectedStyle: RenderStyleId | null = null;
  for (const style of STYLE_CATALOG) {
    for (const kw of style.keywords) {
      if (findKeywordPosition(normalized, kw) !== -1) {
        detectedStyle = style.id;
        matchedTokens.push(style.label);
        break;
      }
    }
    if (detectedStyle) break;
  }

  // Quantity detection
  let quantity = 1;
  if (/\b(duas|dois|2|par|dupla)\b/.test(normalized)) quantity = 2;
  else if (/\b(tres|3|trio)\b/.test(normalized)) quantity = 3;
  else if (/\b(quatro|4|varios|varias|muitos|muitas)\b/.test(normalized)) quantity = 4;

  // Size modifier
  let sizeScale: 'small' | 'normal' | 'large' = 'normal';
  if (/\b(grande|enorme|gigante|big|large|huge)\b/.test(normalized)) sizeScale = 'large';
  else if (/\b(pequeno|pequena|mini|pequenino|small|tiny)\b/.test(normalized)) sizeScale = 'small';

  // Brightness / glow modifier
  const bright = /\b(brilhante|luminoso|luminosa|radiante|reluzente|glow|bright|shiny)\b/.test(normalized);

  const isProceduralFallback = subjects.length === 0;
  const resolvedSubjects: SubjectId[] = isProceduralFallback ? ['abstract'] : subjects;
  const resolvedEnvironment = environment ?? inferDefaultEnvironment(resolvedSubjects);

  return {
    rawPrompt,
    normalized,
    subjects: resolvedSubjects,
    primaryColor,
    secondaryColor,
    environment: resolvedEnvironment,
    detectedStyle,
    quantity,
    sizeScale,
    bright,
    isProceduralFallback,
    matchedTokens,
  };
}

export function getColorPalette(colorId: ColorId): ColorPalette {
  return COLOR_CATALOG.find((c) => c.id === colorId) ?? COLOR_CATALOG[0];
}

export function getSubjectDefinition(subjectId: SubjectId): SubjectDefinition {
  return SUBJECT_CATALOG.find((s) => s.id === subjectId) ?? SUBJECT_CATALOG[SUBJECT_CATALOG.length - 1];
}
