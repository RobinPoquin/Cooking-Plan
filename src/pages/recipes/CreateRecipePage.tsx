import { Link, useNavigate } from 'react-router-dom'
import RecipeForm from '../../components/recipes/RecipeForm'
import { createRecipe } from '../../lib/recipes'
import type { NewRecipe } from '../../types/recipe'
import styles from './CreateRecipePage.module.css'

// Page de création d'une nouvelle recette.
export default function CreateRecipePage() {
  const navigate = useNavigate()

  // Enregistre la recette puis revient à l'accueil.
  async function handleCreate(newRecipe: NewRecipe) {
    await createRecipe(newRecipe)
    navigate('/')
  }

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>← Retour aux recettes</Link>
      <h1 className={styles.title}>Nouvelle recette</h1>

      <div className={styles.card}>
        <RecipeForm onSubmit={handleCreate} />
      </div>
    </div>
  )
}