import { useState, type FormEvent } from 'react'
import type { NewRecipe } from '../../types/recipe'
import styles from './RecipeForm.module.css'

type RecipeFormProps = {
  onSubmit: (recipe: NewRecipe) => Promise<void>
}

// Formulaire de saisie d'une recette (titre et description).
export default function RecipeForm({ onSubmit }: RecipeFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  // Nettoie la saisie, la transmet au parent et gère l'erreur éventuelle.
  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
        await onSubmit({
          title: title.trim(),
          description: description.trim() || null,
          steps: [],
      })
    } catch {
      setError("Impossible d'enregistrer la recette.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.field}>
        Titre
        <input
          type="text" required maxLength={120}
          value={title} onChange={(e) => setTitle(e.target.value)}
        />
      </label>

      <label className={styles.field}>
        Description (optionnelle)
        <textarea
          rows={4}
          value={description} onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      {error && <p className={styles.error}>{error}</p>}

      <button type="submit" disabled={busy}>Créer la recette</button>
    </form>
  )
}