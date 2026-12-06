export function Nosotros() {
  return (
    <div className="pagina">
      <header className="pagina__encabezado">
        <h1>Nosotros</h1>
        <p>
          Somos una tienda especializada en la venta de celulares, comprometida
          con ofrecer tecnología de calidad y un servicio cercano.
        </p>
      </header>

      <section className="seccion">
        <h2>Nuestra historia</h2>
        <p className="texto-largo">
          HexaMobile nació con la idea de acercar los mejores equipos a todas
          las personas. Desde nuestros inicios hemos acompañado a miles de
          clientes en la elección de su próximo celular, siempre con asesoría
          honesta, precios justos y garantía en cada compra.
        </p>
      </section>

      <section className="estadisticas">
        <div>
          <strong>+10</strong>
          <span>años de experiencia</span>
        </div>
        <div>
          <strong>+25 mil</strong>
          <span>clientes satisfechos</span>
        </div>
        <div>
          <strong>+40</strong>
          <span>modelos disponibles</span>
        </div>
        <div>
          <strong>4.9/5</strong>
          <span>valoración promedio</span>
        </div>
      </section>

      <section className="seccion">
        <h2>Lo que nos define</h2>
        <div className="valores">
          <article>
            <h3>Confianza</h3>
            <p>Equipos originales con garantía oficial en cada compra.</p>
          </article>
          <article>
            <h3>Asesoría</h3>
            <p>Te ayudamos a elegir el celular que mejor se adapta a ti.</p>
          </article>
          <article>
            <h3>Cercanía</h3>
            <p>Atención personalizada antes, durante y después de tu compra.</p>
          </article>
        </div>
      </section>
    </div>
  )
}
