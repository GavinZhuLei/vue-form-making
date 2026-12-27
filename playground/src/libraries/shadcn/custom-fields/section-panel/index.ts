import { Square, PanelsTopLeft } from 'lucide-vue-next'
import { defineField, useFieldLocale } from '@form-making/core'
import SectionPanel from './index.vue'
import PanelSection from './section/index.vue'
import SectionTitlesSetter from './SectionTitlesSetter.vue'
import { sectionPanelLocale } from './locale'

const { t } = useFieldLocale(sectionPanelLocale)

export const panelSectionField = defineField<{ title?: string }>({
  type: 'panel-section',
  title: t('section'),
  icon: { kind: 'component', component: Square },
  component: PanelSection,
  formItem: false,
  bindable: false,
  allowedParents: ['section-panel'],
  defaultSchema: {
    meta: {},
    props: { title: t('section') },
    events: {},
    validators: [],
    styles: {},
    children: [],
  },
  design: {
    propsConfig: { title: { label: t('title') } },
  },
})

export const sectionPanelField = defineField<{
  sections?: unknown
  sectionTitles?: unknown
}>({
  type: 'section-panel',
  title: t('panel'),
  icon: { kind: 'component', component: PanelsTopLeft },
  component: SectionPanel,
  formItem: false,
  bindable: false,
  allowedChildren: ['panel-section'],
  defaultSchema: {
    meta: {},
    // 仅作为结构编辑器的挂载位；子节点真相始终在 children，不写入这些 props。
    props: { sections: undefined, sectionTitles: undefined },
    events: {},
    validators: [],
    styles: {},
    children: [t('first'), t('second')].map((title) => ({
      type: 'panel-section',
      meta: {},
      props: { title },
      events: {},
      validators: [],
      styles: {},
      children: [],
    })),
  },
  design: {
    propsConfig: {
      sections: {
        label: t('sections'),
        setter: 'childList',
        setterProps: { childType: 'panel-section', minCount: 1 },
      },
      sectionTitles: {
        label: t('titles'),
        setter: SectionTitlesSetter,
        setterProps: { titleLabel: t('title') },
      },
    },
  },
})
