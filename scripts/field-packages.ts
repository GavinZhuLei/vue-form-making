// 组件库字段包目录清单；新增组件库时在此登记，例如 element-plus。
export const fieldPackageNames = ['shadcn', 'element-plus', 'ant-design-vue'] as const

// 只有这些字段库发布到 npm；其他字段库通过源码交付。
export const publishedFieldPackageNames = ['shadcn'] as const
