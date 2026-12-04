describe('boxShadow', () => {
  it('matches snapshot', () => {
    expectTypeOf<typeof textShadowProps>().toExtend<Record<string, symbol>>()
  })
})

import { describe } from 'vitest'
import { expectTypeOf } from 'vitest'
import { it } from 'vitest'
import type { textShadowProps } from '#/tokens/text-shadow.stylex'
//
