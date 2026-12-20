import React, { useState } from 'react';
import { BookmarkPlus, Check, Dices, Download, RefreshCw } from 'lucide-react';
import {
  ASPECT_RATIOS,
  ENVIRONMENT_CATALOG,
  STYLE_CATALOG,
  getSubjectDefinition,
} from '../engine/promptParser';
import type {
  AspectRatioId,
  GenerationParams,
  ParsedPrompt,
  RenderStyleId,
} from '../engine/types';

interface StudioViewProps {
  params: GenerationParams;
  parsed: ParsedPrompt;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  justSaved: boolean;
  onGenerate: (nextParams: GenerationParams) => void;
  onSaveToGallery: () => void;
  onDownload: () => void;
  onOpenCatalog: () => void;
}

const QUICK_PROMPTS = [
  'Maçã vermelha na mesa',
  'Casa na montanha ao pôr do sol',
  'Foguete no espaço',
  'Gato laranja à noite',
];

export function StudioView({
  params,
  parsed,
  canvasRef,
  justSaved,
  onGenerate,
  onSaveToGallery,
  onDownload,
  onOpenCatalog,
}: StudioViewProps) {
  const [draftPrompt, setDraftPrompt] = useState(params.prompt);
  const [draftStyle, setDraftStyle] = useState<RenderStyleId>(params.style);
  const [draftRatio, setDraftRatio] = useState<AspectRatioId>(params.aspectRatio);
  const [draftSeed, setDraftSeed] = useState<number>(params.seed);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Sync draft controls when external preset or gallery item loads
  React.useEffect(() => {
    setDraftPrompt(params.prompt);
    setDraftStyle(params.style);
    setDraftRatio(params.aspectRatio);
    setDraftSeed(params.seed);
    setValidationError(null);
  }, [params.prompt, params.style, params.aspectRatio, params.seed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftPrompt.trim();
    if (!cleaned) {
      setValidationError('Descreva o que deseja criar, por exemplo: "crie uma maçã vermelha".');
      return;
    }
    setValidationError(null);
    onGenerate({
      prompt: cleaned,
      style: draftStyle,
      aspectRatio: draftRatio,
      seed: draftSeed,
    });
  };

  const handleQuickPrompt = (promptText: string) => {
    setDraftPrompt(promptText);
    setValidationError(null);
    onGenerate({
      prompt: promptText,
      style: draftStyle,
      aspectRatio: draftRatio,
      seed: draftSeed,
    });
  };

  const handleStyleChange = (styleId: RenderStyleId) => {
    setDraftStyle(styleId);
    const cleaned = draftPrompt.trim() || params.prompt;
    onGenerate({
      prompt: cleaned,
      style: styleId,
      aspectRatio: draftRatio,
      seed: draftSeed,
    });
  };

  const handleRatioChange = (ratioId: AspectRatioId) => {
    setDraftRatio(ratioId);
    const cleaned = draftPrompt.trim() || params.prompt;
    onGenerate({
      prompt: cleaned,
      style: draftStyle,
      aspectRatio: ratioId,
      seed: draftSeed,
    });
  };

  const handleNewVariation = () => {
    const nextSeed = Math.floor(1000 + Math.random() * 89999);
    setDraftSeed(nextSeed);
    const cleaned = draftPrompt.trim() || params.prompt;
    onGenerate({
      prompt: cleaned,
      style: draftStyle,
      aspectRatio: draftRatio,
      seed: nextSeed,
    });
  };

  const activeRatio = ASPECT_RATIOS.find((r) => r.id === params.aspectRatio) ?? ASPECT_RATIOS[0];
  const effectiveStyle = parsed.detectedStyle ?? params.style;
  const activeStyleObj = STYLE_CATALOG.find((s) => s.id === effectiveStyle) ?? STYLE_CATALOG[0];
  const envLabel =
    ENVIRONMENT_CATALOG.find((env) => env.id === parsed.environment)?.label ?? 'Estúdio';
  const subjectNames = parsed.subjects.map((id) => getSubjectDefinition(id).label).join(', ');

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[400px_1fr]">
        {/* Left column: Prompt & Studio Controls */}
        <section
          aria-label="Controles de criação"
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
        >
          <div className="mb-5">
            <h1 className="font-display text-xl font-semibold tracking-tight text-slate-900">
              Criar imagem local
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Sintetizador gráfico executado diretamente no navegador, sem APIs ou IAs externas.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="prompt-input"
                className="block text-sm font-medium text-slate-800"
              >
                O que você quer desenhar?
              </label>
              <textarea
                id="prompt-input"
                rows={3}
                value={draftPrompt}
                onChange={(e) => {
                  setDraftPrompt(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="Ex: crie uma maçã vermelha brilhante na mesa"
                className="mt-2 w-full resize-none rounded-lg border border-slate-300 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
              {validationError && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                  {validationError}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Gerar imagem
              </button>
              <button
                type="button"
                onClick={handleNewVariation}
                title="Gerar nova variação"
                aria-label="Gerar nova variação aleatória"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Dices className="h-4 w-4" aria-hidden="true" />
                Variação
              </button>
            </div>

            {/* Quick suggestions */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">Sugestões rápidas</span>
                <button
                  type="button"
                  onClick={onOpenCatalog}
                  className="text-xs font-medium text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Ver 42 objetos
                </button>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {QUICK_PROMPTS.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => handleQuickPrompt(sample)}
                    className="truncate rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-left text-xs text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    title={sample}
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>

            <hr className="border-slate-200" />

            {/* Style selector */}
            <div>
              <span className="block text-sm font-medium text-slate-800">Estilo visual</span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {STYLE_CATALOG.map((style) => {
                  const selected = draftStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => handleStyleChange(style.id)}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                        selected
                          ? 'border-blue-600 bg-blue-50/70 text-blue-700'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {style.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Aspect Ratio selector */}
            <div>
              <span className="block text-sm font-medium text-slate-800">Proporção</span>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
                {ASPECT_RATIOS.map((ratio) => {
                  const selected = draftRatio === ratio.id;
                  return (
                    <button
                      key={ratio.id}
                      type="button"
                      onClick={() => handleRatioChange(ratio.id)}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium tabular-nums transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                        selected
                          ? 'border-blue-600 bg-blue-50/70 text-blue-700'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {ratio.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </form>
        </section>

        {/* Right column: Focal Canvas Viewport */}
        <section aria-label="Visualização da imagem gerada" className="space-y-4">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                <span className="font-medium text-slate-900">{subjectNames}</span>
                <span aria-hidden="true">·</span>
                <span>{envLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{activeStyleObj.label}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">
                  {activeRatio.width}×{activeRatio.height}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">#{params.seed}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onSaveToGallery}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  {justSaved ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      Salvo
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
                      Salvar na galeria
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onDownload}
                  aria-label="Exportar imagem atual em PNG"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  PNG
                </button>
              </div>
            </div>

            <div className="studio-checkerboard flex min-h-[420px] items-center justify-center p-4 sm:min-h-[540px] sm:p-8">
              <canvas
                ref={canvasRef}
                data-testid="generated-canvas"
                aria-label={`Imagem gerada para: ${params.prompt}`}
                className="max-h-[560px] w-auto max-w-full rounded-lg border border-slate-200/80 bg-white shadow-sm"
              />
            </div>

            <div className="border-t border-slate-200 bg-slate-50/70 px-4 py-3 text-xs text-slate-600 sm:px-5">
              {parsed.isProceduralFallback ? (
                <span>
                  Composição procedural gerada a partir do texto informado
                  {parsed.primaryColor ? ` com paleta personalizada` : ''}. Para objetos específicos, explore o{' '}
                  <button
                    type="button"
                    onClick={onOpenCatalog}
                    className="font-medium text-blue-600 hover:underline"
                  >
                    catálogo de objetos
                  </button>
                  .
                </span>
              ) : (
                <span>
                  Elementos interpretados localmente: <strong className="font-medium text-slate-900">{parsed.matchedTokens.join(' · ')}</strong>
                  {parsed.quantity > 1 ? ` · Quantidade: ${parsed.quantity}` : ''}.
                </span>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
