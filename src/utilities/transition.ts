export { transition }

import { create } from '@stylexjs/stylex'
import { transitionTimingFunction } from '../tokens/transition-timing-function.stylex'

const { transition } = create({
  transition: {
    transitionDuration: '150ms',
    transitionProperty:
      'color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, translate, scale, rotate, filter, -webkit-backdrop-filter, backdrop-filter, display, content-visibility, overlay, pointer-events',
    transitionTimingFunction: transitionTimingFunction.easeInOut,
  },
})

//
