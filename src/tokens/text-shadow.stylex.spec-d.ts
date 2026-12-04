test('textShadowProps', () => {
  expectTypeOf<typeof textShadowProps>().toExtend<Record<string, symbol>>()
})

import { expectTypeOf } from 'vitest'
import { test } from 'vitest'
import type { textShadowProps } from '#/tokens/text-shadow.stylex'
//
