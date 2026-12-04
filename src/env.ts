/* eslint-disable no-magic-numbers */

export {
  colorWithOpacity,
  spacing,
  //
}

function spacing<T extends Multiplier | (number & {})>(
  multiplier: T,
): `calc(${T} * 0.25rem)` {
  // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
  return `calc(${multiplier} * 0.25rem)`
}

type Multiplier =
  | 0.5
  | 1
  | 1.5
  | 2
  | 2.5
  | 3
  | 3.5
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 14
  | 16
  | 20
  | 24
  | 28
  | 32
  | 36
  | 40
  | 44
  | 48
  | 52
  | 56
  | 60
  | 64
  | 72
  | 80
  | 96

function colorWithOpacity<
  Color extends string,
  Opacity extends `${OpacityPreset}%` | (`${number}%` & {}),
>(
  color: Color,
  opacity: Opacity,
): `color-mix(in oklab, ${Color} ${Opacity}, transparent)` {
  return `color-mix(in oklab, ${color} ${opacity}, transparent)`
}

type OpacityPreset =
  | 5
  | 10
  | 15
  | 20
  | 25
  | 30
  | 35
  | 40
  | 45
  | 50
  | 55
  | 60
  | 65
  | 70
  | 75
  | 80
  | 85
  | 90
  | 95
  | 100
