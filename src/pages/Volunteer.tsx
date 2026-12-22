import { VOLUNTEER_FAQ, VOLUNTEER_ROLES } from '../config/content'
import { LINKS } from '../config/links'
import { IMAGES, PLACEHOLDER_IMAGES } from '../config/images'
import { useTrackedUrl } from '../hooks/useTrackedUrl'
import { PageHeader } from '../components/ui/PageHeader'
import { OptimizedImage } from '../components/ui/OptimizedImage'
import { Icon } from '../components/ui/Icon'
import { Button } from '../components/ui/Button'

export function Volunteer() {
  const trackedUrl = useTrackedUrl()
  const formUrl = trackedUrl(LINKS.volunteerForm)

  return (
    <div className="volunteer-page">
      <PageHeader
        title="Volunteer with us"
        subtitle="Bake, pack or deliver. You need to be at least 14, and only bakers need a kitchen."
      />

      <section className="roles" aria-labelledby="roles-heading">
        <div className="section-container-wide roles-inner">
          <OptimizedImage
            src={IMAGES.volunteer.packing}
            fallback={PLACEHOLDER_IMAGES.volunteer.packing}
            alt="Cake batter being whisked in a mixing bowl, surrounded by baking supplies"
            sizes="(min-width: 900px) 42vw, 100vw"
          />
          <div>
            <h2 id="roles-heading">Two ways to help</h2>
            {VOLUNTEER_ROLES.map((role) => (
              <div key={role.title} className="role">
                <h3>{role.title}</h3>
                <p>{role.description}</p>
              </div>
            ))}
            <Button as="a" href="#volunteer-form" size="lg">Go to the sign-up form</Button>
          </div>
        </div>
      </section>

      <section className="faq" aria-labelledby="faq-heading">
        <div className="section-container-wide faq-inner">
          <h2 id="faq-heading">Before you sign up</h2>
          <div>
            {VOLUNTEER_FAQ.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="volunteer-form" className="form-section" aria-labelledby="volunteer-form-heading">
        <div className="section-container-wide form-inner">
          <div>
            <h2 id="volunteer-form-heading">Sign up</h2>
            <p>This is a Google Form. If it doesn’t load here, open it in a new tab.</p>
            <Button as="a" href={formUrl} target="_blank" rel="noopener noreferrer" variant="outline">
              Open the form <Icon name="external" size={16} />
            </Button>
          </div>
          <iframe src={LINKS.volunteerFormEmbed} title="Birthday Bundles Volunteer Baker Form" loading="lazy" />
        </div>
      </section>
    </div>
  )
}
