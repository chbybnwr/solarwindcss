export { textShadow }
export { textShadowProps }

declare const textShadowProps: {
  readonly color: unique symbol
}

type Props = {
  [
    Key in keyof typeof textShadowProps
  ]: CustomProperty<`textShadowProps.${Key}`>
}

const props: Props = {
  color: '--sw-text-shadow-color',
} as Props

const textShadow = defineConsts({
  '2xs': `0px 1px 0px var(${props.color}, rgb(0 0 0 / 0.15))`,
  xs: `0px 1px 1px var(${props.color}, rgb(0 0 0 / 0.2))`,
  sm: `0px 1px 0px var(${props.color}, rgb(0 0 0 / 0.075)), 0px 1px 1px var(${props.color}, rgb(0 0 0 / 0.075)), 0px 2px 2px var(${props.color}, rgb(0 0 0 / 0.075))`,
  md: `0px 1px 1px var(${props.color}, rgb(0 0 0 / 0.1)), 0px 1px 2px var(${props.color}, rgb(0 0 0 / 0.1)), 0px 2px 4px var(${props.color}, rgb(0 0 0 / 0.1))`,
  lg: `0px 1px 2px var(${props.color}, rgb(0 0 0 / 0.1)), 0px 3px 2px var(${props.color}, rgb(0 0 0 / 0.1)), 0px 4px 8px var(${props.color}, rgb(0 0 0 / 0.1))`,
} as const)

import type { CustomProperty } from '../shared/custom-property'
import { defineConsts } from '@stylexjs/stylex'
//
