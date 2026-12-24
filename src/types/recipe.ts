export type StepIconType = 'prep' | 'heat' | 'chill' | 'serve';

export interface IngredientItem {
  id: string;
  quantity: string;
  item: string;
}

export interface IngredientGroup {
  id: string;
  title: string;
  helperNote?: string;
  items: IngredientItem[];
}

export interface PrepStep {
  id: string;
  title: string;
  stageTag: string;
  duration: string;
  iconType: StepIconType;
  description: string;
}

export interface ChefTip {
  id: string;
  title: string;
  content: string;
}

export interface RecipeData {
  eyebrow: string;
  title: string;
  description: string;
  welcomeBubble: string;
  totalTime: string;
  yieldText: string;
  difficulty: string;
  ingredientGroups: IngredientGroup[];
  steps: PrepStep[];
  tipsSectionTitle: string;
  tipsSubtitle: string;
  tips: ChefTip[];
}
