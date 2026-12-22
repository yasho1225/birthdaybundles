import { CONTACT_INFO, FOUNDER_STORY, GALLERY_IMAGES, ORIGIN_STORY, SITE, TEAM_MEMBERS } from '../config/content'
import { IMAGES, PLACEHOLDER_IMAGES } from '../config/images'
import { PageHeader } from '../components/ui/PageHeader'
import { OptimizedImage } from '../components/ui/OptimizedImage'

export function About() {
  return (
    <div className="about-page">
      <PageHeader title={SITE.mission} subtitle={SITE.missionDetail} />

      <section className="story" aria-labelledby="story-heading">
        <div className="section-container-wide story-inner">
          <figure>
            <OptimizedImage src={IMAGES.hero.main} fallback={PLACEHOLDER_IMAGES.hero} alt="A homemade red velvet cake with cream frosting on a wooden cake stand" sizes="(min-width: 900px) 33vw, 100vw" />
            <figcaption>One of our red velvet cakes</figcaption>
          </figure>
          <div className="story-text">
            <h2 id="story-heading">{FOUNDER_STORY.heading}</h2>
            {ORIGIN_STORY.map((chapter) => (
              <div key={chapter.title}>
                <h3>{chapter.title}</h3>
                <p>{chapter.body}</p>
              </div>
            ))}
            <p className="story-ein">EIN {CONTACT_INFO.charityId}</p>
          </div>
        </div>
      </section>

      <section className="team" aria-labelledby="team-heading">
        <div className="section-container-wide">
          <h2 id="team-heading">Who runs it</h2>
          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.name}>
                <OptimizedImage src={member.src} fallback={member.fallback} alt={`Portrait of ${member.name}`} sizes="(min-width: 700px) 33vw, 100vw" />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="kitchen" aria-labelledby="kitchen-heading">
        <div className="section-container-wide">
          <h2 id="kitchen-heading">Baked, boxed and out the door</h2>
          <div className="kitchen-grid">
            {GALLERY_IMAGES.map((image) => (
              <figure key={image.src}>
                <OptimizedImage src={image.src} fallback={image.fallback} alt={image.alt} sizes="(min-width: 900px) 50vw, 100vw" />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
