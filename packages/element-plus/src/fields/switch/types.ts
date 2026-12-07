import type { FieldSize } from '../../utils/size'

export interface SwitchFieldProps {
  activeText?: string
  inactiveText?: string
  inlinePrompt?: boolean
  defaultValue?: boolean
  size?: FieldSize
}
