/*! @form-making/designer v4.0.0-beta.5 | Apache-2.0 License | https://form.making.link */
import * as vue from 'vue';
import { Component, Ref, ComputedRef } from 'vue';
import { FormSchema, ValidateResult, DesignerConfig, IconCatalog, HttpDataSource, FieldEventAction, FieldNode, ActionTarget, FieldDefinition, ScriptApiRegistry, ActionDefinition, ExpressionFunctionDefinition, FieldPosition, FieldContainerPatch, ValidatorRule, FieldState, FormStyleSheet, DataSource, FieldIcon, ExpressionContext, ExpressionValue, ExpressionEvaluationOptions } from '@form-making/core';
export { ActionTarget, DesignerConfig, FieldDefinition, FieldIcon, FormSchema } from '@form-making/core';
import * as zod from 'zod';
import { UiLocale, DeepPartial, SelectOptionsProp, TreeNode, TreeKey, InputSize } from '@form-making/ui';
import { DesignerMessages } from './locale/zh-CN.js';

interface DesignerApi {
    openDataSource: () => void;
    openStyleSheet: () => void;
    openImport: () => void;
    openExport: () => void;
    getSchema: () => FormSchema;
    setSchema: (schema: FormSchema, options?: {
        clearHistory?: boolean;
    }) => ValidateResult;
}
interface CanvasScrollToOptions {
    behavior?: ScrollBehavior;
    block?: ScrollLogicalPosition;
    inline?: ScrollLogicalPosition;
}
interface FormDesignerExpose {
    readonly api: DesignerApi;
    scrollToSelected: (options?: CanvasScrollToOptions) => boolean;
}

