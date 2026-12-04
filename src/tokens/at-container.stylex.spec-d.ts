describe('atContainer', () => {
  it('matches snapshot', () => {
    expectTypeOf(atContainer).toEqualTypeOf<AtContainer>()
  })
})

import { atContainer } from '#/tokens/at-container.stylex'
import type { AtContainer } from '#/tokens/at-container.stylex'
import { describe } from 'vitest'
import { expectTypeOf } from 'vitest'
import { it } from 'vitest'
//
