export { dropShadow }
export { dropShadowProps }

declare const dropShadowProps: {
  readonly color: unique symbol
}

type Props = {
  [
    Key in keyof typeof dropShadowProps
  ]: CustomProperty<`dropShadowProps.${Key}`>
}

const props: Props = {
  color: '--sw-drop-shadow-color',
} as Props

const dropShadow = defineConsts({
  xs: `drop-shadow(0 1px 1px var(${props.color}, rgb(0 0 0 / 0.05)))`,
  sm: `drop-shadow(0 1px 2px var(${props.color}, rgb(0 0 0 / 0.15)))`,
  md: `drop-shadow(0 3px 3px var(${props.color}, rgb(0 0 0 / 0.12)))`,
  lg: `drop-shadow(0 4px 4px var(${props.color}, rgb(0 0 0 / 0.15)))`,
  xl: `drop-shadow(0 9px 7px var(${props.color}, rgb(0 0 0 / 0.1)))`,
  '2xl': `drop-shadow(0 25px 25px var(${props.color}, rgb(0 0 0 / 0.15)))`,
} as const)

import type { CustomProperty } from '../shared/custom-property'
import { defineConsts } from '@stylexjs/stylex'
//
