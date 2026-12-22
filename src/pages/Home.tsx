import { Link } from 'react-router-dom'
import { FOUNDER_STORY, HOW_IT_WORKS, SITE, TEAM_MEMBERS } from '../config/content'
import { IMAGES, PLACEHOLDER_IMAGES } from '../config/images'
import { HeroExperience } from '../components/sections/HeroExperience'
import { PressStrip } from '../components/sections/PressStrip'
import { Button } from '../components/ui/Button'
import { OptimizedImage } from '../components/ui/OptimizedImage'

const founder = TEAM_MEMBERS[0]

export function Home() {
  return (
    <div className="home">
      <HeroExperience />

      <section className="mission" aria-labelledby="mission-heading">
        <div className="section-container-wide mission-inner">
          <h2 id="mission-heading">Our mission: {SITE.missionShort}</h2>
          <p>{SITE.missionDetail}</p>
        </div>

        <div className="section-container-wide founder" aria-labelledby="founder-heading">
          <figure>
            <OptimizedImage src={founder.src} fallback={founder.fallback} alt={`Portrait of ${founder.name}`} sizes="(min-width: 900px) 25vw, 60vw" />
            <figcaption>{founder.name}, founder</figcaption>
          </figure>
          <div>
            <h3 id="founder-heading">{FOUNDER_STORY.heading}</h3>
            <p>{FOUNDER_STORY.summary}</p>
            <p>{FOUNDER_STORY.reach}</p>
            <Link to="/about" className="text-link">Read our story</Link>
          </div>
        </div>
      </section>

      <section className="bundle" aria-labelledby="bundle-heading">
        <div className="section-container-wide">
          <h2 id="bundle-heading">What’s in a bundle</h2>
          <div className="bundle-grid">
            <figure className="bundle-cake">
              <OptimizedImage src={IMAGES.bundle.cake} fallback={PLACEHOLDER_IMAGES.mission} alt="Twelve chocolate cupcakes with swirled frosting in a white bakery box" sizes="(min-width: 900px) 58vw, 100vw" />
              <figcaption>
                <h3>Something homemade</h3>
                <p>A birthday cake or a box of cupcakes, baked by a volunteer.</p>
              </figcaption>
            </figure>
            <figure className="bundle-card">
              <OptimizedImage src={IMAGES.bundle.card} fallback={PLACEHOLDER_IMAGES.mission} alt="A volunteer at a table, writing a card by hand" sizes="(min-width: 900px) 40vw, 100vw" />
              <figcaption>
                <h3>A handwritten card</h3>
                <p>Every bundle gets one.</p>
              </figcaption>
            </figure>
            <div className="bundle-gift">
              <h3>A small gift</h3>
              <p>Picked for a birthday or a milestone.</p>
            </div>
            <div className="bundle-party">
              <h3>Decorations and party supplies</h3>
              <p>So it looks like a party, too.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="steps" aria-labelledby="steps-heading">
        <div className="section-container-wide steps-inner">
          <div>
            <h2 id="steps-heading">How to get one</h2>
            <p>Bundles are free. Please ask at least a week before the day you need it.</p>
            <Button as={Link} to="/request" size="lg">Request a free bundle</Button>
          </div>
          <ol>
            {HOW_IT_WORKS.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PressStrip />

      <section className="join" aria-labelledby="join-heading">
        <div className="section-container-wide join-inner">
          <h2 id="join-heading">Can you bake? Drive? Tape a box shut?</h2>
          <div>
            <p>We need volunteers aged 14 and up. No kitchen? You can still help pack boxes and deliver them.</p>
            <Button as={Link} to="/volunteer" size="lg" variant="white">Volunteer with us</Button>
            <p className="join-alt">Short on time? <Link to="/donate" className="text-link">Help pay for supplies</Link></p>
          </div>
        </div>
      </section>
    </div>
  )
}
