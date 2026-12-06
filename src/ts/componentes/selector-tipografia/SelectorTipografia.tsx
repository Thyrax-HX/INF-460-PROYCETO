import { usePreferencias } from '../../contextos/contextoPreferencias'
import type { Tipografia } from '../../contextos/contextoPreferencias'
import type { ClaveTraduccion } from '../../i18n/traducciones'

const OPCIONES: { valor: Tipografia; clave: ClaveTraduccion }[] = [
  { valor: 'sistema', clave: 'tipografia.sistema' },
  { valor: 'serif', clave: 'tipografia.serif' },
  { valor: 'mono', clave: 'tipografia.mono' },
  { valor: 'redondeada', clave: 'tipografia.redondeada' },
]

export function SelectorTipografia() {
  const { tipografia, cambiarTipografia, t } = usePreferencias()

  return (
    <div
      className="selector-grupo"
      role="group"
      aria-label={t('a11y.grupoTipografia')}
    >
      {OPCIONES.map(({ valor, clave }) => {
        const activo = tipografia === valor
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
            onClick={() => cambiarTipografia(valor)}
          >
            {t(clave)}
          </button>
        )
      })}
    </div>
  )
}
