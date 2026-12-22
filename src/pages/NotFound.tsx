import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'

export function NotFound() {
  return (
    <PageHeader title="That page isn’t here" subtitle="The link may be old, or there’s a typo in the address.">
      <Button as={Link} to="/" size="lg">Go to the homepage</Button>
    </PageHeader>
  )
}
