test('dropShadowProps', () => {
  expectTypeOf<typeof dropShadowProps>().toExtend<Record<string, symbol>>()
})

import type { dropShadowProps } from '#/tokens/drop-shadow.stylex'
import { expectTypeOf } from 'vitest'
import { test } from 'vitest'
//
