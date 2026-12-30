import { F as FieldDefinition, p as ExpressionValue, E as ExpressionFunctionDefinition, Y as SetterComponent, a9 as PanelSetterPropStaticValue, f as ExpressionContext, i as ExpressionEngine, o as ExpressionType, m as ExpressionParameterDefinition } from './DBDVfYJe.js';
import { J as JsonValue } from './BfCWZK7u.js';
import { a as FormSchema, b as FieldNode } from './CJthvxHy.js';
import { F as FormScriptApi, j as ScriptApiRegistry, s as ScriptValuePath, l as ScriptContextDefinition } from './fTMPuMLs.js';

type ActionParams = Record<string, JsonValue>;
interface ActionParameterDefinition {
    label: string;
    /** 参数说明可根据事件来源与当前参数上下文动态生成。 */
    description?: string | ((context: ActionParameterContext) => string);
    /** 单个参数的编辑组件或设计器内置 setter 名称，遵循 modelValue / update:modelValue 契约。 */
    setter?: SetterComponent;
    /** 额外组件属性；每项可根据当前动作草稿与编辑上下文动态计算。 */
    setterProps?: Record<string, PanelSetterPropStaticValue | ((context: ActionParameterContext) => unknown)>;
    /** 必填时拒绝未定义、null、空白字符串和空数组；0 与 false 是有效值。 */
    required?: boolean;
    /** 仅控制参数编辑项是否展示，不改变已保存参数或运行时校验。 */
    visible?: boolean | ((context: ActionParameterContext) => boolean);
    /** 仅新建动作时根据编辑上下文生成初始值，不回填已有动作。 */
    defaultValue?: (context: ActionEditorContext) => JsonValue;
}
interface ActionTarget {
    id: string;
    label: string;
    bound: boolean;
}
type ActionValidationMessage = 'invalidParams' | 'requiredParam' | 'invalidParam' | 'unknownAction' | 'conditionBoolean';
interface ActionValidationContext {
    /** 当前作用域中可供后续动作读取的请求结果变量名。 */
    resultVariables?: readonly string[];
    /** 省略时兼容原有字段事件；表单事件没有来源字段。 */
    source?: 'field' | 'form';
    /** 当前界面语言，用于动作动态生成的选项与摘要；省略时使用动作默认语言。 */
    locale?: string;
    /** 调用方提供的字段能力池，编辑和运行时使用相同的值类型及结构校验。 */
    fields?: readonly FieldDefinition[];
    /** 消费方可以用当前语言覆盖通用错误。 */
    translate?: (key: ActionValidationMessage, label?: string) => string;
    schema: FormSchema;
    node?: FieldNode;
    targets: ActionTarget[];
    api?: ScriptApiRegistry;
}
interface ActionEditorContext extends ActionValidationContext {
    expressionFunctions?: readonly ExpressionFunctionDefinition[];
    scriptContext: ScriptContextDefinition;
}
/** 单个动作参数的 setterProps 动态解析上下文。 */
interface ActionParameterContext extends ActionEditorContext {
    params: ActionParams;
    name: string;
    value: JsonValue | undefined;
}
interface ActionExecutionContext<Form extends FormScriptApi = FormScriptApi> {
    /** 表单事件共享，字段事件每次触发时独立；结果值不进入表单提交数据。 */
    results?: Record<string, JsonValue>;
    /** 以当前事件、表单和前序结果求值，由动作执行器注入。 */
    evaluateExpression?(source: string): ExpressionValue;
    actionId: string;
    /** 运行实例重置或卸载时中止异步交互和请求。 */
    signal?: AbortSignal;
    form: Form;
    /** 路径中的字段名为字符串，数组下标为数字。 */
    field?: Readonly<{
        id: string;
        type: string;
        name?: string;
        path: ScriptValuePath;
    }>;
    event: Readonly<{
        type: string;
        value: unknown;
        previousValue: unknown;
        path?: ScriptValuePath;
    }>;
    api: Record<string, unknown>;
    validation: ActionValidationContext;
    /** 通过宿主执行器运行脚本动作，并传入事件上下文。 */
    runScript(code: string, actionId: string): unknown | Promise<unknown>;
}
/** 纯运行时动作契约，不要求设计器展示信息。 */
interface ActionRuntimeDefinition<Params extends object = object, Form extends FormScriptApi = FormScriptApi> {
    type: string;
    validate?(params: Params, context: ActionValidationContext): void | Promise<void>;
    /** 返回 false 表示用户取消，结束本次动作链且不报告执行错误。 */
    execute(params: Params, context: ActionExecutionContext<Form>): void | false | Promise<void | false>;
}
interface ActionDefinition<Params extends object = object, Form extends FormScriptApi = FormScriptApi> extends ActionRuntimeDefinition<Params, Form> {
    title: string;
    description?: string;
    group?: {
        key: string;
        title: string;
    };
    defaultParams?: Params;
    /** 声明此动作配置的结果变量，供表达式和脚本编辑器生成提示。 */
    resultVariable?(params: Params): string | undefined;
    parameters?: Record<string, ActionParameterDefinition | undefined>;
    /** 返回动作标题后的摘要补充文本；缺省或空文本时仅显示标题，不写入 Schema。 */
    summary?(params: Params, context: ActionValidationContext): string | undefined;
}
/** 动作定义由宿主传入，组件与执行函数不写入表单 Schema。 */
declare function defineAction<Params extends object = ActionParams, Form extends FormScriptApi = FormScriptApi>(definition: Omit<ActionDefinition<Params, Form>, 'parameters'> & {
    parameters?: Partial<Record<Extract<keyof Params, string>, ActionParameterDefinition>>;
}): ActionDefinition<Params, Form>;
/** 编辑和执行共用校验，避免绕过设计器后接受不合法参数。 */
declare function validateActionParams(definition: ActionRuntimeDefinition & {
    parameters?: ActionDefinition['parameters'];
}, params: unknown, context: ActionValidationContext): Promise<void>;

declare function valueType(value: unknown): ExpressionType;
declare function matches(actual: ExpressionType, expected: ExpressionParameterDefinition['type']): boolean;
declare function defineExpressionFunction<const T extends ExpressionFunctionDefinition>(definition: T): T;
declare function createExpressionEngine(context: ExpressionContext): ExpressionEngine;

export { createExpressionEngine as j, defineAction as k, defineExpressionFunction as l, valueType as m, matches as n, validateActionParams as v };
export type { ActionDefinition as A, ActionExecutionContext as a, ActionRuntimeDefinition as b, ActionEditorContext as c, ActionParameterContext as d, ActionParameterDefinition as e, ActionParams as f, ActionTarget as g, ActionValidationContext as h, ActionValidationMessage as i };
