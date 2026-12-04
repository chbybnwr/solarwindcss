test('width', () => {
  expectTypeOf(width).toEqualTypeOf<Width>()
})

import { expectTypeOf } from 'vitest'
import { test } from 'vitest'
import { width } from '#/tokens/width.stylex'
import type { Width } from '#/tokens/width.stylex'
//
