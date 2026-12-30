/*! @form-making/ui v1.0.0-beta.5 | Apache-2.0 License | https://form.making.link */
import * as vue from 'vue';
import { Ref } from 'vue';

type DeepPartial<T> = {
    [K in keyof T]?: T[K] extends readonly unknown[] ? T[K] : T[K] extends object ? DeepPartial<T[K]> : T[K];
};
interface UiMessages {
    sheet: {
        title: string;
        description: string;
    };
    sidebar: {
        title: string;
        description: string;
        toggle: string;
    };
    image: {
        preview: string;
        loading: string;
        previous: string;
        next: string;
        zoomIn: string;
        zoomOut: string;
        rotateLeft: string;
        rotateRight: string;
        flipX: string;
        flipY: string;
        reset: string;
    };
    upload: {
        select: string;
        selectFolder: string;
        selectOrPaste: string;
        drop: string;
        uploading: string;
        uploadFailed: string;
        noAction: string;
        preview: string;
        download: string;
        remove: string;
    };
    alert: {
        close: string;
    };
    card: {
        moreActions: string;
    };
    input: {
        clear: string;
    };
    autoComplete: {
        empty: string;
        loading: string;
    };
    numberInput: {
        increase: string;
        decrease: string;
    };
    select: {
        empty: string;
        remove: string;
        more: string;
    };
    pagination: {
        label: string;
        previous: string;
        next: string;
        page: string;
        more: string;
        total: string;
        pageSize: string;
        perPage: string;
        jump: string;
        suffix: string;
    };
    dialog: {
        title: string;
        description: string;
        close: string;
        cancel: string;
        confirm: string;
    };
    datePicker: {
        placeholder: string;
        endPlaceholder: string;
        dateTimePlaceholder: string;
        dateTimeEndPlaceholder: string;
        startTime: string;
        endTime: string;
        selectStartDateFirst: string;
        selectEndDateFirst: string;
        calendarLabel: string;
        today: string;
        now: string;
        clear: string;
        confirm: string;
        remove: string;
        invalid: string;
        previous: string;
        next: string;
        previousYear: string;
        nextYear: string;
    };
    timePicker: {
        placeholder: string;
        now: string;
        clear: string;
        confirm: string;
        invalid: string;
    };
    tree: {
        ariaLabel: string;
        empty: string;
        expand: string;
        collapse: string;
    };
    treeSelect: {
        searchPlaceholder: string;
    };
    cascader: {
        placeholder: string;
        panelLabel: string;
        searchPlaceholder: string;
        empty: string;
        loading: string;
        loadError: string;
        retry: string;
        level: string;
        partial: string;
    };
}
interface UiLocale {
    code: string;
    /** UI 原语文案；允许自定义语言只覆盖部分键。 */
    ui?: DeepPartial<UiMessages>;
    fallback?: UiLocale;
}
/** 保留调用方扩展字段，同时校验 UI 语言包的基础契约。 */
declare function defineLocale<const T extends UiLocale>(locale: T): T;

/** 返回从当前语言到最终兜底语言的链，并自动补上内置中文。 */
declare function resolveLocaleChain(locale: UiLocale): UiLocale[];
declare function resolveUiMessages(locale: UiLocale): UiMessages;

type UiTheme = 'light' | 'dark' | 'system';
type ResolvedUiTheme = 'light' | 'dark';
type UiSize = 'xs' | 'sm' | 'md' | 'lg';
/**
 * 主色与主色背景上的文字、图标颜色，由调用方成对定义。
 *
 * 值应为合法 CSS 颜色，会直接写入 --primary /
 * --primary-foreground 语义变量; Tailwind utility (bg-primary / text-primary
 * -foreground / ring / border-primary ...) 通过 @theme inline 引用同一变量,
 * 因此设置后整站包含 portal 弹层都会跟着换色.
 *
 * 显式前景色优先；未指定时根据主色背景与黑白文字的实际对比度自动选择。
 */
