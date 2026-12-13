import type { PlaygroundLibraryRegistration } from './types'

// 新增组件库时注册独立模块，避免其他字段库进入当前页面的静态依赖。
export const playgroundLibraries: PlaygroundLibraryRegistration[] = [
  {
    id: 'shadcn',
    label: 'shadcn',

    load: () => import('./shadcn'),
  },
  {
    id: 'element-plus',
    label: 'Element Plus',

    load: () => import('./element-plus'),
  },
  { id: 'ant-design-vue', label: 'Ant Design Vue', load: () => import('./ant-design-vue') },
]
