/*! @form-making/core v4.0.0-beta.5 | Apache-2.0 License | https://form.making.link */
import { S as ScriptRuntime, H as HttpScriptResponse, F as FormScriptApi } from './types/fTMPuMLs.js';
export { a as FieldConfigResult, b as FieldEventFormApi, c as FieldTarget, d as FormApi, e as HttpScriptError, f as HttpScriptRequest, g as ScriptApiEntry, h as ScriptApiFunctionEntry, i as ScriptApiParameter, j as ScriptApiRegistry, k as ScriptApiValueEntry, l as ScriptContextDefinition, m as ScriptExecutionError, n as ScriptExecutionErrorCode, o as ScriptExecutionInput, p as ScriptExecutor, q as ScriptParameterDefinition, r as ScriptStage, s as ScriptValuePath, t as createFieldEventFormApi, u as createFormApi, v as createFormApiDefinition, w as defineScriptApi } from './types/fTMPuMLs.js';
import { J as JsonValue } from './types/BfCWZK7u.js';
import { z } from 'zod';
import { E as ExpressionFunctionDefinition, F as FieldDefinition, S as StyleSystemConfig, a as FieldDevice, b as ExpressionVariableDefinition } from './types/DBDVfYJe.js';
export { A as ActionAreaConfig, B as BuiltinSectionAnchorKey, c as BuiltinSectionKey, C as ContainerSummaryColumn, d as CssProperties, e as ExpressionAnalysis, f as ExpressionContext, g as ExpressionDiagnostic, h as ExpressionDiagnosticCode, i as ExpressionEngine, j as ExpressionEvaluationOptions, k as ExpressionEvaluationResult, l as ExpressionFunctionContext, m as ExpressionParameterDefinition, n as ExpressionReference, o as ExpressionType, p as ExpressionValue, q as FIELD_CONTAINER_CONTEXT_KEY, r as FieldChildCandidate, s as FieldChildrenVirtualization, t as FieldContainerContext, u as FieldContainerDesignContext, v as FieldContainerPatch, w as FieldContainerRecord, x as FieldContainerSlotProps, y as FieldDesign, z as FieldIcon, D as FieldNodeLayout, G as FieldNodeLayoutContext, H as FieldPrintProps, I as FieldPropScope, J as FieldPropScopes, K as FieldValueType, L as FieldVirtualizationContext, P as PanelConfig, M as PanelConfigContext, N as PanelConfigDomain, O as PanelConfigEntry, Q as PanelConfigResolvable, R as PanelConfigResolver, T as PanelSectionKey, U as PanelSetterPropValue, V as PanelSetterProps, W as PropSection, X as SectionPlacement, Y as SetterComponent, Z as StyleGroupDefinition, _ as StylePanelConfig, $ as StylePanelConfigEntry, a0 as StylePropertyDefinition, a1 as StylePropertyEditor, a2 as StyleTarget, a3 as ValidatorDesignItem, a4 as ValidatorsConfig, a5 as collectContainerSummaryFields, a6 as defineField, a7 as defineFieldDesign, a8 as validateFieldChildren } from './types/DBDVfYJe.js';
import { A as ActionDefinition, a as ActionExecutionContext, b as ActionRuntimeDefinition } from './types/BgcJ7TM0.js';
export { c as ActionEditorContext, d as ActionParameterContext, e as ActionParameterDefinition, f as ActionParams, g as ActionTarget, h as ActionValidationContext, i as ActionValidationMessage, j as createExpressionEngine, k as defineAction, l as defineExpressionFunction, v as validateActionParams } from './types/BgcJ7TM0.js';
import { Component } from 'vue';
import { E as EventSource, F as FieldEventConfig, a as FormSchema, V as ValidatorRule, b as FieldNode, c as FormConfig, d as FieldEventAction } from './types/CJthvxHy.js';
export { A as ActionButton, e as FORM_EVENT_NAMES, f as FieldDynamicValue, g as FieldMeta, h as FieldNodeTemplate, i as FieldPosition, j as FieldPositionAnchor, k as FieldState, l as FormContentAlign, m as FormContentJustify, n as FormEventName, o as FormEvents, p as FormLabelAlign, q as FormLabelWidth, r as FormSize, s as FormStyleClass, t as FormStyleSheet, u as isFieldEventConfig } from './types/CJthvxHy.js';
import { LocaleMessageDictionary, DeepPartialMessages, LocaleTranslate } from './internal/locale.js';
import { $ZodIssue } from 'zod/v4/core';
export { c as compileFormStyleChunks, a as compileFormStyleSheet, r as resolveLocalStyleClass, s as serializeStyleDeclarations, b as styleSheetInlineStyles } from './types/BGFNN48M.js';
import 'csstype';

