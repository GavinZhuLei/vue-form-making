export const elementSizes = {
  xs: 'small',
  sm: 'small',
  md: 'default',
  lg: 'large',
} as const

export type FieldSize = keyof typeof elementSizes
