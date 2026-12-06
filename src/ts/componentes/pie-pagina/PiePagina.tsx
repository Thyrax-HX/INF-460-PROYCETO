import { usePreferencias } from '../../contextos/contextoPreferencias'
import { RUTAS } from '../../navegacion/rutas'
import type { Ruta } from '../../navegacion/rutas'

type Props = {
  navegar: (ruta: Ruta) => void
}

export function PiePagina({ navegar }: Props) {
  const { t } = usePreferencias()

  return (
    <footer className="pie-pagina">
      <div className="pie-pagina__contenido">
        <div className="pie-pagina__marca">
          <strong className="pie-pagina__logo">HexaMobile</strong>
          <p>{t('footer.descripcion')}</p>
        </div>

        <nav
          className="pie-pagina__columna"
          aria-label={t('a11y.navPrincipal')}
        >
          <h3>{t('footer.enlaces')}</h3>
          <ul>
            {RUTAS.map(({ id, etiqueta }) => (
              <li key={id}>
                <a
                  href={`#/${id}`}
                  onClick={(evento) => {
                    evento.preventDefault()
                    navegar(id)
                  }}
                >
                  {t(etiqueta)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="pie-pagina__columna">
          <h3>{t('footer.contacto')}</h3>
          <ul>
            <li>hola@hexamobile.mx</li>
            <li>+52 55 1234 5678</li>
            <li>Av. Tecnología 123, CDMX</li>
          </ul>
        </div>
      </div>

      <div className="pie-pagina__legal">
        <p>{t('footer.derechos')}</p>
        <p>{t('footer.hecho')}</p>
      </div>
    </footer>
  )
}
