describe('dropShadow', () => {
  it('matches snapshot', () => {
    expectTypeOf<typeof dropShadowProps>().toExtend<Record<string, symbol>>()
  })
})

import { describe } from 'vitest'
import type { dropShadowProps } from '#/tokens/drop-shadow.stylex'
import { expectTypeOf } from 'vitest'
import { it } from 'vitest'
//
