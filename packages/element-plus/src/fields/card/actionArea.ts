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
    plain: false,
    round: false,
    circle: false,
    text: false,
    link: false,
  },
  propsConfig: buttonField.design?.propsConfig ?? {},
}

export const cardActionArea: ActionAreaDefinition = {
  button: cardActionButton,
  createBy: 'position',
  defaultProps: { position: 'footer' },
  propsConfig: {
    circle: {
      ...buttonField.design?.propsConfig?.circle,

      visible: ({ field }) => field.props?.position === 'header',

      normalize: ({ field, value }) =>
        field.props?.position === 'footer' && value === true ? false : value,
    },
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
  },

  group: (props) => (props.position === 'header' ? t('header') : t('footerPosition')),
}
