import { REQUEST_GUIDANCE, REQUEST_SERVICES } from '../config/content'
import { LINKS } from '../config/links'
import { PageHeader } from '../components/ui/PageHeader'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'

export function Request() {
  return (
    <div className="request-page">
      <PageHeader
        title="Request a free bundle"
        subtitle="Tell us who it’s for and what you’re celebrating. It’s free, and we deliver around the Atlanta area."
      />

      <section className="before" aria-labelledby="before-heading">
        <div className="section-container-wide before-inner">
          <div>
            <h2 id="before-heading">Before you fill it in</h2>
            <ul>
              <li>{REQUEST_GUIDANCE.timing}</li>
              <li>{REQUEST_GUIDANCE.signIn}</li>
              <li>
                One form covers up to three people. For more, or for a whole shelter, email{' '}
                <a className="text-link" href={LINKS.contactEmail}>{LINKS.generalEmail}</a>
              </li>
            </ul>
            <Button as="a" href="#request-form" size="lg">Go to the form</Button>
          </div>
          <div className="occasions">
            <h3>What you can ask for</h3>
            <dl>
              {REQUEST_SERVICES.map((service) => (
                <div key={service.title}>
                  <dt>{service.title}</dt>
                  <dd>{service.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="request-form" className="form-section" aria-labelledby="request-form-heading">
        <div className="section-container-wide form-inner">
          <div>
            <h2 id="request-form-heading">The request form</h2>
            <p>This is a Google Form, so your answers aren’t stored on this website. If it doesn’t load here, open it in a new tab.</p>
            <Button as="a" href={LINKS.bundleRequestForm} target="_blank" rel="noopener noreferrer" variant="outline">
              Open the form <Icon name="external" size={16} />
            </Button>
          </div>
          <iframe src={LINKS.bundleRequestEmbed} title="Birthday Bundles Information Form" loading="lazy" />
        </div>
      </section>
    </div>
  )
}
