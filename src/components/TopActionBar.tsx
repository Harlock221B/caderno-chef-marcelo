'use client';

import { Check, Download, Loader2, Pencil, RotateCcw } from 'lucide-react';

interface TopActionBarProps {
  isEditing: boolean;
  isModified: boolean;
  isGeneratingPdf: boolean;
  onToggleEdit: () => void;
  onDownloadPdf: () => void;
  onResetRecipe: () => void;
}

export function TopActionBar({
  isEditing,
  isModified,
  isGeneratingPdf,
  onToggleEdit,
  onDownloadPdf,
  onResetRecipe,
}: TopActionBarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-cream-border bg-[#FFFDF9]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-strawberry-border bg-cream-warm p-0.5 shadow-sm">
            <img
              src="/images/chef-marcelo.png"
              alt="Mascote Chef Marcelo"
              className="h-full w-full rounded-full object-cover object-top"
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-serif text-base font-bold text-ink sm:text-lg">
                Caderno do Chef Marcelo
              </span>
              {isModified && (
                <span className="rounded-full border border-strawberry-border bg-strawberry-light px-2 py-0.5 text-[11px] font-semibold text-strawberry-dark">
                  Editado
                </span>
              )}
            </div>
            <p className="text-xs text-ink-subtle">Confeitaria artesanal &amp; receitas afetivas</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {(isModified || isEditing) && (
            <button
              type="button"
              onClick={onResetRecipe}
              className="inline-flex items-center gap-1.5 rounded-full border border-cream-border bg-white px-3.5 py-2 text-xs font-semibold text-ink-muted transition hover:border-strawberry-border hover:bg-strawberry-light hover:text-strawberry-dark sm:text-sm"
              title="Restaurar receita original"
            >
              <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Restaurar Original</span>
              <span className="sm:hidden">Restaurar</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleEdit}
            aria-pressed={isEditing}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              isEditing
                ? 'border-strawberry bg-strawberry-light text-strawberry-dark ring-2 ring-strawberry/20'
                : 'border-cream-border bg-white text-ink hover:border-strawberry-border hover:bg-cream-warm'
            }`}
          >
            {isEditing ? (
              <>
                <Check className="h-4 w-4 text-strawberry" />
                <span>Salvar e Visualizar</span>
              </>
            ) : (
              <>
                <Pencil className="h-3.5 w-3.5 text-strawberry sm:h-4 sm:w-4" />
                <span>Editar Receita</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={isGeneratingPdf}
            className="inline-flex items-center gap-1.5 rounded-full bg-strawberry px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-strawberry/20 transition hover:bg-strawberry-dark disabled:cursor-not-allowed disabled:opacity-70 sm:px-5 sm:text-sm"
          >
            {isGeneratingPdf ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Gerando PDF...</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>Baixar PDF da Receita</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
