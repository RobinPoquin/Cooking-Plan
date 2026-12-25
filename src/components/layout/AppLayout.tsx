import { Link, Outlet } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../lib/useAuth'
import styles from './AppLayout.module.css'

// Structure commune des pages privées : en-tête de l'appli et contenu centré.
export default function AppLayout() {
  const { session } = useAuth()

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.brand}>CookingPlan</Link>

          <div className={styles.user}>
            <span className={styles.email}>{session?.user.email}</span>
            <button
              type="button" className={styles.logout}
              onClick={() => supabase.auth.signOut()}
            >
              Se déconnecter
            </button>
          </div>
        </div>
      </header>

      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  )
}