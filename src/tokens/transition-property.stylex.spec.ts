describe('transitionProperty', () => {
  it('matches snapshot', () => {
    expect(transitionProperty).toMatchSnapshot()
  })
})

import { describe } from 'vitest'
import { expect } from 'vitest'
import { it } from 'vitest'
import { transitionProperty } from '#/tokens/transition-property.stylex'
//
