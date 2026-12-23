import { PRESS } from '../../config/content'
import { IMAGES, PLACEHOLDER_IMAGES } from '../../config/images'
import { Icon } from '../ui/Icon'
import { OptimizedImage } from '../ui/OptimizedImage'

export function PressStrip() {
  return (
    <section className="press-strip" aria-labelledby="press-heading">
      <div className="section-container-wide press-layout">
        <OptimizedImage
          src={IMAGES.press}
          fallback={PLACEHOLDER_IMAGES.mission}
          alt="A camera operator filming two people baking in a home kitchen"
          sizes="(min-width: 900px) 33vw, 100vw"
        />
        <div>
          <h2 id="press-heading">Featured in</h2>
          <ul className="press-links">
            {PRESS.map((article) => (
              <li key={article.href}>
                <a href={article.href} target="_blank" rel="noopener noreferrer" className="focus-ring">
                  <strong>{article.outlet} <Icon name="external" size={16} /></strong>
                  <span>{article.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
