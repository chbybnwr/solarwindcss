describe('CSSProperties', () => {
  it('is valid', () => {
    expectTypeOf<keyof CSSProperties>().toExtend<
      keyof CommonProperties | keyof CustomProperties
    >()
    expectTypeOf<CSSProperties>().toExtend<CommonProperties>()
  })
})

import type { Properties as CommonProperties } from 'csstype'
import type { CSSProperties } from './types'
import type { CustomProperties } from './types'
import { describe } from 'vitest'
import { expectTypeOf } from 'vitest'
import { it } from 'vitest'
//
