import { usePreferencias } from '../../contextos/contextoPreferencias'
import type { Idioma } from '../../contextos/contextoPreferencias'

const IDIOMAS: { valor: Idioma; etiqueta: string }[] = [
  { valor: 'es', etiqueta: 'Español' },
  { valor: 'en', etiqueta: 'English' },
]

export function SelectorIdioma() {
  const { idioma, cambiarIdioma, t } = usePreferencias()

  return (
    <div
      className="selector-grupo selector-grupo--idioma"
      role="group"
      aria-label={t('a11y.grupoIdioma')}
    >
      {IDIOMAS.map(({ valor, etiqueta }) => {
        const activo = idioma === valor
        return (
          <button
            key={valor}
            type="button"
            className={
              activo
                ? 'selector-grupo__opcion selector-grupo__opcion--activa'
                : 'selector-grupo__opcion'
            }
            aria-pressed={activo}
            onClick={() => cambiarIdioma(valor)}
          >
            {etiqueta}
          </button>
        )
      })}
    </div>
  )
}
