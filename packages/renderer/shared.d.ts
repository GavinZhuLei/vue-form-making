/*! @form-making/renderer v4.0.0-beta.4 | Apache-2.0 License | https://form.making.link */
import * as vue from 'vue';
import { Ref, Component, ComputedRef } from 'vue';
import * as _form_making_ui_provider from '@form-making/ui/provider';
import { createLocales } from '@form-making/core/internal/locale';
import { b as RendererMessages, c as RendererTranslate } from './types/DqObEjWG.js';
export { R as RendererLocale, a as RendererMessageKey } from './types/DqObEjWG.js';
import { FieldValueType, IconCatalog, IconOption, FormSchema, FieldDefinition, FieldDevice, FieldNode, FieldPrintProps, PanelConfigContext } from '@form-making/core';

declare const rendererComposer: ReturnType<typeof createLocales<RendererMessages>>;
/** Renderer 运行时文案统一跟随 ConfigProvider 当前语言。 */
declare function useRendererLocale(): {
    t: RendererTranslate;
    locale: Readonly<vue.Ref<_form_making_ui_provider.UiLocale, _form_making_ui_provider.UiLocale>>;
};

type ForwardOptions = {
    include?: readonly string[];
    exclude?: readonly string[];
};
/** 作为组件函数 ref 使用。普通 setup 组件须通过 include 指定可转发的方法。 */
declare function useForwardMethods(options?: ForwardOptions): (instance: unknown) => void;

/** 所属表单重置或替换外部数据时变化，供控件清理与模型值无关的临时状态。 */
declare function useFormResetKey(): Readonly<Ref<number>>;

declare const valueEvents: {
    change: {
        label: string;
        componentEvent: string;
    };
};
declare const focusValueEvents: {
    focus: {
        label: string;
        componentEvent: string;
    };
    blur: {
        label: string;
        componentEvent: string;
    };
    change: {
        label: string;
        componentEvent: string;
    };
};
declare const clickEvents: {
    click: {
        label: string;
        componentEvent: string;
    };
};
declare const dialogEvents: {
    open: {
        label: string;
        componentEvent: string;
    };
    confirm: {
        label: string;
        componentEvent: string;
    };
    cancel: {
        label: string;
        componentEvent: string;
    };
    close: {
        label: string;
        componentEvent: string;
    };
};

/** 选项组字段共用的默认选项模板；label 按当前语言解析，value 保持稳定。 */
declare function createDefaultOptions(labelFor: (index: number) => string, count?: number): Array<{
    label: string;
    value: string;
}>;

/** 选项值类型不唯一或选项尚未加载时使用 object，以文本转换覆盖多种值。 */
declare function optionValueType(options: unknown): FieldValueType;

/** 选项值仅允许字符串或有限数字，不在这里检查异步选项的成员关系。 */
declare function isOptionValue(value: unknown): boolean;
declare function isOptionValueArray(value: unknown): boolean;
declare function isObjectRecord(value: unknown): boolean;

/** 运行期诊断使用反射调用，避免被常见的删除 Console 构建规则识别。 */
declare function reportRuntimeError(title: string, detail: unknown): void;

/** 读取当前目录，并按消费方的语言解析图标名称和分类。 */
declare function useIconCatalog(): vue.ComputedRef<Readonly<Record<string, IconOption<Component>>>>;
/** 未显式配置时继承最近一层目录，内置预览因此与外层共用图标。 */
declare function provideIconCatalog(icons: () => IconCatalog<Component> | undefined): void;
declare function useCatalogIcon(id: () => string | null | undefined): vue.ComputedRef<IconOption<Component> | undefined>;

declare const STYLE_SHEET_CHANGE_EVENT = "fm-style-sheet-change";
interface ScopedStyleChunk {
    key: string;
    css: string;
    selector?: string;
    declarations?: string;
    remainder?: string;
}
/** 浏览器使用 CSSOM 增量维护；SSR 与缺少 CSSOM 的测试环境保留文本输出。 */
declare function createStyleSheetDirective(): {
    mounted(element: HTMLStyleElement, binding: {
        value: readonly ScopedStyleChunk[];
    }): void;
    updated(element: HTMLStyleElement, binding: {
        value: readonly ScopedStyleChunk[];
    }): void;
    beforeUnmount(element: HTMLStyleElement): void;
    getSSRProps(): {};
};
/** 按节点缓存响应式编译结果；局部编辑不重新读取其他节点的样式记录。 */
declare function useScopedStyleChunks(schema: () => FormSchema, scope: string, fields: () => ReadonlyMap<string, FieldDefinition>, device: () => FieldDevice): ComputedRef<ScopedStyleChunk[]>;

type Value = Record<string, number>;
interface PaginationFieldProps {
    pageKey?: string;
    pageSizeKey?: string;
    defaultValue?: Value;
    total?: number;
    pageSizeOptions?: number[];
    showTotal?: boolean;
    showSizeChanger?: boolean;
    showQuickJumper?: boolean;
}
declare function validKeys(props?: PaginationFieldProps): boolean;
declare function validValue(value: unknown, field: FieldNode): boolean;
declare function validOptions(value: unknown): value is number[];
declare function normalizeKey({ field, name, value }: PanelConfigContext): string;
declare function normalizeDefault({ field, value }: PanelConfigContext): unknown;
declare function normalizeValue(value: unknown, field: FieldNode): {
    value: {
        [x: string]: number;
    };
    events: {
        pageChange: number;
    };
} | undefined;
declare function printComponent({ value, fieldProps }: FieldPrintProps): string;
declare const paginationRules: {
    normalizeValue: typeof normalizeValue;
    printComponent: typeof printComponent;
    validKeys: typeof validKeys;
    validValue: typeof validValue;
    validOptions: typeof validOptions;
    normalizeKey: typeof normalizeKey;
    normalizeDefault: typeof normalizeDefault;
};
type Emit = {
    (event: 'update:modelValue', value: Value): void;
    (event: 'pageChange', value: number): void;
    (event: 'pageSizeChange', value: number): void;
    (event: 'blur'): void;
};
declare function usePaginationField(props: PaginationFieldProps & {
    modelValue?: Value | null;
    disabled?: boolean;
}, emit: Emit): {
    current: vue.ComputedRef<number>;
    pageSize: vue.ComputedRef<number>;
    total: vue.ComputedRef<number | undefined>;
    displayTotal: vue.ComputedRef<number>;
    options: vue.ComputedRef<number[]>;
    setTotal: (value: number) => void;
    setPage: (value: number) => void;
    setPageSize: (value: number) => void;
    vPaginationBlur: {
        mounted(root: HTMLElement): void;
        beforeUnmount(root: HTMLElement): void;
    };
};

export { RendererMessages, RendererTranslate, STYLE_SHEET_CHANGE_EVENT, clickEvents, createDefaultOptions, createStyleSheetDirective, dialogEvents, focusValueEvents, isObjectRecord, isOptionValue, isOptionValueArray, optionValueType, paginationRules, provideIconCatalog, rendererComposer, reportRuntimeError, useCatalogIcon, useFormResetKey, useForwardMethods, useIconCatalog, usePaginationField, useRendererLocale, useScopedStyleChunks, valueEvents };
export type { PaginationFieldProps };
