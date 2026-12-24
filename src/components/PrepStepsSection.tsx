'use client';

import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Clock,
  Flame,
  Plus,
  Snowflake,
  Sparkles,
  Trash2,
  UtensilsCrossed,
} from 'lucide-react';
import type { PrepStep, StepIconType } from '@/types/recipe';

interface PrepStepsSectionProps {
  steps: PrepStep[];
  completedSteps: Record<string, boolean>;
  isEditing: boolean;
  onToggleStepCompleted: (stepId: string) => void;
  onUpdateStep: (
    stepId: string,
    field: 'title' | 'stageTag' | 'duration' | 'description' | 'iconType',
    value: string
  ) => void;
  onMoveStep: (index: number, direction: 'up' | 'down') => void;
  onAddStep: () => void;
  onRemoveStep: (stepId: string) => void;
}

function getStepIcon(iconType: StepIconType) {
  switch (iconType) {
    case 'heat':
      return <Flame className="h-3.5 w-3.5" />;
    case 'chill':
      return <Snowflake className="h-3.5 w-3.5" />;
    case 'serve':
      return <Sparkles className="h-3.5 w-3.5" />;
    default:
      return <Clock className="h-3.5 w-3.5" />;
  }
}

function getTimeBadgeStyle(iconType: StepIconType) {
  switch (iconType) {
    case 'chill':
      return 'border-sky-200 bg-sky-50 text-sky-800';
    case 'heat':
      return 'border-strawberry-border bg-strawberry-light text-strawberry-dark';
    case 'serve':
      return 'border-amber-200 bg-amber-50 text-amber-800';
    default:
      return 'border-cream-border bg-cream-warm text-ink';
  }
}

