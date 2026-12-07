import '../styles/validation.css'

/** 错误标记只作用于当前控件，避免容器错误影响内部字段。 */
export function useElementValidation() {
  return (invalid: boolean) => ({ 'fm-element-invalid': invalid })
}
