import { Link } from 'react-router-dom'
import { LINKS } from '../config/links'
import { PageHeader } from '../components/ui/PageHeader'

const TOPICS = [
  { title: 'Shelters and partners', description: 'Plan a delivery for a shelter, or for more than three people.', email: LINKS.generalEmail },
  { title: 'Volunteering and baking', description: 'Ask about baking, packing or driving.', email: LINKS.volunteerEmail },
  { title: 'Sponsors and donated supplies', description: 'Sponsor us or donate supplies.', email: LINKS.sponsorEmail },
  { title: 'Anything else', description: 'Not sure where it fits? Send it here.', email: LINKS.generalEmail },
]

export function Contact() {
  return (
    <div className="contact-page">
      <PageHeader title="Talk to us" subtitle="Pick the closest topic and your email goes to the right person. We’re based in Alpharetta, GA." />

      <section className="topics" aria-labelledby="topics-heading">
        <div className="section-container-wide topics-inner">
          <div>
            <h2 id="topics-heading">What’s it about?</h2>
            <p>
              Need a bundle for one to three people? Skip the email and{' '}
              <Link to="/request" className="text-link">use the request form</Link>
            </p>
          </div>
          <ul>
            {TOPICS.map((topic) => (
              <li key={topic.title}>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
                <a href={`mailto:${topic.email}`} className="text-link">{topic.email}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="reach" aria-labelledby="reach-heading">
        <div className="section-container-wide reach-inner">
          <h2 id="reach-heading">Rather call or message?</h2>
          <p>
            <a href={LINKS.phone} className="text-link">470-840-5456</a>
            <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-link">@birthday.bundles.initiative</a>
          </p>
        </div>
      </section>
    </div>
  )
}
