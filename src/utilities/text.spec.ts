describe('text', () => {
  it('matches snapshot', () => {
    expect(text).toMatchSnapshot()
  })
})

import { describe } from 'vitest'
import { expect } from 'vitest'
import { it } from 'vitest'
import { text } from '#/utilities/text'
//
