describe('atMedia', () => {
  it('matches snapshot', () => {
    expectTypeOf(atMedia).toEqualTypeOf<AtMedia>()
  })
})

import { atMedia } from '#/tokens/at-media.stylex'
import type { AtMedia } from '#/tokens/at-media.stylex'
import { describe } from 'vitest'
import { expectTypeOf } from 'vitest'
import { it } from 'vitest'
//
