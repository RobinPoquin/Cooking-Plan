import { useEffect, useState } from 'react'
import { getRecipes } from '../../lib/recipes'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/useAuth'
import type { Recipe } from '../../types/recipe'
import { Link } from 'react-router-dom'

// Page d'accueil provisoire : affiche l'utilisateur connecté et permet de se déconnecter.
export default function HomePage() {
  const { session } = useAuth()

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
      <h1>Mes recettes</h1>
      <Link to="/recipes/new">+ Nouvelle recette</Link>
      <p>Connecté en tant que {session?.user.email}</p>
      {loading && <p>Chargement…</p>}
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      {!loading && !error && recipes.length === 0 && <p>Aucune recette pour l'instant.</p>}

      <ul>
        {recipes.map((recipe) => (
          <li key={recipe.id}>{recipe.title}</li>
        ))}
      </ul>
      <button onClick={() => supabase.auth.signOut()}>Se déconnecter</button>
    </main>
  )
}