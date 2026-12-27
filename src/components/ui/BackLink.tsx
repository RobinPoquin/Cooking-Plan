import { Link } from 'react-router-dom'
import styles from './BackLink.module.css'

type BackLinkProps = {
  to: string
  children: string
}

// Lien de retour discret affiché en haut des pages secondaires.
export default function BackLink({ to, children }: BackLinkProps) {
  return (
    <Link to={to} className={styles.link}>← {children}</Link>
  )
}