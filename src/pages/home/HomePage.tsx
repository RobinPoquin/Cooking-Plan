import { useEffect, useState } from 'react'
import { getRecipes } from '../../lib/recipes'
import { supabase } from '../../lib/supabase'
import styles from './HomePage.module.css'
import type { Recipe } from '../../types/recipe'
import RecipeCard from '../../components/recipes/RecipeCard'
import { Link } from 'react-router-dom'

// Page d'accueil provisoire : affiche l'utilisateur connecté et permet de se déconnecter.
export default function HomePage() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getRecipes()
      .then(setRecipes)
      .catch((e) => {
        console.error(e)
        setError('Impossible de charger les recettes.')
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <main style={{ padding: 16 }}>
      <div className={styles.header}>
        <h1 className={styles.title}>Mes recettes</h1>
        <Link to="/recipes/new" className="button">+ Nouvelle recette</Link>
      </div>

      {loading && <p className={styles.message}>Chargement…</p>}

      {error && <p className={styles.error}>{error}</p>}

      {!loading && !error && recipes.length === 0 && (
        <div className={styles.empty}>
          <p>Vous n'avez pas encore de recette.</p>
          <Link to="/recipes/new" className="button">Créer ma première recette</Link>
        </div>
      )}

      <ul className={styles.grid}>
        {recipes.map((recipe) => (
          <li key={recipe.id}>
            <RecipeCard recipe={recipe} />
          </li>
        ))}
      </ul>
      <button onClick={() => supabase.auth.signOut()}>Se déconnecter</button>
    </main>
  )
}