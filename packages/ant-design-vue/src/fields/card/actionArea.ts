import type { ActionAreaDefinition, ActionButtonDefinition } from '@form-making/core'
import { useFieldLocale } from '@form-making/core'
import { buttonField } from '../button'
import { cardLocale } from './locale'

const { t } = useFieldLocale(cardLocale)
export const cardActionButton: ActionButtonDefinition = {
  component: buttonField.component,
  defaultProps: {
    label: buttonField.defaultSchema.props.label ?? '',
    type: 'default',
    shape: 'default',
    danger: false,
    ghost: false,
  },
  // 只复用操作区需要的外观配置，不继承独立按钮的完整属性面板。
  propsConfig: Object.fromEntries(
    Object.entries(buttonField.design?.propsConfig ?? {}).filter(([key]) =>
      ['label', 'type', 'shape', 'danger', 'ghost'].includes(key),
    ),
  ),
}

export const cardActionArea: ActionAreaDefinition = {
  button: cardActionButton,
  createBy: 'position',
  defaultProps: { position: 'footer' },
  propsConfig: {
    position: {
      label: t('position'),
      setter: 'enum',
      order: 100,
      setterProps: {
        options: [
          { value: 'header', label: t('header') },
          { value: 'footer', label: t('footerPosition') },
        ],
      },
    },
    shape: {
      ...buttonField.design?.propsConfig?.shape,

      normalize: ({ field, value }) =>
        field.props?.position === 'footer' && value === 'circle' ? 'default' : value,

      setterProps: {
        options: ({ field }) =>
          ['default', ...(field.props?.position === 'header' ? ['circle'] : []), 'round'].map(
            (value) => ({ value, label: value }),
          ),
      },
    },
  },

  group: (props) => (props.position === 'header' ? t('header') : t('footerPosition')),
}
