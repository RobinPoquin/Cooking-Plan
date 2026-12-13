// Une recette telle qu'elle est stockée dans la table "recipes".
export type Recipe = {
  id: string
  user_id: string
  title: string
  description: string | null
  cover_photo_path: string | null
  created_at: string
}

// Les champs saisis par l'utilisateur pour créer une recette.
export type NewRecipe = Pick<Recipe, 'title' | 'description'>