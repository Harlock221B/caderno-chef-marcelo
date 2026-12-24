'use client';

import { ChefHat, Clock, Flame, Snowflake, Sparkles, Timer, Users } from 'lucide-react';
import type { RecipeData } from '@/types/recipe';

interface HeroSectionProps {
  recipe: RecipeData;
  isEditing: boolean;
  onUpdateField: (
    field: keyof Pick<
      RecipeData,
      'eyebrow' | 'title' | 'description' | 'welcomeBubble' | 'totalTime' | 'yieldText' | 'difficulty'
    >,
    value: string
  ) => void;
}

export function HeroSection({ recipe, isEditing, onUpdateField }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-[28px] border border-cream-border bg-white shadow-[0_14px_45px_-28px_rgba(35,25,23,0.18)]">
      {/* Subtle decorative warm wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-strawberry-light/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-cream-warm/90 blur-3xl"
      />

      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
        {/* Left editorial column */}
        <div className="space-y-6 lg:col-span-7">
          {/* Eyebrow */}
          <div>
            {isEditing ? (
              <input
                type="text"
                value={recipe.eyebrow}
                onChange={(e) => onUpdateField('eyebrow', e.target.value)}
                aria-label="Subtítulo editorial"
                className="w-full max-w-md rounded-full border border-strawberry-border bg-strawberry-light px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-strawberry-dark focus:border-strawberry focus:outline-none focus:ring-2 focus:ring-strawberry/20"
              />
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-strawberry-border bg-strawberry-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-strawberry-dark">
                <Sparkles className="h-3.5 w-3.5 text-strawberry" />
                {recipe.eyebrow}
              </span>
            )}
          </div>

          {/* Title + Chef Marcelo Chibi Mascot with Welcome Bubble */}
          <div className="space-y-4">
            {isEditing ? (
              <input
                type="text"
                value={recipe.title}
                onChange={(e) => onUpdateField('title', e.target.value)}
                aria-label="Título da receita"
                className="w-full rounded-2xl border border-strawberry-border bg-cream px-4 py-2 font-serif text-3xl font-bold leading-tight text-ink focus:border-strawberry focus:outline-none focus:ring-2 focus:ring-strawberry/20 sm:text-4xl"
              />
            ) : (
              <h1 className="font-serif text-3xl font-bold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.85rem]">
                {recipe.title}
              </h1>
            )}

            {/* Chef Marcelo mascot card next to title area */}
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="relative shrink-0 pb-3">
                <div className="relative flex h-36 w-28 items-end justify-center overflow-visible rounded-3xl border-2 border-strawberry-border bg-gradient-to-b from-cream via-cream-warm to-strawberry-light p-1.5 shadow-md sm:h-44 sm:w-36">
                  <img
                    src="/images/chef-marcelo.png"
                    alt="Chef Marcelo acenando"
                    className="h-full w-full object-contain drop-shadow-md"
                  />
                </div>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-strawberry px-3 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
                  Chef Marcelo
                </span>
              </div>

              {/* Speech bubble pointing left on desktop / up on mobile */}
              <div className="relative flex-1 rounded-2xl border border-strawberry-border bg-gradient-to-br from-cream to-strawberry-light px-4 py-3 shadow-sm">
                <span
                  aria-hidden="true"
                  className="absolute -top-2 left-8 h-3.5 w-3.5 rotate-45 border-l border-t border-strawberry-border bg-cream sm:-left-2 sm:top-6 sm:border-b sm:border-l sm:border-r-0 sm:border-t-0 sm:bg-cream"
                />
                {isEditing ? (
                  <textarea
                    value={recipe.welcomeBubble}
                    onChange={(e) => onUpdateField('welcomeBubble', e.target.value)}
                    rows={2}
                    aria-label="Mensagem de boas-vindas do Chef Marcelo"
                    className="w-full resize-none rounded-lg border border-strawberry-border/70 bg-white/90 px-2.5 py-1.5 text-sm leading-relaxed text-ink focus:border-strawberry focus:outline-none focus:ring-2 focus:ring-strawberry/20"
                  />
                ) : (
                  <p className="text-sm font-medium leading-relaxed text-ink sm:text-[0.95rem]">
                    <span className="font-serif text-base font-bold text-strawberry">&ldquo;</span>
                    {recipe.welcomeBubble}
                    <span className="font-serif text-base font-bold text-strawberry">&rdquo;</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            {isEditing ? (
              <textarea
                value={recipe.description}
                onChange={(e) => onUpdateField('description', e.target.value)}
                rows={3}
                aria-label="Descrição da receita"
                className="w-full rounded-2xl border border-cream-border bg-cream px-4 py-3 text-sm leading-relaxed text-ink-muted focus:border-strawberry focus:outline-none focus:ring-2 focus:ring-strawberry/20 sm:text-base"
              />
            ) : (
              <p className="max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {recipe.description}
              </p>
            )}
          </div>

          {/* Metadata badges */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-cream-border bg-cream px-4 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-strawberry">
                <Clock className="h-3.5 w-3.5" />
                <span>Tempo total</span>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={recipe.totalTime}
                  onChange={(e) => onUpdateField('totalTime', e.target.value)}
                  aria-label="Tempo total"
                  className="mt-1.5 w-full rounded-lg border border-cream-border bg-white px-2.5 py-1 text-xs font-semibold text-ink focus:border-strawberry focus:outline-none"
                />
              ) : (
                <p className="mt-1 text-sm font-semibold leading-snug text-ink">
                  {recipe.totalTime}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-cream-border bg-cream px-4 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-strawberry">
                <Users className="h-3.5 w-3.5" />
                <span>Rendimento</span>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={recipe.yieldText}
                  onChange={(e) => onUpdateField('yieldText', e.target.value)}
                  aria-label="Rendimento"
                  className="mt-1.5 w-full rounded-lg border border-cream-border bg-white px-2.5 py-1 text-xs font-semibold text-ink focus:border-strawberry focus:outline-none"
                />
              ) : (
                <p className="mt-1 text-sm font-semibold leading-snug text-ink">
                  {recipe.yieldText}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-cream-border bg-cream px-4 py-3">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-strawberry">
                <ChefHat className="h-3.5 w-3.5" />
                <span>Dificuldade</span>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  value={recipe.difficulty}
                  onChange={(e) => onUpdateField('difficulty', e.target.value)}
                  aria-label="Dificuldade"
                  className="mt-1.5 w-full rounded-lg border border-cream-border bg-white px-2.5 py-1 text-xs font-semibold text-ink focus:border-strawberry focus:outline-none"
                />
              ) : (
                <p className="mt-1 text-sm font-semibold leading-snug text-ink">
                  {recipe.difficulty}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right visual dish column */}
        <div className="space-y-3 lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-cream-border bg-cream-warm shadow-md">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src="/images/cheesecake-hero.png"
                alt="Cheesecake cremoso com calda brilhante de morangos frescos"
                className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="border-t border-cream-border bg-cream/95 px-4 py-3">
              <p className="text-center text-xs font-medium text-ink-muted">
                Tempos principais da receita
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-cream-border bg-white px-2.5 py-1 text-[11px] font-semibold text-ink">
                  <Flame className="h-3 w-3 text-strawberry" />
                  Forno: 10 min
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-strawberry-border bg-strawberry-light px-2.5 py-1 text-[11px] font-semibold text-strawberry-dark">
                  <Timer className="h-3 w-3 text-strawberry" />
                  Calda: 15–18 min
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-cream-border bg-white px-2.5 py-1 text-[11px] font-semibold text-ink">
                  <Snowflake className="h-3 w-3 text-sky-600" />
                  Geladeira: 4–6h
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
