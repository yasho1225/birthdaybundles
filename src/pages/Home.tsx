import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { FOUNDER_STORY, HOW_IT_WORKS, IMPACT_STATS, SITE, TEAM_MEMBERS, VOLUNTEER_ROLES } from '../config/content'
import { LINKS } from '../config/links'
import { IMAGES } from '../config/images'
import { useTrackedUrl } from '../hooks/useTrackedUrl'
import { useGSAP, gsap } from '../motion/gsap'
import { HeroExperience } from '../components/sections/HeroExperience'
import { BundleAssembly } from '../components/sections/BundleAssembly'
import { PressStrip } from '../components/sections/PressStrip'
import { EditorialCarousel } from '../components/bits/EditorialCarousel'
import { CountUp } from '../components/bits/CountUp'
import { SpotlightCard } from '../components/bits/SpotlightCard'
import { Magnetic } from '../components/bits/Magnetic'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { OptimizedImage } from '../components/ui/OptimizedImage'

const founder = TEAM_MEMBERS[0]

export function Home() {
  const trackedUrl = useTrackedUrl()
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const mm = gsap.matchMedia()

    gsap.from('.proof-statement > *', { y: 28, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.proof-bridge', start: 'top 72%' } })
    gsap.from('.proof-stat', { y: 34, opacity: 0, scale: 0.96, duration: 0.65, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: '.proof-grid', start: 'top 82%' } })
    gsap.from('.action-route', { y: 42, opacity: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.choose-part', start: 'top 72%' } })

    mm.add('(min-width: 900px)', () => {
      gsap.from('.process-rail-fill', { scaleX: 0, transformOrigin: 'left center', ease: 'none', scrollTrigger: { trigger: '.delivery-path', start: 'top 70%', end: 'bottom 70%', scrub: 0.7 } })
      gsap.from('.process-card', { y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: '.process-accordion', start: 'top 78%' } })
      gsap.fromTo('.outcome-image img', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.human-outcome', start: 'top bottom', end: 'bottom top', scrub: 0.8 } })
      gsap.from('.outcome-image', { clipPath: 'inset(7% 8% 12% 8% round 2rem)', duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.human-outcome', start: 'top 76%' } })
      gsap.to('.outcome-caption', { yPercent: -20, ease: 'none', scrollTrigger: { trigger: '.human-outcome', start: 'top bottom', end: 'bottom top', scrub: 1 } })
    })

    mm.add('(max-width: 899px)', () => {
      gsap.from('.delivery-heading > *', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.delivery-heading', start: 'top 82%' },
      })

      gsap.fromTo('.process-mobile-progress',
        { scaleY: 0 },
        { scaleY: 1, transformOrigin: 'top center', ease: 'none', scrollTrigger: { trigger: '.process-accordion', start: 'top 76%', end: 'bottom 58%', scrub: 0.45 } },
      )

      gsap.utils.toArray<HTMLElement>('.process-card').forEach((card) => {
        gsap.fromTo(card,
          { y: 42, x: 10, opacity: 0.25, scale: 0.965 },
          { y: 0, x: 0, opacity: 1, scale: 1, ease: 'power2.out', scrollTrigger: { trigger: card, start: 'top 91%', end: 'top 61%', scrub: 0.55 } },
        )
      })

      gsap.from('.process-mobile-end', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.process-mobile-end', start: 'top 90%' },
      })
    })

    return () => mm.revert()
  }, { scope: root })

  return (
    <div ref={root} className="home-experience">
      <HeroExperience />

      <section className="proof-bridge" aria-labelledby="proof-heading">
        <div className="section-container-wide proof-layout">
          <div className="proof-statement">
            <p className="chapter-kicker">Our mission</p>
            <h2 id="proof-heading">No child’s birthday should go <em>unnoticed.</em></h2>
            <p>{SITE.missionDetail}</p>
          </div>
          <div className="proof-grid">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.label} className="proof-stat"><span><CountUp value={stat.value} /></span><p>{stat.label}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="founder-story" aria-labelledby="founder-heading">
        <div className="section-container-wide founder-layout">
          <figure>
            <OptimizedImage src={founder.src} fallback={founder.fallback} alt={`Portrait of ${founder.name}`} sizes="(min-width: 900px) 33vw, 100vw" />
            <figcaption><strong>{founder.name}</strong><span>{founder.role}</span></figcaption>
          </figure>
          <div>
            <p className="chapter-kicker">Our story</p>
            <h2 id="founder-heading">{FOUNDER_STORY.heading}</h2>
            <p>{FOUNDER_STORY.summary}</p>
            <Button as={Link} to="/about" variant="primary">Read our story <Icon name="arrow-right" size={17} /></Button>
          </div>
        </div>
      </section>

      <PressStrip />

      <BundleAssembly />

      <section className="human-outcome" aria-labelledby="outcome-heading">
        <div className="section-container-wide outcome-layout">
          <figure className="outcome-image">
            <OptimizedImage src={IMAGES.story} fallback="/images/placeholders/gallery-2.svg" alt="A homemade cake with cream frosting and red velvet crumbs in an open bakery box" />
            <figcaption className="outcome-caption">The box is the object. Feeling remembered is the outcome.</figcaption>
          </figure>
          <div className="outcome-copy">
            <p className="chapter-kicker">What the bundle really holds</p>
            <h2 id="outcome-heading">More than supplies. A memory.</h2>
            <p className="outcome-lead">The cake gets eaten. The balloons come down. The feeling of being celebrated stays.</p>
            <p className="community-update-label">Community updates</p>
            <EditorialCarousel />
          </div>
        </div>
      </section>

      <section className="delivery-path" aria-labelledby="delivery-heading">
        <div className="section-container-wide">
          <div className="delivery-heading">
            <p className="chapter-kicker">How joy gets there</p>
            <h2 id="delivery-heading">A clear path from a quiet need to a full celebration.</h2>
            <p>Every request is handled with care. Every bundle is prepared thoughtfully. Every delivery protects a family’s dignity.</p>
          </div>
          <div className="process-rail" aria-hidden="true"><span className="process-rail-fill" /></div>
          <div className="process-accordion">
            <span className="process-mobile-progress" aria-hidden="true" />
            {HOW_IT_WORKS.map((step, index) => (
              <article key={step.title} className="process-card">
                <span className="process-number">0{index + 1}</span>
                <Icon name={step.icon} size={34} />
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </article>
            ))}
          </div>
          <div className="process-mobile-end">
            <span><small>The next celebration can start here.</small><strong>Ready when you are.</strong></span>
            <Link to="/request">Start a request <Icon name="arrow-right" size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="choose-part" aria-labelledby="choose-heading">
        <div className="section-container-wide">
          <div className="choose-heading">
            <p className="chapter-kicker">Choose your part</p>
            <h2 id="choose-heading">There’s a place for every kind of care.</h2>
            <p>Request a free bundle for a child, support the supplies behind a delivery, or bring a little time to the work.</p>
          </div>
          <div className="action-routes">
            <SpotlightCard className="action-route action-sponsor">
              <span className="action-icon"><Icon name="gift" size={34} /></span>
              <h3>Start a bundle request.</h3>
              <p>Free birthday, holiday, milestone, and just-because deliveries are available in the Atlanta area.</p>
              <Magnetic><Button as={Link} to="/request" size="lg" variant="white">Request a free bundle <Icon name="arrow-right" size={18} /></Button></Magnetic>
            </SpotlightCard>
            <SpotlightCard className="action-route action-volunteer">
              <span className="action-icon"><Icon name="hand-heart" size={34} /></span>
              <h3>Bring your time, care, or cake.</h3>
              <p>{VOLUNTEER_ROLES[0].description}</p>
              <div className="action-links">
                <a href={trackedUrl(LINKS.volunteerForm)} target="_blank" rel="noreferrer">Volunteer with us <Icon name="external" size={16} /></a>
                <Link to="/donate">Support a birthday <Icon name="arrow-right" size={16} /></Link>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </div>
  )
}
