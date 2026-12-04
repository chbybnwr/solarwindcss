test('atContainer', () => {
  expectTypeOf(atContainer).toEqualTypeOf<AtContainer>()
})

import { atContainer } from '#/tokens/at-container.stylex'
import type { AtContainer } from '#/tokens/at-container.stylex'
import { expectTypeOf } from 'vitest'
import { test } from 'vitest'
//
