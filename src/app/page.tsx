'use client';

import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Download, PencilLine } from 'lucide-react';
import { ChefTipsCard } from '@/components/ChefTipsCard';
import { HeroSection } from '@/components/HeroSection';
import { IngredientsSection } from '@/components/IngredientsSection';
import { PrepStepsSection } from '@/components/PrepStepsSection';
import { TopActionBar } from '@/components/TopActionBar';
import {
  CHECKS_STORAGE_KEY,
  COMPLETED_STEPS_STORAGE_KEY,
  DEFAULT_RECIPE,
  RECIPE_STORAGE_KEY,
} from '@/data/defaultRecipe';
import { generateRecipePdf } from '@/lib/generateRecipePdf';
import type { RecipeData, StepIconType } from '@/types/recipe';

function isValidRecipeData(value: unknown): value is RecipeData {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<RecipeData>;
  return (
    typeof candidate.title === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.totalTime === 'string' &&
    Array.isArray(candidate.ingredientGroups) &&
    Array.isArray(candidate.steps) &&
    Array.isArray(candidate.tips)
  );
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function RecipePage() {
  const [recipe, setRecipe] = useState<RecipeData>(DEFAULT_RECIPE);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [isEditing, setIsEditing] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Hydrate saved state from localStorage on client mount
  useEffect(() => {
    try {
      const savedRecipeRaw = window.localStorage.getItem(RECIPE_STORAGE_KEY);
      if (savedRecipeRaw) {
        const parsed = JSON.parse(savedRecipeRaw);
        if (isValidRecipeData(parsed)) {
          setRecipe(parsed);
        }
      }

      const savedChecksRaw = window.localStorage.getItem(CHECKS_STORAGE_KEY);
      if (savedChecksRaw) {
        const parsedChecks = JSON.parse(savedChecksRaw);
        if (parsedChecks && typeof parsedChecks === 'object') {
          setCheckedIngredients(parsedChecks as Record<string, boolean>);
        }
      }

      const savedStepsRaw = window.localStorage.getItem(COMPLETED_STEPS_STORAGE_KEY);
      if (savedStepsRaw) {
        const parsedSteps = JSON.parse(savedStepsRaw);
        if (parsedSteps && typeof parsedSteps === 'object') {
          setCompletedSteps(parsedSteps as Record<string, boolean>);
        }
      }
    } catch {
      // Ignore malformed storage entries and keep default recipe
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist recipe edits to localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(RECIPE_STORAGE_KEY, JSON.stringify(recipe));
    } catch {
      // Ignore storage quota errors
    }
  }, [recipe, isHydrated]);

  // Persist ingredient checkboxes to localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CHECKS_STORAGE_KEY, JSON.stringify(checkedIngredients));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIngredients, isHydrated]);

  // Persist completed steps to localStorage
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(COMPLETED_STEPS_STORAGE_KEY, JSON.stringify(completedSteps));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedSteps, isHydrated]);

  const isModified = useMemo(
    () => JSON.stringify(recipe) !== JSON.stringify(DEFAULT_RECIPE),
    [recipe]
  );

  const handleToggleEdit = () => {
    setIsEditing((prev) => {
      const next = !prev;
      if (!next) {
        showToast('Alterações salvas automaticamente no seu navegador!');
      }
      return next;
    });
  };

  const handleResetRecipe = () => {
    const confirmed = window.confirm(
      'Deseja restaurar a receita original do Chef Marcelo? Suas edições locais serão apagadas.'
    );
    if (!confirmed) return;
    setRecipe(DEFAULT_RECIPE);
    setCheckedIngredients({});
    setCompletedSteps({});
    setIsEditing(false);
    try {
      window.localStorage.removeItem(RECIPE_STORAGE_KEY);
      window.localStorage.removeItem(CHECKS_STORAGE_KEY);
      window.localStorage.removeItem(COMPLETED_STEPS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    showToast('Receita original restaurada!');
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await generateRecipePdf(recipe);
      showToast('PDF da receita baixado com sucesso!');
    } catch {
      showToast('Não foi possível gerar o PDF agora. Tente novamente.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Hero field update
  const handleUpdateHeroField = (
    field: keyof Pick<
      RecipeData,
      'eyebrow' | 'title' | 'description' | 'welcomeBubble' | 'totalTime' | 'yieldText' | 'difficulty'
    >,
    value: string
  ) => {
    setRecipe((prev) => ({ ...prev, [field]: value }));
  };

  // Ingredient handlers
  const handleToggleIngredient = (id: string) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleClearChecks = () => {
    setCheckedIngredients({});
  };

  const handleUpdateGroup = (groupId: string, field: 'title' | 'helperNote', value: string) => {
    setRecipe((prev) => ({
      ...prev,
      ingredientGroups: prev.ingredientGroups.map((g) =>
        g.id === groupId ? { ...g, [field]: value } : g
      ),
    }));
  };

  const handleUpdateIngredient = (
    groupId: string,
    itemId: string,
    field: 'quantity' | 'item',
    value: string
  ) => {
    setRecipe((prev) => ({
      ...prev,
      ingredientGroups: prev.ingredientGroups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              items: g.items.map((ing) =>
                ing.id === itemId ? { ...ing, [field]: value } : ing
              ),
            }
          : g
      ),
    }));
  };

  const handleAddIngredient = (groupId: string) => {
    setRecipe((prev) => ({
      ...prev,
      ingredientGroups: prev.ingredientGroups.map((g) =>
        g.id === groupId
          ? {
              ...g,
              items: [
                ...g.items,
                { id: createId('ing'), quantity: '', item: 'Novo ingrediente' },
              ],
            }
          : g
      ),
    }));
  };

  const handleRemoveIngredient = (groupId: string, itemId: string) => {
    setRecipe((prev) => ({
      ...prev,
      ingredientGroups: prev.ingredientGroups.map((g) =>
        g.id === groupId
          ? { ...g, items: g.items.filter((ing) => ing.id !== itemId) }
          : g
      ),
    }));
    setCheckedIngredients((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  // Prep step handlers
  const handleToggleStepCompleted = (stepId: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId],
    }));
  };

  const handleUpdateStep = (
    stepId: string,
    field: 'title' | 'stageTag' | 'duration' | 'description' | 'iconType',
    value: string
  ) => {
    setRecipe((prev) => ({
      ...prev,
      steps: prev.steps.map((s) =>
        s.id === stepId
          ? {
              ...s,
              [field]: field === 'iconType' ? (value as StepIconType) : value,
            }
          : s
      ),
    }));
  };

  const handleMoveStep = (index: number, direction: 'up' | 'down') => {
    setRecipe((prev) => {
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= prev.steps.length) return prev;
      const nextSteps = [...prev.steps];
      const [moved] = nextSteps.splice(index, 1);
      nextSteps.splice(targetIndex, 0, moved);
      return { ...prev, steps: nextSteps };
    });
  };

  const handleAddStep = () => {
    setRecipe((prev) => ({
      ...prev,
      steps: [
        ...prev.steps,
        {
          id: createId('step'),
          title: 'Nova etapa do preparo',
          stageTag: 'Preparo',
          duration: '5 min',
          iconType: 'prep',
          description: 'Descreva aqui os detalhes desta etapa.',
        },
      ],
    }));
  };

  const handleRemoveStep = (stepId: string) => {
    setRecipe((prev) => ({
      ...prev,
      steps: prev.steps.filter((s) => s.id !== stepId),
    }));
    setCompletedSteps((prev) => {
      const next = { ...prev };
      delete next[stepId];
      return next;
    });
  };

  // Tips handlers
  const handleUpdateTipsHeader = (field: 'tipsSectionTitle' | 'tipsSubtitle', value: string) => {
    setRecipe((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdateTip = (tipId: string, field: 'title' | 'content', value: string) => {
    setRecipe((prev) => ({
      ...prev,
      tips: prev.tips.map((t) => (t.id === tipId ? { ...t, [field]: value } : t)),
    }));
  };

  const handleAddTip = () => {
    setRecipe((prev) => ({
      ...prev,
      tips: [
        ...prev.tips,
        {
          id: createId('tip'),
          title: 'Nova dica especial',
          content: 'Compartilhe um segredinho de bancada do Tio Marcelo.',
        },
      ],
    }));
  };

  const handleRemoveTip = (tipId: string) => {
    setRecipe((prev) => ({
      ...prev,
      tips: prev.tips.filter((t) => t.id !== tipId),
    }));
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <TopActionBar
        isEditing={isEditing}
        isModified={isModified}
        isGeneratingPdf={isGeneratingPdf}
        onToggleEdit={handleToggleEdit}
        onDownloadPdf={handleDownloadPdf}
        onResetRecipe={handleResetRecipe}
      />

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {/* Informative banner when inline Edit Mode is active */}
        {isEditing && (
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-strawberry-border bg-strawberry-light px-4 py-3 text-sm text-strawberry-dark"
          >
            <div className="flex items-start gap-2.5">
              <PencilLine className="mt-0.5 h-4 w-4 shrink-0 text-strawberry" />
              <p>
                <strong>Modo de edição ativo:</strong> altere ingredientes, quantidades, tempos,
                passos e dicas diretamente na tela. Tudo é salvo automaticamente no{' '}
                <code className="rounded bg-white/80 px-1 py-0.5 text-xs font-semibold">
                  localStorage
                </code>{' '}
                e incluído no PDF baixado.
              </p>
            </div>
          </div>
        )}

        <HeroSection
          recipe={recipe}
          isEditing={isEditing}
          onUpdateField={handleUpdateHeroField}
        />

        {/* Editorial 2-column recipe layout */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <IngredientsSection
              groups={recipe.ingredientGroups}
              checkedIngredients={checkedIngredients}
              isEditing={isEditing}
              onToggleIngredient={handleToggleIngredient}
              onClearChecks={handleClearChecks}
              onUpdateGroup={handleUpdateGroup}
              onUpdateIngredient={handleUpdateIngredient}
              onAddIngredient={handleAddIngredient}
              onRemoveIngredient={handleRemoveIngredient}
            />
          </div>

          <div className="space-y-8 lg:col-span-7">
            <PrepStepsSection
              steps={recipe.steps}
              completedSteps={completedSteps}
              isEditing={isEditing}
              onToggleStepCompleted={handleToggleStepCompleted}
              onUpdateStep={handleUpdateStep}
              onMoveStep={handleMoveStep}
              onAddStep={handleAddStep}
              onRemoveStep={handleRemoveStep}
            />

            <ChefTipsCard
              sectionTitle={recipe.tipsSectionTitle}
              subtitle={recipe.tipsSubtitle}
              tips={recipe.tips}
              isEditing={isEditing}
              onUpdateSectionHeader={handleUpdateTipsHeader}
              onUpdateTip={handleUpdateTip}
              onAddTip={handleAddTip}
              onRemoveTip={handleRemoveTip}
            />
          </div>
        </div>
      </main>

      {/* Editorial Footer with Chef Marcelo mini seal */}
      <footer className="mt-12 border-t border-cream-border bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3.5">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-strawberry-border bg-cream-warm p-0.5 shadow-sm">
              <img
                src="/images/chef-marcelo.png"
                alt="Assinatura Chef Marcelo"
                className="h-full w-full rounded-full object-cover object-top"
              />
            </div>
            <div>
              <p className="font-serif text-base font-bold text-ink">
                Caderno de Receitas do Chef Marcelo
              </p>
              <p className="text-xs text-ink-subtle">
                Feito com carinho para deixar a sua cozinha mais doce e organizada.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className="inline-flex items-center gap-2 rounded-full border border-strawberry-border bg-strawberry-light px-4 py-2 text-xs font-semibold text-strawberry-dark transition hover:bg-strawberry hover:text-white disabled:opacity-60 sm:text-sm"
          >
            <Download className="h-4 w-4" />
            Baixar PDF da Receita
          </button>
        </div>
      </footer>

      {/* Toast notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-strawberry-border bg-ink px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-strawberry-border" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
