import type { DataSource } from '@form-making/core'

/** 各组件库共用的预置数据源，表单只保存实际编辑过的副本。 */
export const playgroundDataSources = [
  {
    id: 'getCityData',
    name: 'getCityData',
    type: 'http',
    request: {
      method: 'GET',
      url: 'https://tools-server.making.link/api/new/address',
      query: [
        {
          enabled: false,
          name: 'fid',
          value: { type: 'string', value: '' },
          description: '父级地区 ID，按需填写并启用',
        },
      ],
    },
    extraction: { type: 'jsonpath', expression: '$.data' },
  },
] satisfies DataSource[]
