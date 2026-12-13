import { supabase } from './supabase'
import type { NewRecipe, Recipe } from '../types/recipe'

// Récupère les recettes de l'utilisateur connecté, de la plus récente à la plus ancienne.
export async function getRecipes(): Promise<Recipe[]> {
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// Crée une recette pour l'utilisateur connecté et renvoie la recette créée.
export async function createRecipe(newRecipe: NewRecipe): Promise<Recipe> {
  const { data, error } = await supabase
    .from('recipes')
    .insert(newRecipe)
    .select()
    .single()

  if (error) throw error
  return data
}