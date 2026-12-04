describe('boxShadow', () => {
  it('matches snapshot', () => {
    expectTypeOf<typeof boxShadowProps>().toExtend<Record<string, symbol>>()
  })
})

import type { boxShadowProps } from '#/tokens/box-shadow.stylex'
import { describe } from 'vitest'
import { expectTypeOf } from 'vitest'
import { it } from 'vitest'
//
