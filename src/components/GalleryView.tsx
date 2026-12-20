import { useState } from 'react';
import { ArrowUpRight, Download, Search, Trash2 } from 'lucide-react';
import { STYLE_CATALOG } from '../engine/promptParser';
import type { SavedArtwork } from '../engine/types';

interface GalleryViewProps {
  items: SavedArtwork[];
  onLoadInStudio: (item: SavedArtwork) => void;
  onDelete: (id: string) => void;
  onGoToStudio: () => void;
}

export function GalleryView({
  items,
  onLoadInStudio,
  onDelete,
  onGoToStudio,
}: GalleryViewProps) {
  const [query, setQuery] = useState('');

  const filtered = items.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.prompt.toLowerCase().includes(q) ||
      item.subjectsLabel.toLowerCase().includes(q)
    );
  });

  const downloadItem = (item: SavedArtwork) => {
    const link = document.createElement('a');
    link.href = item.dataUrl;
    link.download = `traco-local-${item.seed}.png`;
    link.click();
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-900">
            Galeria salva
          </h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {items.length === 0
              ? 'Nenhuma imagem salva neste navegador ainda.'
              : `${items.length} ${items.length === 1 ? 'imagem salva' : 'imagens salvas'} localmente.`}
          </p>
        </div>

        {items.length > 0 && (
          <div className="relative w-full sm:w-72">
            <label htmlFor="gallery-search" className="sr-only">
              Filtrar imagens salvas
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="gallery-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por descrição..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Sua galeria está vazia
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
            Gere uma imagem no estúdio e clique em Salvar na galeria para manter suas criações acessíveis aqui.
          </p>
          <button
            type="button"
            onClick={onGoToStudio}
            className="mt-6 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            Ir para o Estúdio
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
          <p className="text-sm text-slate-600">
            Nenhuma criação encontrada para "{query}".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const styleLabel =
              STYLE_CATALOG.find((s) => s.id === item.style)?.label ?? item.style;
            const dateStr = new Date(item.createdAt).toLocaleDateString('pt-BR');
            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <div className="aspect-square overflow-hidden border-b border-slate-200 bg-slate-100">
                  <img
                    src={item.dataUrl}
                    alt={item.prompt}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h2 className="line-clamp-2 text-sm font-medium text-slate-900">
                      {item.prompt}
                    </h2>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 tabular-nums">
                      <span>{styleLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.aspectRatio}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dateStr}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => onLoadInStudio(item)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:underline whitespace-nowrap"
                    >
                      Abrir no estúdio
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => downloadItem(item)}
                        aria-label={`Baixar "${item.prompt}"`}
                        className="rounded-md p-1.5 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        aria-label={`Excluir "${item.prompt}"`}
                        className="rounded-md p-1.5 text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
