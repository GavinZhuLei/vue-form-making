/*! @form-making/renderer v4.0.0-beta.5 | Apache-2.0 License | https://form.making.link */
import * as _form_making_core from '@form-making/core';
import { ValidatorRule, FormApi, FieldEventFormApi, FormSchema, DataSource, FieldDevice, FieldDefinition, IconCatalog, ActionDefinition, ExpressionFunctionDefinition, DataSourceProvider, DataSourceResolver, ScriptRuntime, JsonValue } from '@form-making/core';
export { FieldDefinition, FieldMeta, FieldNode, FieldPrintProps, FormSchema, ValidatorRule } from '@form-making/core';
import * as vue from 'vue';
import { Component } from 'vue';
export { R as RendererLocale, a as RendererMessageKey, b as RendererMessages, c as RendererTranslate } from './types/Dcrakfsm.js';
import { ToastPosition } from '@form-making/ui';
import '@form-making/ui/provider';
import '@form-making/core/internal/locale';

interface EventErrorDetail {
    source?: 'form';
    fieldId?: string;
    event: string;
    actionId?: string;
    message: string;
}

interface ValidationError {
    path: string[];
    message: string;
    kind: ValidatorRule['kind'] | 'dataSource';
}
interface ValidateOutcome {
    valid: boolean;
    errors: ValidationError[];
}

/** 兼容既有导出名称，API 清单与签名统一由 core 定义。 */
type RendererFormApi = FieldEventFormApi;
type FormRendererExpose<Model extends Record<string, unknown> = Record<string, unknown>> = FormApi<Model, Promise<ValidateOutcome>, void> & {
    /** 打印整表，可直接绑定为点击回调。 */
    print(): Promise<void>;
    /** 按表单顺序打印指定字段，无有效目标时直接完成。 */
    print(fieldIds: string[]): Promise<void>;
};

declare const __VLS_export: <Model extends Record<string, unknown> = Record<string, unknown>>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: vue.PublicProps & __VLS_PrettifyLocal<{
        /** 要渲染的表单结构；从 schema.fields 开始递归渲染。 */
        schema: FormSchema;
        /** 宿主预置的数据源，同 ID 的表单副本优先。 */
        dataSources?: readonly DataSource[];
        /** 当前展示设备；未传时按视口宽度自动判断。 */
        device?: FieldDevice;
        /** 禁用整张表单；恢复时继续遵循字段自身的禁用状态。 */
        disabled?: boolean;
        /** 字段能力列表，按 type 查找各节点对应的控件定义。 */
        fields: FieldDefinition[];
        /** 解析控件配置中图标 ID 的目录。 */
        icons?: IconCatalog<Component>;
        /** 完整动作能力列表；未传入时没有可执行动作。 */
        actions?: ActionDefinition[];
        /** 完整表达式函数列表；省略时没有可调用函数。 */
        expressionFunctions?: readonly ExpressionFunctionDefinition[];
        /** 外部表单值；缺失字段按 props.defaultValue 补齐，并通过 update:modelValue 同步。 */
        modelValue?: Model;
        /** 宿主提供的 HTTP 请求能力，用于执行数据源。 */
        dataSourceProvider?: DataSourceProvider;
        /** 设计器预览可注入共享 resolver，以复用画布已经发起的请求。 */
        dataSourceResolver?: DataSourceResolver;
        /** 宿主提供的脚本执行环境。 */
        scriptRuntime?: ScriptRuntime;
    } & {
        onSubmit?: ((value: Partial<Model>) => any) | undefined;
        "onUpdate:modelValue"?: ((value: Model) => any) | undefined;
        "onState-expression-error"?: ((detail: {
            fieldId: string;
            property: "hidden" | "disabled";
            scopePath: Array<string | null>;
            diagnostics: _form_making_core.ExpressionDiagnostic[];
        }) => any) | undefined;
        "onValidate-failed"?: ((outcome: ValidateOutcome) => any) | undefined;
        "onEvent-error"?: ((detail: EventErrorDetail) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: vue.ShallowUnwrapRef<FormRendererExpose<Model>>) => void;
    attrs: any;
    slots: {};
    emit: {
        (e: "state-expression-error", detail: {
            fieldId: string;
            property: "hidden" | "disabled";
            scopePath: Array<string | null>;
            diagnostics: _form_making_core.ExpressionDiagnostic[];
        }): void;
        (e: "update:modelValue", value: Model): void;
        (e: "submit", value: Partial<Model>): void;
        (e: "validate-failed", outcome: ValidateOutcome): void;
        (e: "event-error", detail: EventErrorDetail): void;
    };
}>) => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}> & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default: typeof __VLS_export;

type __VLS_PrettifyLocal<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};

declare const setValueAction: _form_making_core.ActionDefinition<{
    values: Record<string, JsonValue>;
}, _form_making_core.FieldEventFormApi>;

declare const setHiddenAction: _form_making_core.ActionDefinition<{
    targetIds: string[];
    hidden: boolean;
}, _form_making_core.FieldEventFormApi>;

declare const setDisabledAction: _form_making_core.ActionDefinition<{
    targetIds: string[];
    disabled: boolean;
}, _form_making_core.FieldEventFormApi>;

declare const runScriptAction: _form_making_core.ActionDefinition<{
    code: string;
}, _form_making_core.FormScriptApi>;

declare const submitAction: _form_making_core.ActionDefinition<{}, _form_making_core.FormScriptApi>;

declare const messageTypes: readonly ["default", "success", "info", "warning", "error"];
interface ShowMessageParams {
    message: string;
    description?: string | null;
    messageType?: (typeof messageTypes)[number] | null;
    showIcon?: boolean | null;
    closeButton?: boolean | null;
    position?: ToastPosition | null;
    /** 自动关闭时长，单位毫秒；0 表示不自动关闭。 */
    duration?: number | null;
}
declare const showMessageAction: _form_making_core.ActionDefinition<ShowMessageParams, _form_making_core.FormScriptApi>;

