export {
  type CustomProperty,
  //
}

type CustomProperty<T extends string> = string & {
  [CUSTOM_PROPERTY]: T
}

declare const CUSTOM_PROPERTY: unique symbol
