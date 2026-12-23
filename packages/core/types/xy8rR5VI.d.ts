import { F as FieldDefinition, J as SetterComponent, Y as PanelSetterPropStaticValue } from './Bsf4-Z7d.js';
import { J as JsonValue } from './BfCWZK7u.js';
import { a as FormSchema, b as FieldNode } from './1eLsH6l8.js';
import { F as FormScriptApi, j as ScriptApiRegistry, s as ScriptValuePath, l as ScriptContextDefinition } from './uE7XCUiQ.js';

type ExpressionType = 'string' | 'number' | 'boolean' | 'object' | 'array' | 'null' | 'unknown';
type ExpressionValue = string | number | boolean | null | undefined | ExpressionValue[] | {
    [key: string]: ExpressionValue;
};
interface ExpressionVariableDefinition {
    id: string;
    label: string;
    path: readonly (string | number)[];
    type: ExpressionType;
    description?: string;
    group?: string;
    children?: readonly ExpressionVariableDefinition[];
    /** 数组项结构只用于属性提示，不代表可以脱离数组直接读取。 */
    items?: readonly ExpressionVariableDefinition[];
}
interface ExpressionParameterDefinition {
    name: string;
    type: ExpressionType | readonly ExpressionType[];
    optional?: boolean;
    variadic?: boolean;
    description?: string;
}
interface ExpressionEvaluationOptions {
    parameters?: Readonly<Record<string, ExpressionValue>>;
    /** 每次求值只调用一次；返回 UTC 毫秒时间戳。 */
    now?: () => number;
}
interface ExpressionFunctionContext {
    readonly parameters: Readonly<Record<string, ExpressionValue>>;
    readonly now: number;
}
interface ExpressionFunctionMetadata {
    name: string;
    label: string;
    group: string;
    description: string;
    parameters: readonly ExpressionParameterDefinition[];
    returns: ExpressionType | ((argumentTypes: readonly ExpressionType[]) => ExpressionType);
    examples: readonly string[];
}
type ExpressionFunctionDefinition = ExpressionFunctionMetadata & ({
    /** 仅接收已求值参数；抛出的错误关联到函数调用位置。 */
    validate?: (args: readonly ExpressionValue[], context: ExpressionFunctionContext) => void;
    handler: (args: readonly ExpressionValue[], context: ExpressionFunctionContext) => ExpressionValue;
    lazyHandler?: never;
} | {
    handler?: never;
    /** 惰性约束在 lazyHandler 内按需求值后检查，避免执行未选中的分支。 */
    validate?: never;
    lazyHandler: (args: readonly (() => ExpressionValue)[], context: ExpressionFunctionContext) => ExpressionValue;
});
interface ExpressionContext {
    variables: readonly ExpressionVariableDefinition[];
    functions: readonly ExpressionFunctionDefinition[];
    expectedType?: ExpressionType;
}
type ExpressionDiagnosticCode = 'syntax' | 'unknownVariable' | 'unknownFunction' | 'argumentCount' | 'type' | 'expectedType' | 'divisionByZero' | 'invalidResult' | 'functionError' | 'asyncFunction';
interface ExpressionDiagnostic {
    code: ExpressionDiagnosticCode;
    from: number;
    to: number;
    message: string;
    name?: string;
}
interface ExpressionReference {
    from: number;
    to: number;
    variable: ExpressionVariableDefinition;
}
interface ExpressionAnalysis {
    type: ExpressionType;
    diagnostics: ExpressionDiagnostic[];
    references: ExpressionReference[];
}
type ExpressionEvaluationResult = {
    ok: true;
    value: ExpressionValue;
    type: ExpressionType;
} | {
    ok: false;
    diagnostics: ExpressionDiagnostic[];
};
interface ExpressionEngine {
    analyze(source: string): ExpressionAnalysis;
    evaluate(source: string, values: Readonly<Record<string, ExpressionValue>>, options?: ExpressionEvaluationOptions): ExpressionEvaluationResult;
}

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

export { defineAction as w, validateActionParams as x };
export type { ActionDefinition as A, ExpressionFunctionDefinition as E, ActionExecutionContext as a, ActionRuntimeDefinition as b, ExpressionContext as c, ExpressionEngine as d, ExpressionVariableDefinition as e, ActionEditorContext as f, ActionParameterContext as g, ActionParameterDefinition as h, ActionParams as i, ActionTarget as j, ActionValidationContext as k, ActionValidationMessage as l, ExpressionAnalysis as m, ExpressionDiagnostic as n, ExpressionDiagnosticCode as o, ExpressionEvaluationOptions as p, ExpressionEvaluationResult as q, ExpressionFunctionContext as r, ExpressionParameterDefinition as s, ExpressionReference as t, ExpressionType as u, ExpressionValue as v };
