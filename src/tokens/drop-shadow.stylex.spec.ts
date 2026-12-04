describe('dropShadow', () => {
  it('matches snapshot', () => {
    expect(dropShadow).toMatchSnapshot()
  })
})

import { describe } from 'vitest'
import { dropShadow } from '#/tokens/drop-shadow.stylex'
import { expect } from 'vitest'
import { it } from 'vitest'
//
