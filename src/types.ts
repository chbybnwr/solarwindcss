export type { CSSProperties }
export type { CustomProperties }

export const style: CSSProperties = {
  aspectRatio: '1 / 1',
  [boxShadowProps.color]: 'red',
  [textShadowProps.color]: 'red',
  [dropShadowProps.color]: 'red',
  [fontFamily.sans]: 'red',
}

interface CSSProperties extends CustomProperties {
  aspectRatio?: ObjectValues<typeof aspectRatio> | undefined
}

type CustomProperties = Partial<
  Record<
    | ObjectValues<typeof boxShadowProps>
    | ObjectValues<typeof textShadowProps>
    | ObjectValues<typeof dropShadowProps>,
    unknown
  >
>

type ObjectValues<T extends object> = T[keyof T]

import { aspectRatio } from './tokens/aspect-ratio.stylex'
import { boxShadowProps } from './tokens/box-shadow.stylex'
import { dropShadowProps } from './tokens/drop-shadow.stylex'
import { fontFamily } from './tokens/font-family.stylex'
import { textShadowProps } from './tokens/text-shadow.stylex'
//
