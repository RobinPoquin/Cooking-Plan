import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import BackLink from '../../components/ui/BackLink'
import { getRecipe } from '../../lib/recipes'
import type { RecipeWithSteps } from '../../types/recipe'
import styles from './RecipeDetailPage.module.css'

// Page de détail : charge la recette dont l'identifiant figure dans l'adresse.
export default function RecipeDetailPage() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState<RecipeWithSteps | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return

    getRecipe(id)
      .then(setRecipe)
      .catch(() => setError('Impossible de charger la recette.'))
      .finally(() => setLoading(false))
  }, [id])

  if (!id) return <p className={styles.message}>Recette introuvable.</p>
  if (loading) return <p className={styles.message}>Chargement…</p>
  if (error) return <p className={styles.error}>{error}</p>
  if (!recipe) return <p className={styles.message}>Recette introuvable.</p>

  return (
    <div className={styles.page}>
      <BackLink to="/">Retour aux recettes</BackLink>

      <header className={styles.header}>
        <h1 className={styles.title}>{recipe.title}</h1>
        {recipe.description && <p className={styles.description}>{recipe.description}</p>}
      </header>

      <section>
        <h2 className={styles.sectionTitle}>Étapes</h2>

        {recipe.steps.length === 0 ? (
          <p className={styles.message}>Cette recette n'a pas encore d'étape.</p>
        ) : (
          <ol className={styles.steps}>
            {recipe.steps.map((step, index) => (
              <li key={step.id} className={styles.step}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <p className={styles.stepText}>{step.content}</p>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  )
}