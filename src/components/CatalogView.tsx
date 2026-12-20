import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  COLOR_CATALOG,
  ENVIRONMENT_CATALOG,
  SUBJECT_CATALOG,
  normalizeText,
} from '../engine/promptParser';

interface CatalogViewProps {
  onSelectPrompt: (prompt: string) => void;
}

const CATEGORIES = [
  'Todos',
  'Frutas & Comida',
  'Natureza & Paisagem',
  'Animais',
  'Objetos & Fantasia',
  'Espaço & Formas',
] as const;

export function CatalogView({ onSelectPrompt }: CatalogViewProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Todos');

  const normQuery = normalizeText(search);

  const visibleSubjects = SUBJECT_CATALOG.filter((subj) => {
    if (category !== 'Todos' && subj.category !== category) return false;
    if (!normQuery) return true;
    return (
      normalizeText(subj.label).includes(normQuery) ||
      subj.keywords.some((kw) => kw.includes(normQuery))
    );
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-900">
            Catálogo do motor local
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Combine qualquer objeto abaixo com cores, quantidades e cenários diretamente no texto do pedido.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor="catalog-search" className="sr-only">
            Buscar objeto no catálogo
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="catalog-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar objeto (ex: maçã, gato)..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="mb-6 flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              category === cat
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Subjects grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSubjects.map((subj) => (
          <div
            key={subj.id}
            className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-slate-900">{subj.label}</h2>
              <p className="mt-0.5 truncate text-xs text-slate-500">
                {subj.category} · "{subj.samplePrompt}"
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectPrompt(subj.samplePrompt)}
              aria-label={`Testar ${subj.label} no estúdio`}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              Criar
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      {/* Modifiers reference */}
      <section className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 md:grid-cols-2">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900">
            Cores reconhecidas
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Adicione ao pedido para personalizar qualquer objeto (ex: "maçã azul" ou "gato roxo").
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-700">
            {COLOR_CATALOG.map((c) => (
              <span key={c.id} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-3 w-3 rounded-sm border border-slate-300"
                  style={{ backgroundColor: c.base }}
                  aria-hidden="true"
                />
                {c.label}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-base font-semibold text-slate-900">
            Cenários e modificadores
          </h2>
          <p className="mt-1 text-xs text-slate-600">
            Combine com ambientes e quantidades como "duas maçãs", "grande", "brilhante" ou "à noite".
          </p>
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-slate-700">
            {ENVIRONMENT_CATALOG.map((env, idx) => (
              <span key={env.id}>
                {env.label}
                {idx < ENVIRONMENT_CATALOG.length - 1 && (
                  <span className="ml-3 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