export function PrepStepsSection({
  steps,
  completedSteps,
  isEditing,
  onToggleStepCompleted,
  onUpdateStep,
  onMoveStep,
  onAddStep,
  onRemoveStep,
}: PrepStepsSectionProps) {
  return (
    <section aria-labelledby="modo-preparo-heading" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2 px-1">
        <div>
          <div className="flex items-center gap-2 text-strawberry">
            <UtensilsCrossed className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Passo a Passo</span>
          </div>
          <h2 id="modo-preparo-heading" className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">
            Modo de Preparo
          </h2>
        </div>
        <span className="rounded-full border border-cream-border bg-white px-3 py-1 text-xs font-semibold text-ink-muted">
          {steps.length} etapas detalhadas
        </span>
      </div>

      <ol className="space-y-4">
        {steps.map((step, index) => {
          const stepNumber = String(index + 1).padStart(2, '0');
          const isDone = Boolean(completedSteps[step.id]);

          return (
            <li
              key={step.id}
              className={`rounded-[24px] border bg-white p-5 transition sm:p-6 ${
                !isEditing && isDone
                  ? 'border-strawberry-border bg-[#FFF9FA] opacity-90'
                  : 'border-cream-border shadow-[0_10px_30px_-28px_rgba(35,25,23,0.2)]'
              }`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                {/* Step numeral badge */}
                <div className="flex items-center justify-between sm:block">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-serif text-xl font-bold shadow-sm transition ${
                      !isEditing && isDone
                        ? 'bg-strawberry text-white'
                        : 'border border-strawberry-border bg-strawberry-light text-strawberry-dark'
                    }`}
                  >
                    {stepNumber}
                  </div>

                  {!isEditing && (
                    <button
                      type="button"
                      onClick={() => onToggleStepCompleted(step.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition sm:hidden ${
                        isDone
                          ? 'bg-strawberry text-white'
                          : 'border border-cream-border bg-cream text-ink-muted hover:border-strawberry-border hover:text-strawberry-dark'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isDone ? 'Feito' : 'Marcar'}
                    </button>
                  )}
                </div>

                {/* Step content */}
                <div className="min-w-0 flex-1 space-y-3">
                  {isEditing ? (
                    <>
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={step.title}
                          onChange={(e) => onUpdateStep(step.id, 'title', e.target.value)}
                          placeholder="Título da etapa"
                          aria-label={`Título do passo ${index + 1}`}
                          className="min-w-[200px] flex-1 rounded-xl border border-strawberry-border bg-cream px-3 py-2 font-serif text-lg font-bold text-ink focus:border-strawberry focus:outline-none"
                        />

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onMoveStep(index, 'up')}
                            disabled={index === 0}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cream-border bg-white text-ink-muted transition hover:bg-cream-warm disabled:opacity-40"
                            title="Subir passo"
                            aria-label="Subir passo"
                          >
                            <ArrowUp className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onMoveStep(index, 'down')}
                            disabled={index === steps.length - 1}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cream-border bg-white text-ink-muted transition hover:bg-cream-warm disabled:opacity-40"
                            title="Descer passo"
                            aria-label="Descer passo"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveStep(step.id)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-ink-subtle transition hover:border-strawberry-border hover:bg-strawberry-light hover:text-strawberry-dark"
                            title="Excluir passo"
                            aria-label="Excluir passo"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-3">
                        <input
                          type="text"
                          value={step.stageTag}
                          onChange={(e) => onUpdateStep(step.id, 'stageTag', e.target.value)}
                          placeholder="Etapa (ex: Cozimento Lento)"
                          aria-label="Categoria da etapa"
                          className="rounded-lg border border-cream-border bg-white px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-strawberry focus:outline-none"
                        />
                        <input
                          type="text"
                          value={step.duration}
                          onChange={(e) => onUpdateStep(step.id, 'duration', e.target.value)}
                          placeholder="Tempo (ex: 15–18 min)"
                          aria-label="Tempo da etapa"
                          className="rounded-lg border border-strawberry-border bg-strawberry-light/60 px-2.5 py-1.5 text-xs font-semibold text-strawberry-dark focus:border-strawberry focus:outline-none"
                        />
                        <select
                          value={step.iconType}
                          onChange={(e) => onUpdateStep(step.id, 'iconType', e.target.value)}
                          aria-label="Tipo de ícone da etapa"
                          className="rounded-lg border border-cream-border bg-white px-2.5 py-1.5 text-xs font-medium text-ink focus:border-strawberry focus:outline-none"
                        >
                          <option value="prep">Preparo (Relógio)</option>
                          <option value="heat">Fogo / Forno (Chama)</option>
                          <option value="chill">Geladeira (Frio)</option>
                          <option value="serve">Finalização (Brilho)</option>
                        </select>
                      </div>

                      <textarea
                        value={step.description}
                        onChange={(e) => onUpdateStep(step.id, 'description', e.target.value)}
                        rows={4}
                        aria-label={`Instruções do passo ${index + 1}`}
                        className="w-full rounded-xl border border-cream-border bg-cream px-3 py-2.5 text-sm leading-relaxed text-ink-muted focus:border-strawberry focus:outline-none focus:ring-2 focus:ring-strawberry/20"
                      />
                    </>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-2">
                          <h3
                            className={`font-serif text-xl font-bold leading-snug ${
                              isDone ? 'text-ink-subtle line-through' : 'text-ink'
                            }`}
                          >
                            {step.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-cream-border bg-cream px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                              {step.stageTag}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-bold ${getTimeBadgeStyle(
                                step.iconType
                              )}`}
                            >
                              {getStepIcon(step.iconType)}
                              {step.duration}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onToggleStepCompleted(step.id)}
                          className={`hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition sm:inline-flex ${
                            isDone
                              ? 'bg-strawberry text-white'
                              : 'border border-cream-border bg-cream text-ink-muted hover:border-strawberry-border hover:bg-strawberry-light hover:text-strawberry-dark'
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {isDone ? 'Concluído' : 'Concluir etapa'}
                        </button>
                      </div>

                      <p className="text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                        {step.description}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {isEditing && (
        <button
          type="button"
          onClick={onAddStep}
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-strawberry-border bg-white px-4 py-3.5 text-sm font-semibold text-strawberry-dark transition hover:bg-strawberry-light"
        >
          <Plus className="h-4 w-4" />
          Adicionar novo passo
        </button>
      )}
    </section>
  );
}