type ConfigValue<T extends string = string> = {
    type: 'string';
    value: T;
};
declare const zRequestEntry: z.ZodObject<{
    enabled: z.ZodBoolean;
    name: z.ZodString;
    value: z.ZodObject<{
        type: z.ZodLiteral<"string">;
        value: z.ZodString;
    }, z.core.$strict>;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
type RequestEntry = z.infer<typeof zRequestEntry>;
declare const zHttpBody: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"json">;
    value: z.ZodJSONSchema;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"text">;
    value: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"form-data">;
    entries: z.ZodArray<z.ZodObject<{
        enabled: z.ZodBoolean;
        name: z.ZodString;
        value: z.ZodObject<{
            type: z.ZodLiteral<"string">;
            value: z.ZodString;
        }, z.core.$strict>;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
    type: z.ZodLiteral<"form-urlencoded">;
    entries: z.ZodArray<z.ZodObject<{
        enabled: z.ZodBoolean;
        name: z.ZodString;
        value: z.ZodObject<{
            type: z.ZodLiteral<"string">;
            value: z.ZodString;
        }, z.core.$strict>;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>], "type">;
type HttpBody = z.infer<typeof zHttpBody>;
declare const zScriptHandler: z.ZodObject<{
    enabled: z.ZodBoolean;
    code: z.ZodString;
}, z.core.$strict>;
type ScriptHandler = z.infer<typeof zScriptHandler>;
declare const zDataSourceBase: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
}, z.core.$strip>;
type DataSourceBase = z.infer<typeof zDataSourceBase>;
declare const zHttpDataSource: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    type: z.ZodLiteral<"http">;
    request: z.ZodObject<{
        method: z.ZodEnum<{
            GET: "GET";
            POST: "POST";
            PUT: "PUT";
            PATCH: "PATCH";
            DELETE: "DELETE";
            HEAD: "HEAD";
            OPTIONS: "OPTIONS";
        }>;
        url: z.ZodString;
        query: z.ZodOptional<z.ZodArray<z.ZodObject<{
            enabled: z.ZodBoolean;
            name: z.ZodString;
            value: z.ZodObject<{
                type: z.ZodLiteral<"string">;
                value: z.ZodString;
            }, z.core.$strict>;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>>;
        headers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            enabled: z.ZodBoolean;
            name: z.ZodString;
            value: z.ZodObject<{
                type: z.ZodLiteral<"string">;
                value: z.ZodString;
            }, z.core.$strict>;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>>;
        body: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"json">;
            value: z.ZodJSONSchema;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"text">;
            value: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"form-data">;
            entries: z.ZodArray<z.ZodObject<{
                enabled: z.ZodBoolean;
                name: z.ZodString;
                value: z.ZodObject<{
                    type: z.ZodLiteral<"string">;
                    value: z.ZodString;
                }, z.core.$strict>;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"form-urlencoded">;
            entries: z.ZodArray<z.ZodObject<{
                enabled: z.ZodBoolean;
                name: z.ZodString;
                value: z.ZodObject<{
                    type: z.ZodLiteral<"string">;
                    value: z.ZodString;
                }, z.core.$strict>;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>], "type">>;
    }, z.core.$strict>;
    extraction: z.ZodOptional<z.ZodObject<{
        type: z.ZodLiteral<"jsonpath">;
        expression: z.ZodString;
    }, z.core.$strict>>;
    handlers: z.ZodOptional<z.ZodObject<{
        beforeRequest: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            code: z.ZodString;
        }, z.core.$strict>>;
        afterResponse: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            code: z.ZodString;
        }, z.core.$strict>>;
        onError: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            code: z.ZodString;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
type HttpDataSource = z.infer<typeof zHttpDataSource>;
declare const zStaticDataSource: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    type: z.ZodLiteral<"static">;
    data: z.ZodJSONSchema;
}, z.core.$strict>;
type StaticDataSource = z.infer<typeof zStaticDataSource>;
declare const zDataSource: z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    type: z.ZodLiteral<"http">;
    request: z.ZodObject<{
        method: z.ZodEnum<{
            GET: "GET";
            POST: "POST";
            PUT: "PUT";
            PATCH: "PATCH";
            DELETE: "DELETE";
            HEAD: "HEAD";
            OPTIONS: "OPTIONS";
        }>;
        url: z.ZodString;
        query: z.ZodOptional<z.ZodArray<z.ZodObject<{
            enabled: z.ZodBoolean;
            name: z.ZodString;
            value: z.ZodObject<{
                type: z.ZodLiteral<"string">;
                value: z.ZodString;
            }, z.core.$strict>;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>>;
        headers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            enabled: z.ZodBoolean;
            name: z.ZodString;
            value: z.ZodObject<{
                type: z.ZodLiteral<"string">;
                value: z.ZodString;
            }, z.core.$strict>;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>>;
        body: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"json">;
            value: z.ZodJSONSchema;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"text">;
            value: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"form-data">;
            entries: z.ZodArray<z.ZodObject<{
                enabled: z.ZodBoolean;
                name: z.ZodString;
                value: z.ZodObject<{
                    type: z.ZodLiteral<"string">;
                    value: z.ZodString;
                }, z.core.$strict>;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>, z.ZodObject<{
            type: z.ZodLiteral<"form-urlencoded">;
            entries: z.ZodArray<z.ZodObject<{
                enabled: z.ZodBoolean;
                name: z.ZodString;
                value: z.ZodObject<{
                    type: z.ZodLiteral<"string">;
                    value: z.ZodString;
                }, z.core.$strict>;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>], "type">>;
    }, z.core.$strict>;
    extraction: z.ZodOptional<z.ZodObject<{
        type: z.ZodLiteral<"jsonpath">;
        expression: z.ZodString;
    }, z.core.$strict>>;
    handlers: z.ZodOptional<z.ZodObject<{
        beforeRequest: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            code: z.ZodString;
        }, z.core.$strict>>;
        afterResponse: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            code: z.ZodString;
        }, z.core.$strict>>;
        onError: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodBoolean;
            code: z.ZodString;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    type: z.ZodLiteral<"static">;
    data: z.ZodJSONSchema;
}, z.core.$strict>], "type">;
type DataSource = z.infer<typeof zDataSource>;
/**
 * 按注册顺序返回有效数据源。同 ID 的表单副本完整替换注册项，表单独有项追加到末尾。
 * 两份列表分别校验，再检查合并后的名称冲突。返回值仅供读取，不写回表单。
 */
declare function mergeDataSources(registered?: readonly DataSource[], local?: readonly DataSource[]): DataSource[];
/** 选项字段的数据来源模式；省略时保持兼容，按手动配置处理。 */
declare const zOptionsMode: z.ZodEnum<{
    manual: "manual";
    dataSource: "dataSource";
}>;
type OptionsMode = z.infer<typeof zOptionsMode>;
/** 对象数组到选项结构的 JSONPath 映射。 */
declare const zOptionsDataSourceMapping: z.ZodObject<{
    label: z.ZodString;
    value: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodString>;
    children: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
type OptionsDataSourceMapping = z.infer<typeof zOptionsDataSourceMapping>;
/** 字段保存在 props.optionsSource 中的数据源绑定配置。 */
declare const zOptionsDataSource: z.ZodObject<{
    dataSourceId: z.ZodString;
    mapping: z.ZodObject<{
        label: z.ZodString;
        value: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        disabled: z.ZodOptional<z.ZodString>;
        children: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>;
}, z.core.$strict>;
type OptionsDataSource = z.infer<typeof zOptionsDataSource>;

/** 宿主提供的数据源请求能力；不写入 Schema。 */
interface DataSourceProvider {
    fetch?: typeof globalThis.fetch;
    /** 请求超时毫秒数，默认 30000。 */
    timeoutMs?: number;
}
interface PaletteGroupDefinition {
    key: string;
    /** 分组标题；可以传入 `defineMessages()` 生成的延迟文案引用。 */
    title: string;
    /** lucide 图标的 PascalCase 名称。 */
    icon?: string;
    /** 按数组顺序展示具有 defaultSchema 的字段；未列出或没有模板的字段仍可渲染。 */
    fields: string[];
}
interface DesignerConfig {
    /** 完整表达式函数列表；省略时没有可调用函数。 */
    expressionFunctions?: readonly ExpressionFunctionDefinition[];
    /** 完整动作能力列表，由调用方显式组合内置动作和自定义动作。 */
    actions?: ActionDefinition[];
    /** 可用的字段定义，由调用方组合内置字段和自定义字段。 */
    fields: FieldDefinition[];
    /** 物料库分组及其展示顺序。 */
    palette: PaletteGroupDefinition[];
    /** 画布和预览共用的加载标识图片 URL，例如 SVG 或透明 PNG；省略时使用内置 Logo。 */
    canvasLoadingMask?: string;
    /** 撤销记录配置。 */
    history?: {
        /** 最多保留的撤销步骤数。 */
        capacity?: number;
    };
    /** Schema 的 localStorage 缓存配置。 */
    schemaCache?: {
        /** 默认启用；设为 false 时不读写缓存。 */
        enabled?: boolean;
        /** 缓存键；同时编辑多个表单时应分别设置，避免互相覆盖。 */
        key?: string;
    };
    /** 覆盖或扩展属性面板的样式属性目录。 */
    styleSystem?: StyleSystemConfig;
    /** 宿主预置的数据源，同 ID 的表单副本优先。 */
    dataSources?: readonly DataSource[];
    /** 宿主提供的数据源请求能力，不写入 Schema。 */
    dataSourceProvider?: DataSourceProvider;
    scripts?: {
        /** 宿主提供的脚本执行环境。 */
        runtime?: ScriptRuntime;
    };
    behavior?: {
        /** 画布内拖拽结束后是否选中该字段，默认 true。 */
        selectAfterDrag?: boolean;
        /** 切换嵌套投放容器时的迟滞距离，单位 px；小于等于 0 时关闭。 */
        nestedDropHysteresis?: number;
    };
    /** 覆盖设计器默认的公共 FormRenderer 预览；组件会收到 schema、fields 和可选 device。 */
    previewComponent?: Component;
}
/** 保留配置对象的类型检查。 */
declare function defineConfig(config: DesignerConfig): DesignerConfig;

type OptionDataErrorCode = 'invalidPath' | 'pathNotFound' | 'notArray' | 'mixedArray' | 'mappingRequired' | 'mappingPathNotFound' | 'invalidLabelType' | 'invalidValueType' | 'invalidDescriptionType' | 'invalidDisabledType' | 'invalidChildrenType' | 'duplicateValue' | 'invalidUrl' | 'networkError' | 'timeout' | 'httpError' | 'invalidJson' | 'cancelled' | 'executorMissing' | 'scriptError' | 'invalidResult' | 'unsupportedContext';
/** 对外只暴露稳定错误码，避免把请求中的敏感信息带入界面。 */
declare class OptionDataSourceError extends Error {
    readonly code: OptionDataErrorCode;
    readonly detail?: string | undefined;
    constructor(code: OptionDataErrorCode, detail?: string | undefined);
}
interface DataSourceOption {
    label: string;
    value: string | number;
    description?: string;
    disabled?: boolean;
    children?: DataSourceOption[];
}
interface OptionPropertySuggestion {
    path: string;
    type: 'string' | 'number' | 'boolean' | 'array' | 'mixed';
}
interface OptionsDataInspection {
    kind: 'empty' | 'primitive' | 'object';
    count: number;
    suggestions: OptionPropertySuggestion[];
}
interface ResolvedOptionsData extends OptionsDataInspection {
    options: DataSourceOption[];
}
interface DataSourceResolver {
    load(source: DataSource, options?: {
        force?: boolean;
        signal?: AbortSignal;
        form?: FormScriptApi;
        ignoreScripts?: boolean;
    }): Promise<JsonValue>;
    execute(source: DataSource, options?: {
        signal?: AbortSignal;
        form?: FormScriptApi;
        ignoreScripts?: boolean;
    }): Promise<DataSourceExecutionResult>;
    invalidate(dataSourceId?: string): void;
    dispose(): void;
}
interface DataSourceExecutionResult {
    status: 'success' | 'recovered' | 'cancelled' | 'extractionError' | 'httpError' | 'invalidJson';
    data?: JsonValue;
    scriptedData?: JsonValue;
    rawResponse?: HttpScriptResponse;
    extractionError?: OptionDataErrorCode;
}
/** 仅解析安全的基础 JSONPath，不接受脚本、通配符和隐式类型转换。 */
declare function parseDataPath(expression: string): Array<string | number>;
declare function extractData(data: JsonValue, expression: string): {
    found: true;
    value: JsonValue;
} | {
    found: false;
};
declare function inspectOptionsData(data: JsonValue): OptionsDataInspection;
declare function mapOptionsData(data: JsonValue, mapping?: OptionsDataSourceMapping): ResolvedOptionsData;
declare function createDataSourceResolver(provider?: DataSourceProvider, runtime?: ScriptRuntime): DataSourceResolver;

interface EventBinding {
    source: EventSource;
    event: string;
    config: FieldEventConfig;
}
/** 汇总只是视图，事件的唯一存储位置仍是表单或字段自身。 */
declare function collectEventBindings(schema: FormSchema): EventBinding[];
declare function readEventConfig(schema: FormSchema, source: EventSource, event: string): FieldEventConfig | undefined;
/** 返回新 Schema；删除最后一个事件时移除空事件域，保留不认识的旧字段事件。 */
declare function updateEventConfig(schema: FormSchema, source: EventSource, event: string, config: FieldEventConfig | undefined): FormSchema;

/** 内置校验规则；custom 由宿主脚本执行器处理。 */
type BuiltinValidatorKind = Exclude<ValidatorRule['kind'], 'custom'>;
/** 校验规则的稳定执行与序列化顺序。 */
declare const VALIDATOR_KIND_ORDER: readonly ["required", "pattern", "min", "minLength", "minItems", "max", "maxLength", "maxItems", "custom"];
/**
 * 按系统固定优先级返回新数组。排序稳定，不修改输入，也不静默去重。
 */
declare function normalizeValidators(validators?: readonly ValidatorRule[]): ValidatorRule[];
/** 判断是否配置了 required 规则；实际生效状态由表单上下文决定。 */
declare function hasRequiredValidator(validators?: readonly ValidatorRule[]): boolean;

/** Core 内部复用的多语言资源形状。 */
interface MessageResourceDefinition<Messages extends LocaleMessageDictionary = LocaleMessageDictionary> {
    readonly defaultLocale: string;
    readonly messages: Readonly<Record<string, DeepPartialMessages<Messages>>>;
}
/**
 * 定义应用配置使用的多语言消息，并直接取得类型安全的延迟 `t()`。
 *
 * `t()` 不读取 Vue 上下文；Designer 会在展示前按当前语言解析其返回值。
 */
declare function defineMessages<const DefaultLocale extends string, const Messages extends LocaleMessageDictionary, const Locales extends Record<string, DeepPartialMessages<Messages>>>(config: {
    defaultLocale: DefaultLocale;
    messages: Locales & Record<DefaultLocale, Messages>;
}): {
    t: LocaleTranslate<Messages>;
};

/** 字段配置使用的多语言定义；默认语言决定完整消息结构。 */
type FieldLocaleDefinition<Messages extends LocaleMessageDictionary = LocaleMessageDictionary> = MessageResourceDefinition<Messages>;
/**
 * 定义字段自身的多语言资源。
 *
 * 该函数只保留配置与类型，不创建 Vue 上下文；其他语言允许省略键并回退到默认语言。
 */
declare function defineFieldLocale<const DefaultLocale extends string, const Messages extends LocaleMessageDictionary, const Locales extends MessageResourceDefinition<Messages>['messages']>(config: {
    defaultLocale: DefaultLocale;
    messages: Locales & Record<DefaultLocale, Messages>;
}): FieldLocaleDefinition<Messages>;
/**
 * 使用字段多语言定义，返回生成延迟文案引用的类型安全 `t()`。
 *
 * 相同定义对象只会创建一个底层 locale manager。
 */
declare function useFieldLocale<Messages extends LocaleMessageDictionary>(definition: FieldLocaleDefinition<Messages>): {
    t: LocaleTranslate<Messages>;
};

/**
 * validateSchema 在失败时返回的 issue 集合. 直接复用 Zod 自身的 issue 类型.
 */
type SchemaIssue = $ZodIssue;
/**
 * validateSchema 的返回形态. Result 风格, 不抛错; 想用 throw 风格的下游自行包装为 SchemaValidationError.
 */
type ValidateResult = {
    ok: true;
    value: FormSchema;
} | {
    ok: false;
    errors: SchemaIssue[];
};
/**
 * 运行时校验一个 FormSchema. 仅做结构校验.
 *
 * - 顶层未知属性会被拒绝 (strict).
 * - FieldNode 自身允许未知属性 (passthrough), 给未来扩展留余地.
 */
declare function validateSchema(input: unknown): ValidateResult;
/**
 * Throw 风格的辅助错误. validateSchema 自身不抛它, 下游可以在拿到 Result 后自行 throw new SchemaValidationError(errors).
 */
declare class SchemaValidationError extends Error {
    readonly name = "SchemaValidationError";
    readonly issues: SchemaIssue[];
    constructor(issues: SchemaIssue[]);
}

type IconOption<Comp extends object = object> = {
    label: string;
    /** 图标选择器显示的分类名称。 */
    category?: string;
} & ({
    component: Comp;
    src?: never;
} | {
    src: string;
    component?: never;
});
type IconCatalog<Comp extends object = object> = Readonly<Record<string, IconOption<Comp>>>;
/** 声明以稳定 ID 为键的图标目录，并保留各项的类型推导。 */
declare function defineIcons<const Icons extends IconCatalog>(icons: Icons): Icons;

/**
 * 生成一个字段节点 id. 21 字符, nanoid 默认字母表 `[A-Za-z0-9_-]`.
 *
 * 设计期在拖入新字段时调用; 渲染期不需要重新生成. 如未来切换 id 方案 (例如 ULID), 只改这一处.
 */
declare function createFieldId(): string;
/** 创建数据源时生成稳定 ID；不作为界面名称展示。 */
declare function createDataSourceId(): string;

/**
 * 解析传给字段控件的 props.
 *
 * `props.defaultValue` 只用于初始化 model, 不应该作为控件 prop 透传.
 * optionsMode / optionsSource 是数据源绑定元数据，由画布或 renderer 解析后再注入 options。
 * `disabled` 是公共运行状态, 只能由 renderer 根据 `state.disabled` 注入；即使调用方
 * 绕过 validateSchema 手写了 `props.disabled`, 这里也会过滤, 避免出现第二份真相.
 */
declare function resolveFieldControlProps(node: FieldNode, options?: {
    definition?: FieldDefinition;
    device?: FieldDevice;
}): Record<string, unknown>;

type PresentationDefinition = Pick<FieldDefinition, 'component' | 'mobileComponent' | 'design' | 'propScopes'>;
/** 组件版本、画布实现与属性过滤必须使用同一条回退规则。 */
declare function resolveFieldPresentation(definition: PresentationDefinition, device: FieldDevice): {
    device: FieldDevice;
    component: unknown;
    readonly canvasComponent: unknown;
};
/** 只判断配置属性的适用范围，宿主协议属性仍由各宿主统一管理。 */
declare function isFieldPropApplicable(name: string, definition: PresentationDefinition | undefined, device: FieldDevice): boolean;

type ResolvedStyles = Record<string, string | number>;
/**
 * 解析字段根样式. 有 FormItem 时消费方应用到 FormItem 根，否则应用到字段控件根.
 *
 * `padding` 缺省时固定为 5px，`borderRadius` 缺省时固定为 8px；显式 0 会解析为
 * 0px。宽度、边框宽度与圆角的数字值按 px 解析；其他 CSS 属性仅接受字符串或有限数值，
 * 复杂值不会应用到 DOM。
 */
declare function resolveFieldStyles(styles?: Record<string, unknown>): ResolvedStyles;
/**
 * 解析独立 children/items 容器根样式.
 *
 * 仅适用于有 FormItem 的容器字段；无 FormItem 时字段控件根已经由 styles 控制，
 * 消费方应忽略 containerStyles，避免同一 DOM 节点出现两份样式真相。
 */
declare function resolveContainerStyles(containerStyles?: Record<string, unknown>): ResolvedStyles;
/**
 * 解析表单根样式.
 *
 * `form.styles` 优先于兼容字段 `form.width / form.padding`；width 最终缺省为 auto，
 * padding 最终缺省为 10px，borderRadius 最终缺省为 8px。数字 width / padding 以及
 * 边框宽度、圆角按 px 处理，其余合法 CSS 属性按原值透传。
 * 手机端表单跟随容器宽度，宽度及其上下限仅在电脑端生效。
 */
declare function resolveFormStyles(form: FormConfig, device?: FieldDevice): ResolvedStyles;

/**
 * 按 Schema 白名单构造提交 payload。
 *
 * - 未绑定的 `children` 容器让子字段在上一级作用域参与提交。
 * - `submit: false` 排除已绑定容器及其子树；未绑定容器的子字段不受影响。
 * - model 中未被 Schema 声明的 key 不会进入结果。
 */
declare function createSubmitPayload<Model extends Record<string, unknown>>(schema: FormSchema, model: Model): Partial<Model>;

/** 根据 Schema 默认值补齐表单初值，不修改传入的 seed。 */
declare function createInitialFormValues(schema: Pick<FormSchema, 'fields'>, seed?: Record<string, unknown>): Record<string, unknown>;

interface ActionExecutorOptions {
    expressionFunctions?: readonly ExpressionFunctionDefinition[];
}
interface ActionExecutor<Form extends FormScriptApi = FormScriptApi> {
    execute(action: FieldEventAction, context: ActionExecutionContext<Form>): Promise<void | false>;
}
/** 每个调用方拥有独立能力列表；重复标识直接报错。 */
declare function createActionExecutor<Form extends FormScriptApi = FormScriptApi>(actions?: readonly ActionRuntimeDefinition<object, Form>[], options?: ActionExecutorOptions): ActionExecutor<Form>;

/** 表单只是变量来源之一；通用编辑器和引擎不读取 Schema。 */
declare function createFormExpressionVariables(options: {
    schema: FormSchema;
    fields: readonly FieldDefinition[];
    root?: string;
}): ExpressionVariableDefinition[];

export { ActionDefinition, ActionExecutionContext, ActionRuntimeDefinition, EventSource, ExpressionFunctionDefinition, ExpressionVariableDefinition, FieldDefinition, FieldDevice, FieldEventAction, FieldEventConfig, FieldNode, FormConfig, FormSchema, FormScriptApi, HttpScriptResponse, JsonValue, OptionDataSourceError, SchemaValidationError, ScriptRuntime, StyleSystemConfig, VALIDATOR_KIND_ORDER, ValidatorRule, collectEventBindings, createActionExecutor, createDataSourceId, createDataSourceResolver, createFieldId, createFormExpressionVariables, createInitialFormValues, createSubmitPayload, defineConfig, defineFieldLocale, defineIcons, defineMessages, extractData, hasRequiredValidator, inspectOptionsData, isFieldPropApplicable, mapOptionsData, mergeDataSources, normalizeValidators, parseDataPath, readEventConfig, resolveContainerStyles, resolveFieldControlProps, resolveFieldPresentation, resolveFieldStyles, resolveFormStyles, updateEventConfig, useFieldLocale, validateSchema };
export type { ActionExecutor, ActionExecutorOptions, BuiltinValidatorKind, ConfigValue, DataSource, DataSourceBase, DataSourceExecutionResult, DataSourceOption, DataSourceProvider, DataSourceResolver, DesignerConfig, EventBinding, FieldLocaleDefinition, HttpBody, HttpDataSource, IconCatalog, IconOption, OptionDataErrorCode, OptionPropertySuggestion, OptionsDataInspection, OptionsDataSource, OptionsDataSourceMapping, OptionsMode, PaletteGroupDefinition, RequestEntry, ResolvedOptionsData, ResolvedStyles, SchemaIssue, ScriptHandler, StaticDataSource, ValidateResult };
