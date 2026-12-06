import { useState } from 'react'
import { usePreferencias } from '../../contextos/contextoPreferencias'
import type { ItemGaleria } from '../../datos/galeria'

export function TarjetaGaleria({ item }: { item: ItemGaleria }) {
  const { idioma, t } = usePreferencias()
  const [imagenFallida, setImagenFallida] = useState(false)

  const imagen = imagenFallida
    ? `https://picsum.photos/seed/${item.id}/900/700`
    : item.imagen

  return (
    <figure className="tarjeta-galeria">
      <div className="tarjeta-galeria__marco">
        <img
          className="tarjeta-galeria__imagen"
          src={imagen}
          alt={item.titulo[idioma]}
          loading="lazy"
          onError={() => setImagenFallida(true)}
        />
      </div>
      <figcaption className="tarjeta-galeria__contenido">
        <h3>{item.titulo[idioma]}</h3>
        <p>{item.descripcion[idioma]}</p>
        <h4>{t('galeria.caracteristicas')}</h4>
        <ul className="tarjeta-galeria__lista">
          {item.caracteristicas[idioma].map((caracteristica) => (
            <li key={caracteristica}>{caracteristica}</li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}
