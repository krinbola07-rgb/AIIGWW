import { useCallback, useEffect, useRef, useState } from 'react';
import { CatalogView } from './components/CatalogView';
import { GalleryView } from './components/GalleryView';
import { StudioView } from './components/StudioView';
import { TopBar, type AppView } from './components/TopBar';
import { renderProceduralImage } from './engine/canvasRenderer';
import { getSubjectDefinition, parsePrompt } from './engine/promptParser';
import type { GenerationParams, ParsedPrompt, SavedArtwork } from './engine/types';
import {
  loadGallery,
  removeArtworkFromGallery,
  saveArtworkToGallery,
} from './utils/storage';

const INITIAL_PARAMS: GenerationParams = {
  prompt: 'Crie uma maçã vermelha brilhante na mesa',
  style: 'illustration',
  aspectRatio: '1:1',
  seed: 4821,
};

export default function App() {
  const [view, setView] = useState<AppView>('studio');
  const [params, setParams] = useState<GenerationParams>(INITIAL_PARAMS);
  const [parsed, setParsed] = useState<ParsedPrompt>(() => parsePrompt(INITIAL_PARAMS.prompt));
  const [gallery, setGallery] = useState<SavedArtwork[]>(() => loadGallery());
  const [justSaved, setJustSaved] = useState(false);
  const [lastDataUrl, setLastDataUrl] = useState<string>('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const drawNow = useCallback((nextParams: GenerationParams) => {
    if (!canvasRef.current) return;
    const result = renderProceduralImage(canvasRef.current, nextParams);
    setParsed(result);
    try {
      setLastDataUrl(canvasRef.current.toDataURL('image/png'));
    } catch {
      // ignore if canvas export unavailable
    }
  }, []);

  useEffect(() => {
    if (view === 'studio') {
      drawNow(params);
    }
  }, [view, params, drawNow]);

  const handleGenerate = (nextParams: GenerationParams) => {
    setJustSaved(false);
    setParams(nextParams);
  };

  const handleDownloadCurrent = () => {
    const dataUrl = canvasRef.current
      ? canvasRef.current.toDataURL('image/png')
      : lastDataUrl;
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `traco-local-${params.seed}.png`;
    link.click();
  };

  const handleSaveToGallery = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const subjectsLabel = parsed.subjects
      .map((id) => getSubjectDefinition(id).label)
      .join(', ');
    const item: SavedArtwork = {
      id: `${Date.now()}-${params.seed}`,
      prompt: params.prompt,
      style: parsed.detectedStyle ?? params.style,
      aspectRatio: params.aspectRatio,
      seed: params.seed,
      dataUrl,
      createdAt: Date.now(),
      subjectsLabel,
    };
    const updated = saveArtworkToGallery(item);
    setGallery(updated);
    setJustSaved(true);
  };

  const handleLoadFromGallery = (item: SavedArtwork) => {
    setJustSaved(false);
    setParams({
      prompt: item.prompt,
      style: item.style,
      aspectRatio: item.aspectRatio,
      seed: item.seed,
    });
    setView('studio');
  };

  const handleDeleteFromGallery = (id: string) => {
    setGallery(removeArtworkFromGallery(id));
  };

  const handleSelectCatalogPrompt = (promptText: string) => {
    setJustSaved(false);
    setParams((prev) => ({
      ...prev,
      prompt: promptText,
    }));
    setView('studio');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <TopBar
        activeView={view}
        galleryCount={gallery.length}
        onNavigate={setView}
        onDownloadCurrent={handleDownloadCurrent}
      />

      {view === 'studio' && (
        <StudioView
          params={params}
          parsed={parsed}
          canvasRef={canvasRef}
          justSaved={justSaved}
          onGenerate={handleGenerate}
          onSaveToGallery={handleSaveToGallery}
          onDownload={handleDownloadCurrent}
          onOpenCatalog={() => setView('catalog')}
        />
      )}

      {view === 'gallery' && (
        <GalleryView
          items={gallery}
          onLoadInStudio={handleLoadFromGallery}
          onDelete={handleDeleteFromGallery}
          onGoToStudio={() => setView('studio')}
        />
      )}

      {view === 'catalog' && (
        <CatalogView onSelectPrompt={handleSelectCatalogPrompt} />
      )}
    </div>
  );
}
