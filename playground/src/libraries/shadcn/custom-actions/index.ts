import { defineAction } from '@form-making/core'
import { TextSetter, EnumSetter } from '@form-making/designer'

/** 声明式参数动作，renderer 单独使用时也可以注册。 */
export const openUserDetailAction = defineAction({
  type: 'openUserDetail',
  title: '打开用户详情',
  description: '演示读取表单值，再执行宿主业务操作。',
  defaultParams: { userId: 'u001' },
  parameters: {
    userId: {
      label: '默认用户 ID',
      setter: TextSetter,
      setterProps: { placeholder: '请输入用户 ID' },
      required: true,
    },
  },

  execute(params, context) {
    const userId = context.form.getValue(['demoUserId']) || params.userId

    window.alert(`用户详情：${String(userId)}`)
  },
})

/** 参数统一通过 setter 配置，设计器负责表单项布局与草稿校验。 */
export const showNoticeAction = defineAction({
  type: 'showNotice',
  title: '显示业务提示',
  defaultParams: { message: '操作完成', includeField: true },
  parameters: {
    message: { label: '提示内容', setter: TextSetter, required: true },
    includeField: {
      label: '附带来源字段名称',
      setter: EnumSetter,
      required: true,
      setterProps: {
        mode: 'button',
        options: [
          { label: '是', value: true },
          { label: '否', value: false },
        ],
      },
    },
  },

  execute(params, context) {
    window.alert(
      params.includeField && context.field
        ? `${params.message}（${context.field.id}）`
        : params.message,
    )
  },
})

export const customActions = [openUserDetailAction, showNoticeAction]
