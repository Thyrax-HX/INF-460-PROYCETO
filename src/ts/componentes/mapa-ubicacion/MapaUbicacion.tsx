import { usePreferencias } from '../../contextos/contextoPreferencias'

const URL_MAPA =
  'https://www.openstreetmap.org/export/embed.html?bbox=-99.2050%2C19.3900%2C-99.1050%2C19.4600&layer=mapnik&marker=19.4326%2C-99.1332'

const URL_EXTERNA =
  'https://www.openstreetmap.org/?mlat=19.4326&mlon=-99.1332#map=14/19.4326/-99.1332'

export function MapaUbicacion() {
  const { t } = usePreferencias()

  return (
    <section className="mapa" aria-label={t('a11y.mapa')}>
      <div className="mapa__texto">
        <h2>{t('contacto.mapa')}</h2>
        <p>{t('contacto.mapaDesc')}</p>
        <a
          className="boton boton--secundario"
          href={URL_EXTERNA}
          target="_blank"
          rel="noreferrer noopener"
        >
          {t('contacto.verMapa')}
        </a>
      </div>
      <div className="mapa__marco">
        <iframe
          title={t('contacto.mapa')}
          src={URL_MAPA}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}
