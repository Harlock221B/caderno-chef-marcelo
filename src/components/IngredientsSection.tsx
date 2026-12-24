'use client';

import { Check, Info, ListChecks, Plus, Trash2 } from 'lucide-react';
import type { IngredientGroup } from '@/types/recipe';

interface IngredientsSectionProps {
  groups: IngredientGroup[];
  checkedIngredients: Record<string, boolean>;
  isEditing: boolean;
  onToggleIngredient: (id: string) => void;
  onClearChecks: () => void;
  onUpdateGroup: (groupId: string, field: 'title' | 'helperNote', value: string) => void;
  onUpdateIngredient: (
    groupId: string,
    itemId: string,
    field: 'quantity' | 'item',
    value: string
  ) => void;
  onAddIngredient: (groupId: string) => void;
  onRemoveIngredient: (groupId: string, itemId: string) => void;
}

export function IngredientsSection({
  groups,
  checkedIngredients,
  isEditing,
  onToggleIngredient,
  onClearChecks,
  onUpdateGroup,
  onUpdateIngredient,
  onAddIngredient,
  onRemoveIngredient,
}: IngredientsSectionProps) {
  const totalItems = groups.reduce((acc, g) => acc + g.items.length, 0);
  const checkedCount = groups.reduce(
    (acc, g) => acc + g.items.filter((item) => Boolean(checkedIngredients[item.id])).length,
    0
  );
  const progressPct = totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;

  return (
    <section
      aria-labelledby="ingredientes-heading"
      className="rounded-[24px] border border-cream-border bg-white p-5 shadow-[0_10px_35px_-28px_rgba(35,25,23,0.18)] sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-strawberry">
            <ListChecks className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">Checklist Interativo</span>
          </div>
          <h2 id="ingredientes-heading" className="mt-1 font-serif text-2xl font-bold text-ink">
            Ingredientes
          </h2>
        </div>

        {!isEditing && checkedCount > 0 && (
          <button
            type="button"
            onClick={onClearChecks}
            className="rounded-full border border-cream-border bg-cream px-3 py-1 text-xs font-semibold text-ink-muted transition hover:border-strawberry-border hover:bg-strawberry-light hover:text-strawberry-dark"
          >
            Desmarcar todos
          </button>
        )}
      </div>

      {/* Progress indicator */}
      {!isEditing && (
        <div className="mt-4 rounded-2xl border border-cream-border bg-cream p-3">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-muted">
            <span>
              {checkedCount} de {totalItems} ingredientes separados
            </span>
            <span className="text-strawberry-dark">{progressPct}%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-cream-warm">
            <div
              className="h-full rounded-full bg-strawberry transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      {/* Groups */}
      <div className="mt-6 space-y-6">
        {groups.map((group, groupIndex) => {
          const groupChecked = group.items.filter((i) => Boolean(checkedIngredients[i.id])).length;

          return (
            <div
              key={group.id}
              className="rounded-2xl border border-cream-border bg-[#FFFDF9] p-4"
            >
              {/* Group header */}
              <div className="flex items-start justify-between gap-2">
                {isEditing ? (
                  <input
                    type="text"
                    value={group.title}
                    onChange={(e) => onUpdateGroup(group.id, 'title', e.target.value)}
                    aria-label={`Nome do grupo ${groupIndex + 1}`}
                    className="w-full rounded-lg border border-strawberry-border bg-white px-2.5 py-1.5 font-serif text-base font-bold text-strawberry-dark focus:border-strawberry focus:outline-none"
                  />
                ) : (
                  <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-ink">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-strawberry-soft text-xs font-sans font-bold text-strawberry-dark">
                      {groupIndex + 1}
                    </span>
                    {group.title}
                  </h3>
                )}

                {!isEditing && (
                  <span className="shrink-0 rounded-full bg-cream-warm px-2 py-0.5 text-[11px] font-semibold text-ink-muted">
                    {groupChecked}/{group.items.length}
                  </span>
                )}
              </div>

              {/* Helper note */}
              {isEditing ? (
                <div className="mt-2">
                  <input
                    type="text"
                    value={group.helperNote ?? ''}
                    onChange={(e) => onUpdateGroup(group.id, 'helperNote', e.target.value)}
                    placeholder="Nota auxiliar do grupo (opcional)"
                    aria-label={`Nota do grupo ${group.title}`}
                    className="w-full rounded-lg border border-cream-border bg-white px-2.5 py-1.5 text-xs text-ink-muted focus:border-strawberry focus:outline-none"
                  />
                </div>
              ) : (
                group.helperNote && (
                  <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-strawberry-border/70 bg-strawberry-light/70 px-3 py-2 text-xs leading-relaxed text-strawberry-dark">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-strawberry" />
                    <span>{group.helperNote}</span>
                  </div>
                )
              )}

              {/* Items list */}
              <ul className="mt-3.5 space-y-2.5">
                {group.items.map((ing) => {
                  const isChecked = Boolean(checkedIngredients[ing.id]);

                  if (isEditing) {
                    return (
                      <li
                        key={ing.id}
                        className="flex flex-col gap-2 rounded-xl border border-cream-border bg-white p-2.5 sm:flex-row sm:items-start"
                      >
                        <input
                          type="text"
                          value={ing.quantity}
                          onChange={(e) =>
                            onUpdateIngredient(group.id, ing.id, 'quantity', e.target.value)
                          }
                          placeholder="Qtd."
                          aria-label="Quantidade do ingrediente"
                          className="w-full rounded-lg border border-cream-border bg-cream px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-strawberry focus:outline-none sm:w-32 sm:shrink-0"
                        />
                        <input
                          type="text"
                          value={ing.item}
                          onChange={(e) =>
                            onUpdateIngredient(group.id, ing.id, 'item', e.target.value)
                          }
                          placeholder="Descrição do ingrediente"
                          aria-label="Descrição do ingrediente"
                          className="w-full flex-1 rounded-lg border border-cream-border bg-cream px-2.5 py-1.5 text-xs text-ink-muted focus:border-strawberry focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => onRemoveIngredient(group.id, ing.id)}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center self-end rounded-lg border border-transparent text-ink-subtle transition hover:border-strawberry-border hover:bg-strawberry-light hover:text-strawberry-dark sm:self-center"
                          title="Remover ingrediente"
                          aria-label="Remover ingrediente"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    );
                  }

                  return (
                    <li key={ing.id}>
                      <label
                        className={`group flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-2.5 transition ${
                          isChecked
                            ? 'border-strawberry-border/70 bg-strawberry-light/40'
                            : 'border-transparent bg-white hover:border-cream-border hover:bg-cream-warm/40'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => onToggleIngredient(ing.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition ${
                            isChecked
                              ? 'border-strawberry bg-strawberry text-white'
                              : 'border-strawberry/45 bg-white group-hover:border-strawberry'
                          }`}
                        >
                          {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                        <span
                          className={`text-sm leading-snug transition ${
                            isChecked ? 'text-ink-subtle line-through' : 'text-ink-muted'
                          }`}
                        >
                          {ing.quantity && (
                            <strong
                              className={`mr-1 font-semibold ${
                                isChecked ? 'text-ink-subtle' : 'text-ink'
                              }`}
                            >
                              {ing.quantity}
                            </strong>
                          )}
                          {ing.item}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              {isEditing && (
                <button
                  type="button"
                  onClick={() => onAddIngredient(group.id)}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-strawberry-border bg-white px-3 py-2 text-xs font-semibold text-strawberry-dark transition hover:bg-strawberry-light"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Adicionar ingrediente
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
