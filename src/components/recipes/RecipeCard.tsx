import type { Recipe } from '../../types/recipe'
import styles from './RecipeCard.module.css'
import { Link } from 'react-router-dom'

type RecipeCardProps = {
  recipe: Recipe
}

// Carte résumant une recette dans la liste : titre, description et date de création.
export default function RecipeCard({ recipe }: RecipeCardProps) {
  const createdAt = new Date(recipe.created_at).toLocaleDateString('fr-FR')

  return (
    <Link to={`/recipes/${recipe.id}`} className={styles.card}>
      <h2 className={styles.title}>{recipe.title}</h2>
      {recipe.description && <p className={styles.description}>{recipe.description}</p>}
      <p className={styles.date}>Ajoutée le {createdAt}</p>
    </Link>
  )
}