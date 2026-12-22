import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'

export function NotFound() {
  return (
    <PageHeader title="We can’t find that page." subtitle="It may have moved. The homepage is a good place to start again.">
      <Button as={Link} to="/" size="lg">Go to the homepage</Button>
    </PageHeader>
  )
}
