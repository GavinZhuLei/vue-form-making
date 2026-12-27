import { defineField, useFieldLocale, type FieldDefinition } from '@form-making/core'
import { valueEvents, isObjectRecord, rendererComposer } from '@form-making/renderer/shared'
import { createSubFormCanvas } from './canvas'
import { subFormLocale } from './locale'

const { t } = useFieldLocale(subFormLocale)
const { t: subFormT } = rendererComposer.scope('subForm')
type SubFormVariant = 'inline' | 'card'
export function createSubFormField(
  variant: SubFormVariant,
  component: unknown,
  options: {
    icon: unknown
    canvasComponent?: unknown
    defaultProps?: Record<string, unknown>
    propsConfig?: NonNullable<FieldDefinition['design']>['propsConfig']
  },
): FieldDefinition {
  return defineField({
    type: `sub-form-${variant}`,
    virtualization: { children: 'list' },
    valueType: 'object',

    validateValue: (value) => Array.isArray(value) && value.every(isObjectRecord),

    title: t(variant),
    icon: {
      kind: 'component',
      component: options.icon,
    },
    component,
    events: valueEvents,
    ...(variant === 'inline'
      ? {
          allowedChildren: (child: { children?: unknown; items?: unknown }) =>
            child.children === undefined && child.items === undefined,
        }
      : {}),
    defaultSchema: {
      name: 'records',
      meta: { label: t(variant) },
      items: [],
      props: {
        addText: subFormT('add'),
        allowAdd: true,
        allowDelete: true,
        allowCopy: true,
        allowSort: true,
        ...(variant === 'inline'
          ? { verticalBorder: false, showSelection: false, verticalAlign: 'top' }
          : {}),

        ...options.defaultProps,
        defaultValue: [],
      },
      validators: [],
      events: {},
      styles: {},
      ...(variant === 'inline' ? { containerStyles: { padding: 0 } } : {}),
    },
    design: {
      ...(variant !== 'card'
        ? { canvasComponent: options.canvasComponent ?? createSubFormCanvas('inline') }
        : {}),
      ...(variant === 'inline' ? { sortableHost: '.fm-sub-form-columns' as const } : {}),
      ...(variant === 'inline'
        ? { dragPreview: { enter: 'placeholder' as const, leave: 'placeholder' as const } }
        : {}),
      ...(variant === 'inline' ? { containerStylesConfig: false as const } : {}),
      validatorsConfig: { required: true, minItems: true, maxItems: true, custom: true },
      propsConfig: {
        addText: { label: t('addText') },
        allowAdd: { label: t('allowAdd') },
        allowDelete: { label: t('allowDelete') },
        allowCopy: { label: t('allowCopy') },
        allowSort: { label: t('allowSort') },
        ...(variant === 'inline'
          ? {
              verticalBorder: { label: t('verticalBorder') },
              showSelection: { label: t('showSelection') },
              verticalAlign: {
                label: t('verticalAlign'),
                setter: 'enum',
                setterProps: {
                  placeholder: t('top'),
                  options: [
                    { label: t('top'), value: 'top' },
                    { label: t('center'), value: 'center' },
                    { label: t('bottom'), value: 'bottom' },
                  ],
                },
              },
            }
          : {}),
        ...options.propsConfig,
      },
    },
  })
}
