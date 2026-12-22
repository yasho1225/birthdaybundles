import { PRESS, UPDATES } from '../../config/content'
import { IMAGES, PLACEHOLDER_IMAGES } from '../../config/images'
import { Icon } from '../ui/Icon'
import { OptimizedImage } from '../ui/OptimizedImage'

export function PressStrip() {
  return (
    <section className="news" aria-labelledby="press-heading">
      <div className="section-container-wide news-inner">
        <div>
          <h2 id="press-heading">Featured in</h2>
          <ul className="news-press">
            {PRESS.map((article) => (
              <li key={article.href}>
                <a href={article.href} target="_blank" rel="noopener noreferrer" className="focus-ring">
                  <span>{article.outlet} <Icon name="external" size={15} /></span>
                  <strong>{article.title}</strong>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="news-side">
          <OptimizedImage
            src={IMAGES.press}
            fallback={PLACEHOLDER_IMAGES.mission}
            alt="A camera operator filming two people baking in a home kitchen"
            sizes="(min-width: 900px) 36vw, 100vw"
          />
          <h3>Lately</h3>
          <ul>
            {UPDATES.map((update) => <li key={update}>{update}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
