// Every way of moving between stages (rail, buttons, mini orb) goes through
// navigateTo: one smooth scroll. Passing through the hero plays the orb's glide
// on the way, because the glide follows the scroll position.
import { interview } from '../../content/portfolio'
import { scrollToTarget } from '../../lib/smoothScroll'

/** id of the wrapper around stages 02+ (above the fixed orb canvas) */
export const STAGES_ID = 'stages'

const introId = interview.stages[0].id

export function navigateTo(id: string) {
  scrollToTarget(id === introId ? 0 : `#${id}`)
}