interface UiPrimary {
    /** 主色，对应 --primary。 */
    primary: string;
    /** 主色背景上的文字和图标颜色，对应 --primary-foreground；省略时自动计算。 */
    primaryForeground?: string;
}
/** 分别提供明暗主题的颜色对；未指定 dark 时整对沿用 light。 */
interface UiPrimaryTheme {
    light: UiPrimary;
    dark?: UiPrimary;
}
/** 字符串自动计算前景色；对象可显式覆盖前景色，也可分别提供明暗主色。 */
type UiPrimaryInput = string | UiPrimary | UiPrimaryTheme;
interface ConfigProviderContext {
    /** 当前生效的语言包。 */
    locale: Readonly<Ref<UiLocale>>;
    /** 解析后的实际主题 (system 解析为 light / dark). 内部组件挑色用这个. */
    resolvedTheme: Readonly<Ref<ResolvedUiTheme>>;
    /** 调用方原始 theme prop, 含 system. 切换按钮 / 调试用. */
    theme: Readonly<Ref<UiTheme>>;
    /** 默认控件尺寸. 单个组件 size prop 优先于此. */
    size: Readonly<Ref<UiSize>>;
    /**
     * 当前生效的主体色配置，由最近一层
     * <ConfigProvider primary=...> 决定; 未设置时为 undefined, 主体色回落到
     * style.css :root / .dark 里的默认值.
     */
    primary: Readonly<Ref<UiPrimaryInput | undefined>>;
    /** 可选的局部浮层容器；未配置时浮层使用页面视口。 */
    overlayContainer?: Readonly<Ref<HTMLElement | null>>;
}

type __VLS_Props = {
    /** 主题模式. 'system' 跟随 prefers-color-scheme. 不传则继承祖先. */
    theme?: UiTheme;
    /** 默认控件尺寸. 不传则继承祖先. */
    size?: UiSize;
    /**
     * 是否切换 `.dark` 类。顶层默认 true，嵌套时默认 false，可显式覆盖。
     *
     * 真值时同时给挂载节点与 `document.documentElement` 切类:
     *  - 挂载节点: 让局部范围 (例如 demo 区域) 的 utility class 命中 dark.
     *  - documentElement: 让 reka-ui SelectContent 等 Teleport 到 body 的
     *    portal 弹层也能命中 dark token (popover 主题色).
     */
    applyClass?: boolean;
    /**
     * 主体色。字符串自动计算前景色；对象通过 primaryForeground 显式覆盖，
     * 也可通过 light / dark 分别指定主色配置。
     * 界面基础色由主色计算，浅色和深色主题使用同一个基础色值。
     * 未传时继承上级；没有上级时使用样式表默认值。applyClass 生效时也同步到
     * documentElement，使传送到 body 的弹层使用同一主色。
     */
    primary?: UiPrimaryInput;
    /** 当前语言包。不传则继承祖先，没有祖先时使用 zh-CN。 */
    locale?: UiLocale;
    /** 将弹层限制在指定的定位容器内；null 恢复页面视口。 */
    overlayContainer?: HTMLElement | null;
};
declare var __VLS_1: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_base: vue.DefineComponent<__VLS_Props, {
    resolvedTheme: vue.Ref<ResolvedUiTheme, ResolvedUiTheme>;
}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    primary: UiPrimaryInput;
    size: UiSize;
    locale: UiLocale;
    theme: UiTheme;
    applyClass: boolean;
    overlayContainer: HTMLElement | null;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;

type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

/**
 * 组件内部读取 <ConfigProvider> 上下文. 未包裹时退化为默认值
 * (theme=light, size=md), 保证零配置使用可行.
 */
declare function useConfigProvider(): ConfigProviderContext;

interface PrimaryColorContext {
    background?: string;
    resolveColor?: (color: string) => string;
}
/** 显式前景色优先，否则根据当前主题实际使用的主色自动计算。 */
declare function resolvePrimaryVars(primary: UiPrimaryInput, theme: 'light' | 'dark', context?: PrimaryColorContext): {
    bg: string;
    fg: string;
};

export { _default as ConfigProvider, defineLocale, resolveLocaleChain, resolvePrimaryVars, resolveUiMessages, useConfigProvider };
export type { ConfigProviderContext, DeepPartial, ResolvedUiTheme, UiLocale, UiMessages, UiPrimary, UiPrimaryInput, UiPrimaryTheme, UiSize, UiTheme };
