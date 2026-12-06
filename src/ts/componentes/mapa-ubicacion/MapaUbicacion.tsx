import { usePreferencias } from '../../contextos/contextoPreferencias'

const URL_MAPA =
  'https://www.openstreetmap.org/export/embed.html?bbox=-65.7750%2C-19.6050%2C-65.7300%2C-19.5750&layer=mapnik&marker=-19.5890%2C-65.7540'

const URL_EXTERNA =
  'https://www.openstreetmap.org/?mlat=-19.5890&mlon=-65.7540#map=16/-19.5890/-65.7540'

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
