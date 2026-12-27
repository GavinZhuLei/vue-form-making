import { n as FormEventName, g as FieldMeta, V as ValidatorRule } from './1eLsH6l8.js';
import { J as JsonValue } from './BfCWZK7u.js';

type ScriptStage = 'beforeRequest' | 'afterResponse' | 'onError';
type ScriptValuePath = Array<string | number>;
/** 脚本沿用 core 的公共表单契约，保留既有类型名称。 */
type FormScriptApi = FormApi;
interface ScriptParameterDefinition {
    name: string;
    kind?: 'value' | 'function' | 'namespace';
    type?: string;
    description?: string;
    parameters?: Array<{
        name: string;
        type?: string;
        description?: string;
    }>;
    returns?: string;
    properties?: ScriptParameterDefinition[];
}
interface ScriptContextDefinition {
    parameters: ScriptParameterDefinition[];
}
interface ScriptExecutionInput {
    code: string;
    parameters: Array<{
        name: string;
        value: unknown;
    }>;
    source: {
        kind: 'formEvent';
        event: FormEventName;
        actionId: string;
    } | {
        kind: 'dataSource';
        id: string;
        stage: ScriptStage;
    } | {
        kind: 'fieldValidation';
        fieldId: string;
        path: string[];
    } | {
        kind: 'fieldEvent';
        fieldId: string;
        event: string;
        actionId: string;
        path: ScriptValuePath;
    };
    signal?: AbortSignal;
}
type ScriptExecutor = (input: ScriptExecutionInput) => unknown | Promise<unknown>;
interface ScriptApiParameter {
    name: string;
    type?: string;
    description?: string;
}
interface ScriptApiFunctionEntry<Handler extends (...args: never[]) => unknown = (...args: never[]) => unknown> {
    kind: 'function';
    handler: Handler;
    parameters: ScriptApiParameter[];
    returns: string;
    description?: string;
}
interface ScriptApiValueEntry<Value = unknown> {
    kind: 'value';
    value: Value;
    type: string;
    description?: string;
}
type ScriptApiEntry = ScriptApiFunctionEntry | ScriptApiValueEntry;
type ScriptApiRegistry = {
    readonly [name: string]: ScriptApiEntry | ScriptApiRegistry;
};
interface ScriptRuntime {
    execute: ScriptExecutor;
    /**
     * 宿主应用提供给脚本的外部能力，执行时通过 `$api` 参数注入。
     * 例如获取登录凭证、调用业务服务或读取应用级配置；表单自身能力由 `$form` 提供。
     */
    api?: ScriptApiRegistry;
}
type ScriptExecutionErrorCode = 'executorMissing' | 'executionFailed' | 'invalidResult' | 'unsupportedContext';
declare class ScriptExecutionError extends Error {
    readonly code: ScriptExecutionErrorCode;
    readonly stage: ScriptStage;
    constructor(code: ScriptExecutionErrorCode, stage: ScriptStage, message?: string);
}
interface HttpScriptRequest {
    method: string;
    url: string;
    query: Record<string, string | string[]>;
    headers: Record<string, string>;
    body?: JsonValue | string;
}
interface HttpScriptResponse {
    status: number;
    statusText: string;
    ok: boolean;
    headers: Record<string, string>;
    data?: JsonValue;
    text: string;
}
interface HttpScriptError {
    code: string;
    message: string;
    stage: ScriptStage | 'request' | 'response' | 'extraction';
    status?: number;
}
/**
 * 声明宿主应用提供给脚本的 `$api`。
 * 注册信息同时用于运行时函数注入，以及脚本编辑器的类型提示和 API 文档。
 * `$form` 不需要在这里注册，它由当前 FormRenderer 实例自动提供。
 */
declare function defineScriptApi<const Registry extends ScriptApiRegistry>(registry: Registry): Registry;

