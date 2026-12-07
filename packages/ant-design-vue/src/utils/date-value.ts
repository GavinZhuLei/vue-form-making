import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import advancedFormat from 'dayjs/plugin/advancedFormat'

dayjs.extend(customParseFormat)
dayjs.extend(advancedFormat)

/** 日期值始终保持 JSON 可序列化，格式与原生控件一致。 */
export function dateFormat(type: string, format?: string): string {
  return (
    format ||
    (type === 'time'
      ? 'HH:mm:ss'
      : type.includes('time')
        ? 'YYYY-MM-DD HH:mm:ss'
        : type.includes('month')
          ? 'YYYY-MM'
          : type === 'year'
            ? 'YYYY'
            : 'YYYY-MM-DD')
  )
}

export function isDateValue(value: unknown, format: string): boolean {
  return (
    typeof value === 'string' &&
    value.length > 0 &&
    ['en', 'zh-cn'].some((locale) => dayjs(value, format, locale, true).isValid())
  )
}
