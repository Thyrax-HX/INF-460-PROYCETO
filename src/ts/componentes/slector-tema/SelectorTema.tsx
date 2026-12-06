import { usePreferencias } from '../../contextos/contextoPreferencias'
import { TEMAS_DISPONIBLES, useTema } from '../../contextos/contextoTema'

export function SelectorTema() {
  const { tema, cambiarTema } = useTema()
  const { t } = usePreferencias()

  return (
    <div
      className="selector-tema"
      role="group"
      aria-label={t('a11y.grupoTema')}
    >
      {TEMAS_DISPONIBLES.map(({ valor, clave }) => {
        const activo = tema === valor
        return (
          <button
            key={valor}
            type="button"
            className={
              activo
                ? 'selector-tema__opcion selector-tema__opcion--activa'
                : 'selector-tema__opcion'
            }
            aria-pressed={activo}
            onClick={() => cambiarTema(valor)}
          >
            <span
              className={`selector-tema__muestra selector-tema__muestra--${valor}`}
              aria-hidden="true"
            />
            <span>{t(clave)}</span>
          </button>
        )
      })}
    </div>
  )
}
