import { useRef, useState, type FormEvent } from 'react'
import type { NewRecipe } from '../../types/recipe'
import styles from './RecipeForm.module.css'

type RecipeFormProps = {
  onSubmit: (recipe: NewRecipe) => Promise<void>
}

// Une étape en cours de saisie, avec une clé stable pour React.
type StepField = { key: string; content: string }

// Formulaire de saisie d'une recette (titre et description).
export default function RecipeForm({ onSubmit }: RecipeFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const [steps, setSteps] = useState<StepField[]>([])
  const nextKey = useRef(0)

  // Nettoie la saisie, la transmet au parent et gère l'erreur éventuelle.
  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
        await onSubmit({
          title: title.trim(),
          description: description.trim() || null,
          steps: steps
            .map((step) => ({ content: step.content.trim() }))
            .filter((step) => step.content !== ''),
      })
    } catch {
      setError("Impossible d'enregistrer la recette.")
    } finally {
      setBusy(false)
    }
  }

  // Ajoute une étape vide à la fin de la liste.
  function addStep() {
    setSteps([...steps, { key: String(nextKey.current++), content: '' }])
  }

  // Met à jour le texte d'une étape.
  function updateStep(key: string, content: string) {
    setSteps(steps.map((step) => (step.key === key ? { ...step, content } : step)))
  }

  // Supprime une étape de la liste.
  function removeStep(key: string) {
    setSteps(steps.filter((step) => step.key !== key))
  }

  // Déplace une étape vers le haut (-1) ou vers le bas (+1).
  function moveStep(index: number, direction: -1 | 1) {
    const target = index + direction
    if (target < 0 || target >= steps.length) return

    const reordered = [...steps]
    const [moved] = reordered.splice(index, 1)
    reordered.splice(target, 0, moved)
    setSteps(reordered)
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

      <fieldset className={styles.steps}>
        <legend>Étapes</legend>

          {steps.map((step, index) => (
          <div key={step.key} className={styles.step}>
            <label className={styles.field}>
              Étape {index + 1}
              <textarea
                rows={3}
                value={step.content}
                onChange={(e) => updateStep(step.key, e.target.value)}
              />
            </label>

            <div className={styles.stepActions}>
              <button
                type="button" className={styles.secondaryButton}
                aria-label="Monter l'étape"
                disabled={index === 0}
                onClick={() => moveStep(index, -1)}
              >↑</button>
              <button
                type="button" className={styles.secondaryButton}
                aria-label="Descendre l'étape"
                disabled={index === steps.length - 1}
                onClick={() => moveStep(index, 1)}
              >↓</button>
              <button
                type="button" className={styles.secondaryButton}
                aria-label="Supprimer l'étape"
                onClick={() => removeStep(step.key)}
              >✕</button>
            </div>
          </div>
        ))}

        <button type="button" className={styles.secondaryButton} onClick={addStep}>
          + Ajouter une étape
        </button>
      </fieldset>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.actions}>
        <button type="submit" disabled={busy}>Créer la recette</button>
      </div>
    </form>
  )
}