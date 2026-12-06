import { usePreferencias } from '../../contextos/contextoPreferencias'

export function Nosotros() {
  const { t } = usePreferencias()

  return (
    <div className="pagina">
      <header className="pagina__encabezado">
        <h1>{t('nosotros.titulo')}</h1>
        <p>{t('nosotros.descripcion')}</p>
      </header>

      <section className="seccion">
        <h2>{t('nosotros.historia')}</h2>
        <p className="texto-largo">{t('nosotros.historiaTexto')}</p>
      </section>

      <section className="estadisticas">
        <div>
          <strong>+10</strong>
          <span>{t('nosotros.statsAnios')}</span>
        </div>
        <div>
          <strong>+25 mil</strong>
          <span>{t('nosotros.statsClientes')}</span>
        </div>
        <div>
          <strong>+40</strong>
          <span>{t('nosotros.statsModelos')}</span>
        </div>
        <div>
          <strong>4.9/5</strong>
          <span>{t('nosotros.statsValoracion')}</span>
        </div>
      </section>

      <section className="seccion">
        <h2>{t('nosotros.define')}</h2>
        <div className="valores">
          <article>
            <h3>{t('nosotros.confianza')}</h3>
            <p>{t('nosotros.confianzaDesc')}</p>
          </article>
          <article>
            <h3>{t('nosotros.asesoria')}</h3>
            <p>{t('nosotros.asesoriaDesc')}</p>
          </article>
          <article>
            <h3>{t('nosotros.cercania')}</h3>
            <p>{t('nosotros.cercaniaDesc')}</p>
          </article>
        </div>
      </section>
    </div>
  )
}
