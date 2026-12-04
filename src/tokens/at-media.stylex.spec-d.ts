test('atMedia', () => {
  expectTypeOf(atMedia).toEqualTypeOf<AtMedia>()
})

import { atMedia } from '#/tokens/at-media.stylex'
import type { AtMedia } from '#/tokens/at-media.stylex'
import { expectTypeOf } from 'vitest'
import { test } from 'vitest'
//
