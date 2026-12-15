import { Link } from 'react-router-dom'

/** Enlaces a las páginas legales, para los pies de página. */
export default function LegalLinks({ className }: { readonly className?: string }) {
  return (
    <nav aria-label="Información legal" className={className}>
      <Link to="/privacidad">Política de privacidad</Link>
      <Link to="/terminos">Términos y condiciones</Link>
      <Link to="/cookies">Política de cookies</Link>
    </nav>
  )
}