declare const navigateAction: _form_making_core.ActionDefinition<{
    url: string;
    newWindow?: boolean;
}, _form_making_core.FormScriptApi>;

declare const refreshPageAction: _form_making_core.ActionDefinition<{}, _form_making_core.FormScriptApi>;

declare const backPageAction: _form_making_core.ActionDefinition<{}, _form_making_core.FormScriptApi>;

declare const confirmAction: _form_making_core.ActionDefinition<{
    message: string;
    title?: string;
    confirmText?: string;
    cancelText?: string;
    destructive?: boolean;
}, _form_making_core.FormScriptApi>;

declare const resetAction: _form_making_core.ActionDefinition<{}, _form_making_core.FormScriptApi>;

declare const validateAction: _form_making_core.ActionDefinition<{}, _form_making_core.FormScriptApi>;

declare const refreshDynamicValuesAction: _form_making_core.ActionDefinition<{}, _form_making_core.FormScriptApi>;

declare const requestAction: _form_making_core.ActionDefinition<{
    dataSourceId: string;
    resultVariable?: string;
}, _form_making_core.FormScriptApi>;

declare const downloadAction: _form_making_core.ActionDefinition<{
    url: string;
    filename?: string;
}, _form_making_core.FormScriptApi>;

declare const copyAction: _form_making_core.ActionDefinition<{
    content: string;
}, _form_making_core.FormScriptApi>;

/** 调用方可组合全部内置动作，也可以按需选择单个定义。 */
declare const builtinActions: ActionDefinition<object, RendererFormApi>[];

declare const ifFunction: _form_making_core.ExpressionFunctionDefinition;
declare const andFunction: _form_making_core.ExpressionFunctionDefinition;
declare const orFunction: _form_making_core.ExpressionFunctionDefinition;
declare const notFunction: _form_making_core.ExpressionFunctionDefinition;
declare const isEmptyFunction: _form_making_core.ExpressionFunctionDefinition;
declare const coalesceFunction: _form_making_core.ExpressionFunctionDefinition;

declare const roundFunction: _form_making_core.ExpressionFunctionDefinition;
declare const ceilFunction: _form_making_core.ExpressionFunctionDefinition;
declare const floorFunction: _form_making_core.ExpressionFunctionDefinition;
declare const absFunction: _form_making_core.ExpressionFunctionDefinition;
declare const minFunction: _form_making_core.ExpressionFunctionDefinition;
declare const maxFunction: _form_making_core.ExpressionFunctionDefinition;
declare const sumFunction: _form_making_core.ExpressionFunctionDefinition;
declare const averageFunction: _form_making_core.ExpressionFunctionDefinition;

declare const concatFunction: _form_making_core.ExpressionFunctionDefinition;
declare const lenFunction: _form_making_core.ExpressionFunctionDefinition;
declare const trimFunction: _form_making_core.ExpressionFunctionDefinition;
declare const containsFunction: _form_making_core.ExpressionFunctionDefinition;
declare const startsWithFunction: _form_making_core.ExpressionFunctionDefinition;
declare const endsWithFunction: _form_making_core.ExpressionFunctionDefinition;
declare const substringFunction: _form_making_core.ExpressionFunctionDefinition;
declare const replaceFunction: _form_making_core.ExpressionFunctionDefinition;
declare const splitFunction: _form_making_core.ExpressionFunctionDefinition;
declare const joinFunction: _form_making_core.ExpressionFunctionDefinition;

declare const todayFunction: _form_making_core.ExpressionFunctionDefinition;
declare const dateAddFunction: _form_making_core.ExpressionFunctionDefinition;
declare const dateDiffFunction: _form_making_core.ExpressionFunctionDefinition;
declare const formatDateFunction: _form_making_core.ExpressionFunctionDefinition;

declare const countFunction: _form_making_core.ExpressionFunctionDefinition;
declare const countIfFunction: _form_making_core.ExpressionFunctionDefinition;
declare const sumIfFunction: _form_making_core.ExpressionFunctionDefinition;
declare const includesFunction: _form_making_core.ExpressionFunctionDefinition;
declare const uniqueFunction: _form_making_core.ExpressionFunctionDefinition;
declare const pluckFunction: _form_making_core.ExpressionFunctionDefinition;

declare const toNumberFunction: _form_making_core.ExpressionFunctionDefinition;
declare const toStringFunction: _form_making_core.ExpressionFunctionDefinition;

/** 完整函数列表由宿主显式选择和组合。 */
declare const builtinExpressionFunctions: readonly ExpressionFunctionDefinition[];

export { _default as FormRenderer, absFunction, andFunction, averageFunction, backPageAction, builtinActions, builtinExpressionFunctions, ceilFunction, coalesceFunction, concatFunction, confirmAction, containsFunction, copyAction, countFunction, countIfFunction, dateAddFunction, dateDiffFunction, downloadAction, endsWithFunction, floorFunction, formatDateFunction, ifFunction, includesFunction, isEmptyFunction, joinFunction, lenFunction, maxFunction, minFunction, navigateAction, notFunction, orFunction, pluckFunction, refreshDynamicValuesAction, refreshPageAction, replaceFunction, requestAction, resetAction, roundFunction, runScriptAction, setDisabledAction, setHiddenAction, setValueAction, showMessageAction, splitFunction, startsWithFunction, submitAction, substringFunction, sumFunction, sumIfFunction, toNumberFunction, toStringFunction, todayFunction, trimFunction, uniqueFunction, validateAction };
export type { FormRendererExpose, RendererFormApi, ValidateOutcome, ValidationError };
