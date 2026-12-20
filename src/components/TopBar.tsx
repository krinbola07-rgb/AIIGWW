import { Download } from 'lucide-react';

export type AppView = 'studio' | 'gallery' | 'catalog';

interface TopBarProps {
  activeView: AppView;
  galleryCount: number;
  onNavigate: (view: AppView) => void;
  onDownloadCurrent: () => void;
}

export function TopBar({
  activeView,
  galleryCount,
  onNavigate,
  onDownloadCurrent,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:gap-8 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('studio')}
          className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Traço Local
        </button>

        <nav
          aria-label="Navegação principal"
          className="flex items-center gap-4 text-sm font-medium sm:gap-6"
        >
          <button
            type="button"
            onClick={() => onNavigate('studio')}
            className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              activeView === 'studio'
                ? 'border-blue-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Estúdio
          </button>
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              activeView === 'gallery'
                ? 'border-blue-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Galeria ({galleryCount})
          </button>
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              activeView === 'catalog'
                ? 'border-blue-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            Catálogo
          </button>
        </nav>

        <div className="hidden shrink-0 sm:block">
          <button
            type="button"
            onClick={onDownloadCurrent}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Baixar PNG</span>
          </button>
        </div>
      </div>
    </header>
  );
}
