// Une recette telle qu'elle est stockée dans la table "recipes".
export type Recipe = {
  id: string
  user_id: string
  title: string
  description: string | null
  cover_photo_path: string | null
  created_at: string
}

// Les champs saisis par l'utilisateur pour créer une recette et ses étapes.
export type NewRecipe = Pick<Recipe, 'title' | 'description'> & {
  steps: NewStep[]
}

// Une étape telle qu'elle est stockée dans la table "steps".
export type Step = {
  id: string
  recipe_id: string
  position: number
  content: string
  photo_path: string | null
}

// Les champs saisis par l'utilisateur pour créer une étape.
export type NewStep = Pick<Step, 'content'>

// Une recette avec toutes ses étapes, telle qu'affichée sur la page de détail.
export type RecipeWithSteps = Recipe & {
  steps: Step[]
}