export { boxShadow }
export { boxShadowProps }

declare const boxShadowProps: {
  readonly color: unique symbol
  readonly insetColor: unique symbol
  readonly ringWidth: unique symbol
  readonly ringColor: unique symbol
  readonly insetRingWidth: unique symbol
  readonly insetRingColor: unique symbol
}

type Props = {
  [Key in keyof typeof boxShadowProps]: CustomProperty<`boxShadowProps.${Key}`>
}

const props: Props = {
  color: '--sw-box-shadow-color',
  insetColor: '--sw-box-shadow-inset-color',
  ringWidth: '--sw-box-shadow-ring-width',
  ringColor: '--sw-box-shadow-ring-color',
  insetRingWidth: '--sw-box-shadow-inset-ring-width',
  insetRingColor: '--sw-box-shadow-inset-ring-color',
} as Props

const boxShadow = defineConsts({
  '2xs': `0 1px var(${props.color}, rgb(0 0 0 / 0.05))`,
  xs: `0 1px 2px 0 var(${props.color}, rgb(0 0 0 / 0.05))`,
  sm: `0 1px 3px 0 var(${props.color}, rgb(0 0 0 / 0.1)), 0 1px 2px -1px var(${props.color}, rgb(0 0 0 / 0.1))`,
  md: `0 4px 6px -1px var(${props.color}, rgb(0 0 0 / 0.1)), 0 2px 4px -2px var(${props.color}, rgb(0 0 0 / 0.1))`,
  lg: `0 10px 15px -3px var(${props.color}, rgb(0 0 0 / 0.1)), 0 4px 6px -4px var(${props.color}, rgb(0 0 0 / 0.1))`,
  xl: `0 20px 25px -5px var(${props.color}, rgb(0 0 0 / 0.1)), 0 8px 10px -6px var(${props.color}, rgb(0 0 0 / 0.1))`,
  '2xl': `0 25px 50px -12px var(${props.color}, rgb(0 0 0 / 0.25))`,

  'inset-2xs': `inset 0 1px var(${props.insetColor}, rgb(0 0 0 / 0.05))`,
  'inset-xs': `inset 0 1px 1px var(${props.insetColor}, rgb(0 0 0 / 0.05))`,
  'inset-sm': `inset 0 2px 4px var(${props.insetColor}, rgb(0 0 0 / 0.05))`,

  ring: `0 0 0 var(${props.ringWidth}, 1px) var(${props.ringColor}, currentcolor)`,

  'inset-ring': `inset 0 0 0 var(${props.insetRingWidth}, 1px) var(${props.insetRingColor}, currentcolor)`,
} as const)

import type { CustomProperty } from '../shared/custom-property'
import { defineConsts } from '@stylexjs/stylex'
//
