import { LINKS } from '../config/links'
import { IMAGES, PLACEHOLDER_IMAGES } from '../config/images'
import { PageHeader } from '../components/ui/PageHeader'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { OptimizedImage } from '../components/ui/OptimizedImage'

export function Donate() {
  return (
    <div className="donate-page">
      <PageHeader
        title="Support a birthday"
        subtitle="Your gift pays for the flour, frosting, boxes and small presents that go into each bundle."
      />

      <section className="give" aria-labelledby="give-heading">
        <div className="section-container-wide give-inner">
          <div>
            <h2 id="give-heading">Where your money goes</h2>
            <dl>
              <div><dt>Baking</dt><dd>Ingredients for the cakes, cupcakes and cookies our volunteers make.</dd></div>
              <div><dt>Bundles</dt><dd>Boxes, cards, decorations, party supplies and a small gift.</dd></div>
            </dl>
            <Button as="a" href={LINKS.gofundme} target="_blank" rel="noopener noreferrer" size="lg">
              Give on GoFundMe <Icon name="external" size={17} />
            </Button>
            <p className="give-note">Birthday Bundles is a 501(c)(3) nonprofit, so donations are tax-deductible.</p>
          </div>
          <OptimizedImage
            src={IMAGES.donate}
            fallback={PLACEHOLDER_IMAGES.mission}
            alt="A box of twelve cupcakes with cream frosting and rainbow sprinkles"
            sizes="(min-width: 900px) 42vw, 100vw"
          />
        </div>
      </section>

      <section className="give-embed" aria-labelledby="give-embed-heading">
        <div className="section-container-wide give-embed-inner">
          <div>
            <h2 id="give-embed-heading">Our campaign</h2>
            <p>
              GoFundMe handles the payment, so we never see your card details. Nothing showing here?{' '}
              <a className="text-link" href={LINKS.gofundme} target="_blank" rel="noopener noreferrer">Open the campaign in a new tab</a>
            </p>
          </div>
          <div className="donate-gofundme-frame">
            <iframe src={LINKS.gofundme} title="Birthday Bundles GoFundMe campaign" loading="lazy" />
          </div>
        </div>
      </section>
    </div>
  )
}
