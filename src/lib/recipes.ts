import { supabase } from './supabase'
import type { NewRecipe, Recipe, RecipeWithSteps } from '../types/recipe'

// Récupère les recettes de l'utilisateur connecté, de la plus récente à la plus ancienne.
export async function getRecipes(): Promise<Recipe[]> {
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// Crée une recette puis ses étapes, et annule la recette si les étapes échouent.
export async function createRecipe({ steps, ...recipeFields }: NewRecipe): Promise<Recipe> {
  const { data: recipe, error } = await supabase
    .from('recipes')
    .insert(recipeFields)
    .select()
    .single()

  if (error) throw error

  if (steps.length > 0) {
    const rows = steps.map((step, index) => ({
      recipe_id: recipe.id,
      position: index + 1,
      content: step.content,
    }))

    const { error: stepsError } = await supabase.from('steps').insert(rows)

    if (stepsError) {
      await supabase.from('recipes').delete().eq('id', recipe.id)
      throw stepsError
    }
  }

  return recipe
}

// Récupère une recette avec ses étapes triées, ou null si elle n'existe pas.
export async function getRecipe(id: string): Promise<RecipeWithSteps | null> {
  const { data, error } = await supabase
    .from('recipes')
    .select('*, steps(*)')
    .eq('id', id)
    .order('position', { referencedTable: 'steps' })
    .maybeSingle()

  if (error) throw error
  return data
}