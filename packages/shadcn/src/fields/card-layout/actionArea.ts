import type { ActionAreaConfig } from '@form-making/core'
import { useFieldLocale } from '@form-making/core'
import { buttonField } from '../button'
import { buttonLocale } from '../button/locale'
import { cardLayoutLocale } from './locale'

const { t } = useFieldLocale(cardLayoutLocale)
const { t: buttonT } = useFieldLocale(buttonLocale)
const shapeLabels = {
  default: buttonT('shape.default'),
  circle: buttonT('shape.circle'),
  round: buttonT('shape.round'),
}

export const cardActionArea: ActionAreaConfig = {
  createBy: 'position',
  defaultProps: {
    position: 'footer',
    label: buttonField.defaultSchema.props.label ?? '',
    variant: 'default',
    shape: 'default',
  },
  propsConfig: {
    ...(buttonField.design?.propsConfig ?? {}),
    position: {
      label: t('props.position'),
      setter: 'enum',
      order: 100,
      setterProps: {
        options: [
          { value: 'header', label: t('props.header') },
          { value: 'footer', label: t('props.footer') },
        ],
      },
    },
    shape: {
      ...buttonField.design?.propsConfig?.shape,

      normalize: ({ field, value }) =>
        field.props?.position === 'footer' && value === 'circle' ? 'default' : value,

      setterProps: {
        ...buttonField.design?.propsConfig?.shape?.setterProps,

        options: ({ field }) =>
          (
            ['default', ...(field.props?.position === 'header' ? ['circle'] : []), 'round'] as const
          ).map((value) => ({ value, label: shapeLabels[value as keyof typeof shapeLabels] })),
      },
    },
  },

  group: (props) => (props.position === 'header' ? t('props.header') : t('props.footer')),
}