/** 字符串和数组按绑定路径定位，显式 ID 也可定位无绑定字段。 */
type FieldTarget = string | ScriptValuePath | {
    id: string;
};
/** 每个省略下标的子表层级对应一层数组。 */
type FieldConfigResult<T> = T | FieldConfigResult<T>[] | undefined;
type Attributes = Record<string, unknown>;
/** 公共表单契约；宿主可指定模型、校验结果和写操作的返回类型。 */
interface FormApi<Model extends Record<string, unknown> = Record<string, unknown>, ValidationResult = unknown, MutationResult = void | Promise<void>> {
    readonly values: Model;
    getValue(target: FieldTarget): unknown;
    setValue(target: FieldTarget, value: unknown): MutationResult;
    /** 省略子表下标时覆盖所有行及新增行，显式下标定位调用时的记录。 */
    setDisabled(target: FieldTarget, disabled: boolean): MutationResult;
    setHidden(target: FieldTarget, hidden: boolean): MutationResult;
    /** 调用单个控件的公开方法。按 ID 定位时，rowIndexes 从外到内补齐事件上下文未确定的子表行。 */
    callMethod<T = unknown>(target: FieldTarget | {
        id: string;
        rowIndexes: number[];
    }, method: string, args?: unknown[]): Promise<T | undefined>;
    getProps(target: FieldTarget): FieldConfigResult<Attributes>;
    setProps(target: FieldTarget, value: Attributes): MutationResult;
    resetProps(target: FieldTarget, keys?: string[]): MutationResult;
    getMeta(target: FieldTarget): FieldConfigResult<FieldMeta>;
    setMeta(target: FieldTarget, value: FieldMeta): MutationResult;
    resetMeta(target: FieldTarget, keys?: string[]): MutationResult;
    getStyles(target: FieldTarget): FieldConfigResult<Attributes>;
    setStyles(target: FieldTarget, value: Attributes): MutationResult;
    resetStyles(target: FieldTarget, keys?: string[]): MutationResult;
    getContainerStyles(target: FieldTarget): FieldConfigResult<Attributes>;
    setContainerStyles(target: FieldTarget, value: Attributes): MutationResult;
    resetContainerStyles(target: FieldTarget, keys?: string[]): MutationResult;
    getValidators(target: FieldTarget): FieldConfigResult<ValidatorRule[]>;
    setValidators(target: FieldTarget, value: ValidatorRule[]): MutationResult;
    resetValidators(target: FieldTarget, keys?: ValidatorRule['kind'][]): MutationResult;
    setValidator(target: FieldTarget, rule: ValidatorRule): MutationResult;
    removeValidator(target: FieldTarget, kind: ValidatorRule['kind']): MutationResult;
    /** 按根级弹窗字段 ID 打开编辑草稿；重复打开保留当前草稿。 */
    openDialog(id: string): MutationResult;
    /** 关闭根级弹窗并丢弃尚未确认的草稿。 */
    closeDialog(id: string): MutationResult;
    /** 关闭当前动作或脚本所在的弹窗；没有弹窗上下文时不执行操作。 */
    closeCurrentDialog(): MutationResult;
    /** 重新计算当前表单或草稿中的全部已启用动态值。 */
    refreshDynamicValues(): void | Promise<void>;
    /** 强制加载数据源，沿用请求脚本、响应提取与宿主请求能力。 */
    requestDataSource(id: string): Promise<JsonValue>;
    reset(): MutationResult;
    validate(): ValidationResult;
    submit(): ValidationResult;
}
/** 事件与公共表单共享方法，记录作用域由运行时注入。 */
type FieldEventFormApi = FormApi;
interface FormApiOptions {
    /** 未覆盖的方法委托到已有表单，保留 values 的实时 getter。 */
    base?: FormApi;
    /** 事件链或草稿失效后，统一停止所有写操作。 */
    active?: () => boolean;
}
/** 从 core 的 API 清单创建表单；宿主仅提供支持的实现，未实现能力统一报错。 */
declare function createFormApi<Model extends Record<string, unknown> = Record<string, unknown>, ValidationResult = unknown, MutationResult = void | Promise<void>>(implementation: Partial<FormApi<Model, ValidationResult, MutationResult>>, options?: FormApiOptions): FormApi<Model, ValidationResult, MutationResult>;
/** 事件方法与公共方法共享同一构造逻辑。 */
declare const createFieldEventFormApi: (implementation: Partial<FieldEventFormApi>, options?: FormApiOptions) => FieldEventFormApi;
/** 脚本编辑器从同一清单读取参数、说明和能力范围，只需补充表单值的结构。 */
declare function createFormApiDefinition(valueProperties?: ScriptParameterDefinition[], scope?: 'form' | 'fieldEvent' | 'readonly'): ScriptParameterDefinition;

export { ScriptExecutionError as m, createFieldEventFormApi as t, createFormApi as u, createFormApiDefinition as v, defineScriptApi as w };
export type { FormScriptApi as F, HttpScriptResponse as H, ScriptRuntime as S, FieldConfigResult as a, FieldEventFormApi as b, FieldTarget as c, FormApi as d, HttpScriptError as e, HttpScriptRequest as f, ScriptApiEntry as g, ScriptApiFunctionEntry as h, ScriptApiParameter as i, ScriptApiRegistry as j, ScriptApiValueEntry as k, ScriptContextDefinition as l, ScriptExecutionErrorCode as n, ScriptExecutionInput as o, ScriptExecutor as p, ScriptParameterDefinition as q, ScriptStage as r, ScriptValuePath as s };
