import { useSyncExternalStore } from 'react'
import { appendUtmToUrl } from '../utils/utm'

const subscribe = () => () => {}

/**
 * Returns a function that adds the visitor's UTM tags to an outbound link.
 * Tags are added after hydration, because the prerendered HTML has none.
 */
export function useTrackedUrl(): (url: string) => string {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)
  return hydrated ? appendUtmToUrl : (url) => url
}
