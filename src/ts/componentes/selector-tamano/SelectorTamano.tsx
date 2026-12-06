import { usePreferencias } from '../../contextos/contextoPreferencias'
import type { TamanoFuente } from '../../contextos/contextoPreferencias'
import type { ClaveTraduccion } from '../../i18n/traducciones'

const OPCIONES: {
  valor: TamanoFuente
  clave: ClaveTraduccion
  muestra: string
}[] = [
  { valor: 'pequeno', clave: 'tamano.pequeno', muestra: 'A' },
  { valor: 'medio', clave: 'tamano.medio', muestra: 'A' },
  { valor: 'normal', clave: 'tamano.normal', muestra: 'A' },
  { valor: 'grande', clave: 'tamano.grande', muestra: 'A' },
  { valor: 'extragrande', clave: 'tamano.extragrande', muestra: 'A' },
]

export function SelectorTamano() {
  const { tamanoFuente, cambiarTamanoFuente, t } = usePreferencias()

  return (
    <div
      className="selector-grupo selector-grupo--tamano"
      role="group"
      aria-label={t('a11y.grupoTamano')}
    >
      {OPCIONES.map(({ valor, clave, muestra }) => {
        const activo = tamanoFuente === valor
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
            onClick={() => cambiarTamanoFuente(valor)}
            title={t(clave)}
          >
            <span className={`selector-grupo__muestra selector-grupo__muestra--${valor}`}>
              {muestra}
            </span>
            <span className="selector-grupo__etiqueta">{t(clave)}</span>
          </button>
        )
      })}
    </div>
  )
}
