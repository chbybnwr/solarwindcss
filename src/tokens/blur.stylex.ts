export { blur }

const blur = defineConsts({
  '2xl': 'blur(40px)',
  '3xl': 'blur(64px)',
  lg: 'blur(16px)',
  md: 'blur(12px)',
  sm: 'blur(8px)',
  xl: 'blur(24px)',
  xs: 'blur(4px)',
} as const)

import { defineConsts } from '@stylexjs/stylex'
//
