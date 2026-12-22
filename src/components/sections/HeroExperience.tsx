import { Link } from 'react-router-dom'
import { SITE } from '../../config/content'
import { IMAGES, PLACEHOLDER_IMAGES } from '../../config/images'
import { Button } from '../ui/Button'
import { OptimizedImage } from '../ui/OptimizedImage'

export function HeroExperience() {
  return (
    <section aria-labelledby="hero-heading" className="hero">
      <div className="hero-inner section-container-wide">
        <div className="hero-text">
          <h1 id="hero-heading">
            Make a birthday <span>feel <em>remembered.</em></span>
          </h1>
          <p>{SITE.heroSubtitle}</p>
          <div className="hero-cta">
            <Button as={Link} to="/request" size="lg" variant="accent">Request a free bundle</Button>
            <Link to="/donate" className="text-link">or support a birthday</Link>
          </div>
        </div>

        <figure className="hero-photos">
          <OptimizedImage
            src={IMAGES.hero.main}
            fallback={PLACEHOLDER_IMAGES.hero}
            alt="A homemade red velvet cake with cream frosting on a wooden cake stand"
            sizes="(min-width: 900px) 34vw, 80vw"
            loading="eager"
            fetchPriority="high"
          />
          <OptimizedImage
            src={IMAGES.hero.detail}
            fallback={PLACEHOLDER_IMAGES.hero}
            alt="Cupcakes, treat boxes and “Happy Easter” cards spread across a table"
            sizes="(min-width: 900px) 17vw, 40vw"
            loading="eager"
          />
          <figcaption>A red velvet cake, and an Easter bundle halfway through packing.</figcaption>
        </figure>
      </div>
    </section>
  )
}
