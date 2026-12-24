'use client';

import { Heart, Plus, Sparkles, Trash2 } from 'lucide-react';
import type { ChefTip } from '@/types/recipe';

interface ChefTipsCardProps {
  sectionTitle: string;
  subtitle: string;
  tips: ChefTip[];
  isEditing: boolean;
  onUpdateSectionHeader: (field: 'tipsSectionTitle' | 'tipsSubtitle', value: string) => void;
  onUpdateTip: (tipId: string, field: 'title' | 'content', value: string) => void;
  onAddTip: () => void;
  onRemoveTip: (tipId: string) => void;
}

export function ChefTipsCard({
  sectionTitle,
  subtitle,
  tips,
  isEditing,
  onUpdateSectionHeader,
  onUpdateTip,
  onAddTip,
  onRemoveTip,
}: ChefTipsCardProps) {
  return (
    <section
      aria-labelledby="dicas-tio-marcelo-heading"
      className="relative overflow-hidden rounded-[28px] border-2 border-strawberry-border bg-gradient-to-br from-[#FFFDF9] via-[#FAF3E8] to-[#FDF2F3] p-6 shadow-[0_14px_40px_-28px_rgba(217,56,72,0.28)] sm:p-8"
    >
      {/* Subtle decorative corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-strawberry/10 blur-2xl"
      />

      <div className="relative">
        {/* Header with Chef Marcelo avatar */}
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
          <div className="relative shrink-0">
            <div className="flex h-32 w-24 items-end justify-center rounded-2xl border-2 border-white bg-white/80 p-1.5 shadow-md ring-2 ring-strawberry-border sm:h-36 sm:w-28">
              <img
                src="/images/chef-marcelo.png"
                alt="Avatar do Tio Marcelo"
                className="h-full w-full object-contain drop-shadow-sm"
              />
            </div>
            <span className="absolute -bottom-2 -right-2 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-strawberry text-white shadow-sm">
              <Heart className="h-4 w-4 fill-current" />
            </span>
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-strawberry-dark shadow-sm ring-1 ring-strawberry-border/70">
              <Sparkles className="h-3.5 w-3.5 text-strawberry" />
              Segredos do Anfitrião
            </span>

            {isEditing ? (
              <>
                <input
                  type="text"
                  value={sectionTitle}
                  onChange={(e) => onUpdateSectionHeader('tipsSectionTitle', e.target.value)}
                  aria-label="Título da seção de dicas"
                  className="w-full rounded-xl border border-strawberry-border bg-white px-3 py-1.5 font-serif text-2xl font-bold text-ink focus:border-strawberry focus:outline-none"
                />
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => onUpdateSectionHeader('tipsSubtitle', e.target.value)}
                  aria-label="Subtítulo da seção de dicas"
                  className="w-full rounded-xl border border-cream-border bg-white px-3 py-1.5 text-sm text-ink-muted focus:border-strawberry focus:outline-none"
                />
              </>
            ) : (
              <>
                <h2
                  id="dicas-tio-marcelo-heading"
                  className="font-serif text-2xl font-bold text-ink sm:text-3xl"
                >
                  {sectionTitle}
                </h2>
                <p className="text-sm leading-relaxed text-ink-muted">{subtitle}</p>
              </>
            )}
          </div>
        </div>

        {/* Tips grid */}
        <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
          {tips.map((tip, index) => (
            <div
              key={tip.id}
              className="flex flex-col rounded-2xl border border-white/90 bg-white/85 p-4 shadow-sm backdrop-blur-sm"
            >
              {isEditing ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tip.title}
                      onChange={(e) => onUpdateTip(tip.id, 'title', e.target.value)}
                      placeholder="Título da dica"
                      aria-label={`Título da dica ${index + 1}`}
                      className="flex-1 rounded-lg border border-cream-border bg-cream px-2.5 py-1.5 text-xs font-bold text-ink focus:border-strawberry focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => onRemoveTip(tip.id)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-subtle transition hover:bg-strawberry-light hover:text-strawberry-dark"
                      title="Remover dica"
                      aria-label="Remover dica"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <textarea
                    value={tip.content}
                    onChange={(e) => onUpdateTip(tip.id, 'content', e.target.value)}
                    rows={3}
                    aria-label={`Conteúdo da dica ${index + 1}`}
                    className="w-full rounded-lg border border-cream-border bg-cream px-2.5 py-1.5 text-xs leading-relaxed text-ink-muted focus:border-strawberry focus:outline-none"
                  />
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-strawberry-light text-xs font-bold text-strawberry-dark">
                      {index + 1}
                    </span>
                    <h3 className="font-serif text-base font-bold text-ink">{tip.title}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{tip.content}</p>
                </>
              )}
            </div>
          ))}
        </div>

        {isEditing && (
          <button
            type="button"
            onClick={onAddTip}
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-strawberry-border bg-white/90 px-3 py-2.5 text-xs font-semibold text-strawberry-dark transition hover:bg-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Adicionar dica do Tio Marcelo
          </button>
        )}
      </div>
    </section>
  );
}
