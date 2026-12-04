describe('width', () => {
  it('matches snapshot', () => {
    expectTypeOf(width).toEqualTypeOf<Width>()
  })
})

import { describe } from 'vitest'
import { expectTypeOf } from 'vitest'
import { it } from 'vitest'
import { width } from '#/tokens/width.stylex'
import type { Width } from '#/tokens/width.stylex'
//
