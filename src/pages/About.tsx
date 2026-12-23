import { ABOUT_VALUES, CONTACT_INFO, FOUNDER_STORY, GALLERY_IMAGES, ORIGIN_STORY, SITE, TEAM_MEMBERS } from '../config/content'
import { PageHeader } from '../components/ui/PageHeader'
import { OptimizedImage } from '../components/ui/OptimizedImage'
import { Icon } from '../components/ui/Icon'

/** Stops "501(c)(3)" from splitting across two lines. */
function keepTogether(text: string) {
  const term = '501(c)(3)'
  const [before, after] = text.split(term)
  return after === undefined ? text : <>{before}<span className="whitespace-nowrap">{term}</span>{after}</>
}

export function About(){return <div className="about-page">
  <PageHeader eyebrow="Our mission" title={SITE.mission} subtitle={SITE.missionDetail} />
  <section className="origin-story" aria-labelledby="origin-story-heading"><div className="section-container-wide origin-layout"><div className="origin-quote"><p>Our story</p><h2 id="origin-story-heading">{FOUNDER_STORY.heading}</h2><figure><OptimizedImage src={TEAM_MEMBERS[0].src} fallback={TEAM_MEMBERS[0].fallback} alt={`Portrait of ${TEAM_MEMBERS[0].name}`} sizes="(min-width: 900px) 30vw, 100vw"/><figcaption><strong>{TEAM_MEMBERS[0].name}</strong><span>{TEAM_MEMBERS[0].role}</span></figcaption></figure><p className="origin-charity-id">EIN {CONTACT_INFO.charityId}</p></div><ol>{ORIGIN_STORY.map((chapter,index)=><li key={chapter.title}><span>{String(index+1).padStart(2,'0')}</span><div><h3>{chapter.title}</h3><p>{keepTogether(chapter.body)}</p></div></li>)}</ol></div></section>
  <section className="values-ribbon" aria-labelledby="values-ribbon-heading"><div className="section-container-wide"><h2 id="values-ribbon-heading">What we believe</h2><div>{ABOUT_VALUES.map(value=><article key={value.title}><Icon name={value.icon} size={32}/><h3>{value.title}</h3><p>{value.description}</p></article>)}</div></div></section>
  <section className="team-editorial" aria-labelledby="team-editorial-heading"><div className="section-container-wide"><p className="chapter-kicker">Our team</p><h2 id="team-editorial-heading">The people behind the boxes.</h2><div className="team-editorial-grid">{TEAM_MEMBERS.map((member,index)=><article key={member.name} className={`team-member-${index+1}`}><OptimizedImage src={member.src} fallback={member.fallback} alt={`Portrait of ${member.name}`} sizes="(min-width: 900px) 33vw, (min-width: 560px) 50vw, 100vw"/><div><h3>{member.name}</h3><p className="team-role">{member.role}</p></div></article>)}</div></div></section>
  <section className="about-gallery" aria-labelledby="about-gallery-heading"><div className="section-container-wide"><p>Memories made together</p><h2 id="about-gallery-heading">A celebration looks different every time.</h2><div className="about-gallery-grid">{GALLERY_IMAGES.map((image,index)=><figure key={image.src} className={`gallery-shot gallery-shot-${index+1}`}><OptimizedImage src={image.src} fallback={image.fallback} alt={image.alt} sizes="(min-width: 900px) 58vw, (min-width: 560px) 50vw, 100vw"/><figcaption>{image.caption}</figcaption></figure>)}</div></div></section>
</div>}
