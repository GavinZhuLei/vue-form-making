import {
  DEFAULT_FORMATS_DATE,
  DEFAULT_FORMATS_DATEPICKER,
  DEFAULT_FORMATS_TIME,
  formatter,
  parseDate,
} from 'element-plus/es/components/time-picker/index'

interface DateValueProps {
  type?: unknown
  valueFormat?: unknown
  format?: unknown
}

/** 显示格式与存储格式独立，省略时跟随原生控件的类型默认值。 */
export function dateDisplayFormat(props: DateValueProps): string {
  if (typeof props.format === 'string' && props.format) return props.format
  if (props.type === 'time') return DEFAULT_FORMATS_TIME

  const type = typeof props.type === 'string' ? props.type : 'date'
  const format = DEFAULT_FORMATS_DATEPICKER[type as keyof typeof DEFAULT_FORMATS_DATEPICKER]

  return typeof format === 'string' ? format : DEFAULT_FORMATS_DATE
}

/** 显式指定值格式，避免 Element Plus 默认返回 Date 对象。 */
export function dateValueFormat(props: DateValueProps): string {
  if (typeof props.valueFormat === 'string' && props.valueFormat.trim()) return props.valueFormat
  switch (props.type) {
    case 'time':
      return 'HH:mm:ss'
    case 'year':
      return 'YYYY'
    case 'month':
    case 'monthrange':
      return 'YYYY-MM'
    case 'datetime':
    case 'datetimerange':
      return 'YYYY-MM-DD HH:mm:ss'
    default:
      return 'YYYY-MM-DD'
  }
}

export function validateDateValue(value: unknown, props: DateValueProps, range: boolean): boolean {
  if (value === null) return true

  const format = dateValueFormat(props)

  const scalar = (entry: unknown) => {
    if (format === 'x') {
      if (typeof entry !== 'number' || !Number.isFinite(entry)) return false
    } else if (typeof entry !== 'string' || !entry) return false

    const parsed = parseDate(entry as string | number, format, 'en')

    return Boolean(parsed?.isValid() && formatter(parsed, format, 'en') === entry)
  }

  if (range) return Array.isArray(value) && value.length === 2 && value.every(scalar)
  if (props.type === 'dates') return Array.isArray(value) && value.every(scalar)

  return scalar(value)
}
