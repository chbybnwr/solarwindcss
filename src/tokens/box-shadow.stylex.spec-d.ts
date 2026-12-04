test('boxShadow', () => {
  expectTypeOf<typeof boxShadowProps>().toExtend<Record<string, symbol>>()
})

import type { boxShadowProps } from '#/tokens/box-shadow.stylex'
import { expectTypeOf } from 'vitest'
import { test } from 'vitest'
//