type __VLS_Slots$1 = {
    toolbar?: () => unknown;
};
type __VLS_Props$a = {
    /** 初始 Schema；存在有效本地缓存时优先使用缓存。 */
    schema: FormSchema;
    /** 字段、物料库和预览等配置；默认使用公共渲染器预览，可通过 config.previewComponent 覆盖。 */
    config: DesignerConfig;
    /** 属性编辑、画布和预览共用的图标目录。 */
    icons?: IconCatalog<Component>;
};
declare const __VLS_base$1: vue.DefineComponent<__VLS_Props$a, FormDesignerExpose, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    change: (schema: FormSchema) => any;
    "update:schema": (schema: FormSchema) => any;
    "preview-submit": (payload: {
        value: Record<string, unknown>;
        outcome: {
            valid: boolean;
            errors: Array<{
                path: string[];
                message: string;
                kind?: string;
            }>;
        };
    }) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$a> & Readonly<{
    onChange?: ((schema: FormSchema) => any) | undefined;
    "onUpdate:schema"?: ((schema: FormSchema) => any) | undefined;
    "onPreview-submit"?: ((payload: {
        value: Record<string, unknown>;
        outcome: {
            valid: boolean;
            errors: Array<{
                path: string[];
                message: string;
                kind?: string;
            }>;
        };
    }) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$d: __VLS_WithSlots$1<typeof __VLS_base$1, __VLS_Slots$1>;
declare const _default$d: typeof __VLS_export$d;

type __VLS_WithSlots$1<T, S> = T & {
    new (): {
        $slots: S;
    };
};

interface DataSourceSaveOptions {
    dataSources: HttpDataSource[];
}

type __VLS_Props$9 = {
    open: boolean;
    action?: FieldEventAction;
    node?: FieldNode;
    schema: FormSchema;
    targets: ActionTarget[];
    fields?: FieldDefinition[];
    api?: ScriptApiRegistry;
    actions?: ActionDefinition[];
    expressionFunctions?: readonly ExpressionFunctionDefinition[];
    eventLabel?: string;
    previousActions?: FieldEventAction[];
};
declare const __VLS_export$c: vue.DefineComponent<__VLS_Props$9, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    save: (action: {
        id: string;
        type: string;
        params: Record<string, zod.JSONType>;
        condition?: string | undefined;
        onError?: "stop" | "continue" | undefined;
    }, options?: DataSourceSaveOptions | undefined) => any;
    "update:open": (value: boolean) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$9> & Readonly<{
    onSave?: ((action: {
        id: string;
        type: string;
        params: Record<string, zod.JSONType>;
        condition?: string | undefined;
        onError?: "stop" | "continue" | undefined;
    }, options?: DataSourceSaveOptions | undefined) => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$c: typeof __VLS_export$c;

declare function useDesigner(target?: Readonly<Ref<FormDesignerExpose | null | undefined>>): DesignerApi;

/**
 * 路径串行工具. 用于在 DOM dataset 中编码 schema 路径与反查.
 */
type Path = string[];

type DesignerOp = {
    kind: 'update-position';
    path: Path;
    index: number;
    position: FieldPosition | null;
} | ({
    kind: 'update-container';
    path: Path;
    index: number;
} & FieldContainerPatch) | {
    kind: 'update-action-children';
    path: Path;
    index: number;
    actionChildren: NonNullable<FieldNode['actionChildren']>;
} | {
    kind: 'insert';
    path: Path;
    index: number;
    node: FieldNode;
} | {
    kind: 'remove';
    path: Path;
    index: number;
} | {
    kind: 'move';
    fromPath: Path;
    fromIndex: number;
    toPath: Path;
    toIndex: number;
    position?: FieldPosition;
} | {
    kind: 'update-props';
    path: Path;
    index: number;
    props: Record<string, unknown>;
} | {
    kind: 'update-meta';
    path: Path;
    index: number;
    meta: Record<string, unknown>;
} | {
    kind: 'update-validators';
    path: Path;
    index: number;
    validators: ValidatorRule[];
} | {
    kind: 'update-events';
    path: Path;
    index: number;
    events: Record<string, unknown>;
} | {
    kind: 'update-styles';
    path: Path;
    index: number;
    styles: Record<string, unknown>;
} | {
    kind: 'update-container-styles';
    path: Path;
    index: number;
    containerStyles: Record<string, unknown>;
} | {
    kind: 'update-field';
    path: Path;
    index: number;
    field: {
        name?: string;
        bind?: boolean;
        dynamicValue?: FieldNode['dynamicValue'];
        submit?: boolean;
        styles?: Record<string, unknown>;
        containerStyles?: Record<string, unknown>;
        css?: string | null;
        containerCss?: string | null;
        styleClass?: string[] | null;
        containerStyleClass?: string[] | null;
    };
} | {
    kind: 'update-state';
    path: Path;
    index: number;
    state: FieldState | undefined;
} | {
    kind: 'update-form';
    form: FormSchema['form'];
} | {
    kind: 'update-style-sheet';
    styleSheet: FormStyleSheet | undefined;
} | {
    kind: 'save-data-source';
    source: DataSource;
} | {
    kind: 'remove-data-source';
    id: string;
} | {
    kind: 'replace';
    schema: FormSchema;
};

/** 属性面板当前字段的节点位置和操作方法。 */
interface FieldContext {
    /** 当前选中节点，供读取；修改必须走 applyOp/previewOp，禁止直接修改。 */
    node: FieldNode;
    /** 节点所在数组的路径，配合 index 定位；例如 ['fields', '0', 'children']。 */
    path: string[];
    /** 节点在容器中的 index. */
    index: number;
    /** 写 schema (走 undo 栈). */
    applyOp: (op: DesignerOp) => void;
    /** 开始连续属性编辑；与 previewOp / flushPropEdit 配合合并为一步历史。 */
    beginPropEdit: () => void;
    previewOp: (op: DesignerOp) => void;
    flushPropEdit: () => void;
}
/** 返回响应式字段上下文；异步回调中应重新读取 .value。 */
declare function useFieldContext(): ComputedRef<FieldContext>;

interface DesignerLocale extends UiLocale {
    /** Designer 固定界面文案；允许自定义语言只覆盖部分键。 */
    designer?: DeepPartial<DesignerMessages>;
    fallback?: DesignerLocale;
}

type __VLS_Props$8 = {
    /** 单选值；清空时为 null，由调用方决定是否写入 Schema。 */
    modelValue?: unknown;
    /** 显式配置时作为空值的展示回退，不写回 modelValue。 */
    defaultValue?: unknown;
    /** 扁平或分组选项，由 setterProps.options 传入。 */
    options?: SelectOptionsProp<unknown>;
    /** 默认下拉选择；按钮和分段模式将选项平铺为互斥选项。 */
    mode?: 'select' | 'button' | 'segmented';
    placeholder?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg';
};
declare const __VLS_export$b: vue.DefineComponent<__VLS_Props$8, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: () => any;
    focus: () => any;
    "update:modelValue": (v: unknown) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$8> & Readonly<{
    onBlur?: (() => any) | undefined;
    onFocus?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((v: unknown) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$b: typeof __VLS_export$b;

interface TreeIconOption extends TreeNode {
    icon?: FieldIcon;
    scopeLabel?: string;
    scopeHint?: string;
    children?: TreeIconOption[];
}
type __VLS_Props$7 = {
    modelValue?: unknown;
    options?: TreeIconOption[];
    placeholder?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg';
};
declare const __VLS_export$a: vue.DefineComponent<__VLS_Props$7, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: () => any;
    focus: () => any;
    "update:modelValue": (value: TreeKey[]) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$7> & Readonly<{
    onBlur?: (() => any) | undefined;
    onFocus?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((value: TreeKey[]) => any) | undefined;
}>, {
    size: "xs" | "sm" | "md" | "lg";
    options: TreeIconOption[];
    placeholder: string;
    modelValue: undefined;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$a: typeof __VLS_export$a;

type LengthUnit = 'px' | '%' | 'auto' | 'full';
type LengthSetterSize = 'xs' | 'sm' | 'md' | 'lg';
type __VLS_Props$6 = {
    id?: string;
    modelValue?: string | number | null;
    size?: LengthSetterSize;
    disabled?: boolean;
    min?: number;
    integer?: boolean;
    /** 可选单位与状态；默认保持 px、百分比和自适应。 */
    units?: LengthUnit[];
};
declare const __VLS_export$9: vue.DefineComponent<__VLS_Props$6, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: () => any;
    focus: () => any;
    "update:modelValue": (value: string | number | undefined, source?: "unit" | undefined) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$6> & Readonly<{
    onBlur?: (() => any) | undefined;
    onFocus?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((value: string | number | undefined, source?: "unit" | undefined) => any) | undefined;
}>, {
    id: string;
    size: LengthSetterSize;
    min: number;
    modelValue: string | number | null;
    units: LengthUnit[];
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$9: typeof __VLS_export$9;

type __VLS_Props$5 = {
    modelValue?: string | number;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    trim?: boolean;
    allowEmpty?: boolean;
    /** 失焦时拒绝与其他配置冲突的值，恢复上次提交的内容。 */
    excludedValues?: readonly string[];
    disabled?: boolean;
};
declare const __VLS_export$8: vue.DefineComponent<__VLS_Props$5, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: () => any;
    focus: () => any;
    "update:modelValue": (v: string) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$5> & Readonly<{
    onBlur?: (() => any) | undefined;
    onFocus?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((v: string) => any) | undefined;
}>, {
    size: "xs" | "sm" | "md" | "lg";
    disabled: boolean;
    trim: boolean;
    modelValue: string | number;
    allowEmpty: boolean;
    excludedValues: readonly string[];
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$8: typeof __VLS_export$8;

type __VLS_Props$4 = {
    modelValue?: string | number;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    placeholder?: string;
    /** 始终显示编辑态，供选项展开区复用。 */
    editing?: boolean;
    disabled?: boolean;
    autofocus?: boolean;
};
declare const __VLS_export$7: vue.DefineComponent<__VLS_Props$4, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: () => any;
    focus: () => any;
    "update:modelValue": (value: string) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$4> & Readonly<{
    onBlur?: (() => any) | undefined;
    onFocus?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {
    size: "xs" | "sm" | "md" | "lg";
    placeholder: string;
    modelValue: string | number;
    autofocus: boolean;
    editing: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$7: typeof __VLS_export$7;

type __VLS_Props$3 = {
    modelValue?: number | null;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    min?: number;
    max?: number;
    /** 是否只允许整数；栅格跨度、偏移等离散值应开启。 */
    integer?: boolean;
    /** 是否展示数字增减控制按钮。 */
    controls?: boolean;
    /** 控制按钮与键盘上下键的增减步长。 */
    step?: number;
    /** 数字输入框右侧的行内说明，例如单位。 */
    inlineStart?: string;
    inlineEnd?: string;
    /** 清空后提交时是否恢复 defaultValue。 */
    restoreDefaultOnEmpty?: boolean;
    /** 空值时仅用于回显；开启 restoreDefaultOnEmpty 后由输入框在清空提交时写回。 */
    defaultValue?: number;
    disabled?: boolean;
};
declare const __VLS_export$6: vue.DefineComponent<__VLS_Props$3, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: () => any;
    focus: () => any;
    "update:modelValue": (v: number | undefined) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$3> & Readonly<{
    onBlur?: (() => any) | undefined;
    onFocus?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((v: number | undefined) => any) | undefined;
}>, {
    size: "xs" | "sm" | "md" | "lg";
    disabled: boolean;
    min: number;
    max: number;
    defaultValue: number;
    modelValue: number | null;
    inlineStart: string;
    inlineEnd: string;
    integer: boolean;
    controls: boolean;
    step: number;
    restoreDefaultOnEmpty: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$6: typeof __VLS_export$6;

type __VLS_Props$2 = {
    modelValue?: boolean | null;
    /** 显式配置时作为空值的展示回退，不写回 modelValue。 */
    defaultValue?: boolean;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    disabled?: boolean;
};
declare const __VLS_export$5: vue.DefineComponent<__VLS_Props$2, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: () => any;
    focus: () => any;
    "update:modelValue": (v: boolean) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$2> & Readonly<{
    onBlur?: (() => any) | undefined;
    onFocus?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((v: boolean) => any) | undefined;
}>, {
    size: "xs" | "sm" | "md" | "lg";
    disabled: boolean;
    defaultValue: boolean;
    modelValue: boolean | null;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$5: typeof __VLS_export$5;

interface Option {
    label: string;
    value: string | number;
    description?: string;
    disabled?: boolean;
}
type __VLS_Props$1 = {
    modelValue?: Option[];
    size?: 'xs' | 'sm' | 'md' | 'lg';
    /** 是否支持选项描述 (展开区里的描述 textarea); 某些字段 (如 select) 不需要时可关掉. */
    showDescription?: boolean;
    /** 层级选择字段只允许绑定数据源，不展示手动配置入口。 */
    dataSourceOnly?: boolean;
    /** 数据源节点可通过 children 路径递归映射。 */
    showChildren?: boolean;
};
declare const __VLS_export$4: vue.DefineComponent<__VLS_Props$1, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: () => any;
    focus: () => any;
    "update:modelValue": (v: Option[]) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$1> & Readonly<{
    onBlur?: (() => any) | undefined;
    onFocus?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((v: Option[]) => any) | undefined;
}>, {
    size: "xs" | "sm" | "md" | "lg";
    modelValue: Option[];
    showDescription: boolean;
    dataSourceOnly: boolean;
    showChildren: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$4: typeof __VLS_export$4;

interface ChildProperty {
    name: string;
    label: string;
    setter: unknown;
    setterProps?: Record<string, unknown>;
    fallbackProps?: string[];
    required?: boolean;
}
type __VLS_Props = {
    modelValue?: unknown;
    childType?: string;
    createProps?: Record<string, unknown>;
    properties?: ChildProperty[];
    minCount?: number;
    maxCount?: number;
    sortable?: boolean;
    disabled?: boolean;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    defaultItem?: {
        valueProp: string;
        parentProp: string;
    };
};
declare const __VLS_export$3: vue.DefineComponent<__VLS_Props, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    blur: () => any;
    focus: () => any;
    "update:modelValue": (args_0: unknown) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props> & Readonly<{
    onBlur?: (() => any) | undefined;
    onFocus?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((args_0: unknown) => any) | undefined;
}>, {
    properties: ChildProperty[];
    size: "xs" | "sm" | "md" | "lg";
    disabled: boolean;
    sortable: boolean;
    modelValue: undefined;
    maxCount: number;
    childType: string;
    createProps: Record<string, unknown>;
    minCount: number;
    defaultItem: {
        valueProp: string;
        parentProp: string;
    };
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$3: typeof __VLS_export$3;

interface ExpressionEditorProps {
    modelValue: string;
    context: ExpressionContext;
    values?: Readonly<Record<string, ExpressionValue>>;
    evaluationOptions?: ExpressionEvaluationOptions;
}
interface ExpressionEditorDialogProps extends ExpressionEditorProps {
    open: boolean;
    title?: string;
    width?: string | number;
}
interface ExpressionInputProps extends Omit<ExpressionEditorDialogProps, 'open'> {
    placeholder?: string;
    ariaLabel?: string;
    size?: InputSize;
    disabled?: boolean;
    readonly?: boolean;
    /** 有值时显示清空按钮，默认开启；禁用或只读时隐藏。 */
    clearable?: boolean;
    /** 展示行数上限，默认单行省略；不改变保存的源码。 */
    maxRows?: 1 | 2 | 3;
}

declare const __VLS_export$2: vue.DefineComponent<ExpressionEditorProps, {
    validate: () => boolean;
    focus: () => void | undefined;
}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    save: () => any;
    "update:modelValue": (value: string) => any;
    "update:valid": (valid: boolean) => any;
}, string, vue.PublicProps, Readonly<ExpressionEditorProps> & Readonly<{
    onSave?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
    "onUpdate:valid"?: ((valid: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$2: typeof __VLS_export$2;

type __VLS_Slots = {
    trigger?: () => unknown;
};
declare const __VLS_base: vue.DefineComponent<ExpressionEditorDialogProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    confirm: (value: string) => any;
    "update:modelValue": (value: string) => any;
    "update:open": (open: boolean) => any;
}, string, vue.PublicProps, Readonly<ExpressionEditorDialogProps> & Readonly<{
    onConfirm?: ((value: string) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
    "onUpdate:open"?: ((open: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default$1: typeof __VLS_export$1;

type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const __VLS_export: vue.DefineComponent<ExpressionInputProps, {
    focus: () => void | undefined;
}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    clear: () => any;
    confirm: (source: string) => any;
    "update:modelValue": (source: string) => any;
}, string, vue.PublicProps, Readonly<ExpressionInputProps> & Readonly<{
    onClear?: (() => any) | undefined;
    onConfirm?: ((source: string) => any) | undefined;
    "onUpdate:modelValue"?: ((source: string) => any) | undefined;
}>, {
    disabled: boolean;
    readonly: boolean;
    clearable: boolean;
    maxRows: 1 | 2 | 3;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;

export { _default$c as ActionConfigDialog, _default$5 as BooleanSetter, _default$3 as ChildListSetter, _default$b as EnumSetter, _default$2 as ExpressionEditor, _default$1 as ExpressionEditorDialog, _default as ExpressionInput, _default$d as FormDesigner, _default$9 as LengthSetter, _default$6 as NumberSetter, _default$4 as OptionsSetter, _default$8 as StringSetter, _default$7 as TextSetter, _default$a as TreeMultiSelectSetter, useDesigner, useFieldContext };
export type { CanvasScrollToOptions, DesignerApi, DesignerLocale, DesignerOp, ExpressionEditorDialogProps, ExpressionEditorProps, ExpressionInputProps, FieldContext, FormDesignerExpose };
