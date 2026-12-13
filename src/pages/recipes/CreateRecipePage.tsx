import { Link, useNavigate } from 'react-router-dom'
import RecipeForm from '../../components/recipes/RecipeForm'
import { createRecipe } from '../../lib/recipes'
import type { NewRecipe } from '../../types/recipe'

// Page de création d'une nouvelle recette.
export default function CreateRecipePage() {
  const navigate = useNavigate()

  // Enregistre la recette puis revient à l'accueil.
  async function handleCreate(newRecipe: NewRecipe) {
    await createRecipe(newRecipe)
    navigate('/')
  }

  return (
    <main>
      <Link to="/">← Retour aux recettes</Link>
      <h1>Nouvelle recette</h1>
      <RecipeForm onSubmit={handleCreate} />
    </main>
  )
}