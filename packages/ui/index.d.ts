/*! @form-making/ui v1.0.0-beta.5 | Apache-2.0 License | https://form.making.link */
import * as vue from 'vue';
import { InjectionKey, Ref, VNodeChild, StyleValue, HTMLAttributes, Component, ObjectDirective, ComputedRef } from 'vue';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { VariantProps } from 'class-variance-authority';
import { UiSize } from './provider/index.js';
export { ConfigProvider, ConfigProviderContext, DeepPartial, ResolvedUiTheme, UiLocale, UiMessages, UiPrimary, UiPrimaryInput, UiPrimaryTheme, UiTheme, defineLocale, resolveLocaleChain, resolvePrimaryVars, resolveUiMessages, useConfigProvider } from './provider/index.js';
import * as reka_ui from 'reka-ui';
import { AlertDialogProps as AlertDialogProps$1, AlertDialogTriggerProps, AlertDialogPortalProps, AlertDialogOverlayProps, AlertDialogContentProps, AlertDialogTitleProps, AlertDialogDescriptionProps, AlertDialogActionProps, AlertDialogCancelProps, SelectRootProps, SelectTriggerProps, SelectValueProps, SelectContentProps, SelectItemProps, SelectGroupProps, SelectLabelProps, SelectScrollUpButtonProps, SelectScrollDownButtonProps, TabsListProps, TabsRootProps, TabsTriggerProps, TabsContentProps, AccordionRootProps as AccordionRootProps$1, AccordionItemProps, AccordionHeaderProps, AccordionTriggerProps, AccordionContentProps, CollapsibleRootProps, CollapsibleTriggerProps, CollapsibleContentProps, SwitchRootProps, CheckboxRootProps, SliderRootProps, RadioGroupRootProps, RadioGroupItemProps, NavigationMenuRootProps as NavigationMenuRootProps$1, NavigationMenuListProps, NavigationMenuItemProps, NavigationMenuTriggerProps, NavigationMenuContentProps, NavigationMenuLinkProps, NavigationMenuViewportProps, NavigationMenuIndicatorProps, DialogRootProps, DialogTriggerProps, DialogContentProps, DialogOverlayProps, DialogCloseProps, DialogTitleProps, DialogDescriptionProps, DropdownMenuRootProps, DropdownMenuTriggerProps, DropdownMenuContentProps, DropdownMenuItemProps, DropdownMenuGroupProps, DropdownMenuSeparatorProps, DropdownMenuLabelProps, PopoverRootProps, PopoverTriggerProps, PopoverContentProps, PopoverPortalProps, TooltipRootProps, TooltipContentProps, TooltipProviderProps, TooltipTriggerProps, SplitterPanelProps, SplitterGroupProps, SplitterResizeHandleProps, ContextMenuContentProps, ContextMenuSubContentProps, ContextMenuItemProps, ContextMenuCheckboxItemProps, ContextMenuRadioItemProps, ContextMenuSubTriggerProps, ContextMenuLabelProps, ContextMenuSeparatorProps } from 'reka-ui';
export { ContextMenuGroup, ContextMenuPortal, ContextMenuRadioGroup, ContextMenuRoot, ContextMenuSub, ContextMenuTrigger, TreeItem, TreeRoot, TreeVirtualizer } from 'reka-ui';
import { ClassValue } from 'clsx';

type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';
interface BadgeProps {
    variant?: BadgeVariant;
    asChild?: boolean;
    class?: string;
}

declare var __VLS_8$Z: {};
declare var __VLS_10$7: {};
declare var __VLS_12$2: {};
type __VLS_Slots$25 = {} & {
    prefix?: (props: typeof __VLS_8$Z) => any;
} & {
    default?: (props: typeof __VLS_10$7) => any;
} & {
    suffix?: (props: typeof __VLS_12$2) => any;
};
declare const __VLS_base$25: vue.DefineComponent<BadgeProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<BadgeProps> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2z: __VLS_WithSlots$25<typeof __VLS_base$25, __VLS_Slots$25>;
declare const _default$2y: typeof __VLS_export$2z;

type __VLS_WithSlots$25<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$Y: {};
type __VLS_Slots$24 = {} & {
    default?: (props: typeof __VLS_8$Y) => any;
};
declare const __VLS_base$24: vue.DefineComponent<BadgeProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<BadgeProps> & Readonly<{}>, {
    variant: BadgeVariant;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2y: __VLS_WithSlots$24<typeof __VLS_base$24, __VLS_Slots$24>;
declare const _default$2x: typeof __VLS_export$2y;

type __VLS_WithSlots$24<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const buttonStyles: (props?: ({
    variant?: "link" | "default" | "secondary" | "destructive" | "outline" | "ghost" | null | undefined;
    size?: "xs" | "sm" | "md" | "lg" | null | undefined;
    shape?: "circle" | "default" | "round" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type ButtonVariant = NonNullable<VariantProps<typeof buttonStyles>['variant']>;
type ButtonSize = NonNullable<VariantProps<typeof buttonStyles>['size']>;
type ButtonShape = NonNullable<VariantProps<typeof buttonStyles>['shape']>;

type __VLS_Props$1v = {
    variant?: ButtonVariant;
    /** xs/sm/md/lg 分别为 24/28/32/36px；不传时取 ConfigProvider 的尺寸，默认 md。 */
    size?: ButtonSize;
    /** 默认使用圆角矩形。circle 为正圆，round 为全圆角。 */
    shape?: ButtonShape;
    /** 仅 as-child=false 时生效; 默认 'button' 防止表单内意外提交. */
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    /** 显示左侧 loader 并禁用交互 (不修改外观 token, 只追加图标). */
    loading?: boolean;
    /** 把样式合到子节点 (例如 <a>, <RouterLink>), button tag 不渲染. */
    asChild?: boolean;
    /** 自定义渲染 tag, 仅在 as-child=false 时生效. 默认 'button'. */
    as?: string;
    ariaPressed?: boolean | 'true' | 'false';
    ariaLabel?: string;
    /**
     * 是否按图标按钮渲染为方形。未传时，单个 svg、img、i 或组件节点会自动识别；
     * 若该组件实际包含文字，可显式传 false 关闭自动识别。
     */
    iconOnly?: boolean;
    class?: string;
};
declare var __VLS_13: {};
type __VLS_Slots$23 = {} & {
    default?: (props: typeof __VLS_13) => any;
};
declare const __VLS_base$23: vue.DefineComponent<__VLS_Props$1v, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1v> & Readonly<{}>, {
    loading: boolean;
    ariaLabel: string;
    variant: ButtonVariant;
    asChild: boolean;
    class: string;
    as: string;
    size: ButtonSize;
    type: "button" | "submit" | "reset";
    shape: ButtonShape;
    disabled: boolean;
    ariaPressed: boolean | "true" | "false";
    iconOnly: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2x: __VLS_WithSlots$23<typeof __VLS_base$23, __VLS_Slots$23>;
declare const _default$2w: typeof __VLS_export$2x;

type __VLS_WithSlots$23<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type ButtonGroupOrientation = 'horizontal' | 'vertical';
interface ButtonGroupProps {
    orientation?: ButtonGroupOrientation;
    class?: string;
}
interface ButtonGroupTextProps {
    asChild?: boolean;
    as?: string;
    class?: string;
}
interface ButtonGroupSeparatorProps {
    orientation?: ButtonGroupOrientation;
    class?: string;
}

declare var __VLS_1$q: {};
type __VLS_Slots$22 = {} & {
    default?: (props: typeof __VLS_1$q) => any;
};
declare const __VLS_base$22: vue.DefineComponent<ButtonGroupProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<ButtonGroupProps> & Readonly<{}>, {
    class: string;
    orientation: ButtonGroupOrientation;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2w: __VLS_WithSlots$22<typeof __VLS_base$22, __VLS_Slots$22>;
declare const _default$2v: typeof __VLS_export$2w;

type __VLS_WithSlots$22<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const __VLS_export$2v: vue.DefineComponent<ButtonGroupSeparatorProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<ButtonGroupSeparatorProps> & Readonly<{}>, {
    class: string;
    orientation: ButtonGroupOrientation;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$2u: typeof __VLS_export$2v;

declare var __VLS_8$X: {};
type __VLS_Slots$21 = {} & {
    default?: (props: typeof __VLS_8$X) => any;
};
declare const __VLS_base$21: vue.DefineComponent<ButtonGroupTextProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<ButtonGroupTextProps> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2u: __VLS_WithSlots$21<typeof __VLS_base$21, __VLS_Slots$21>;
declare const _default$2t: typeof __VLS_export$2u;

type __VLS_WithSlots$21<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type InputType = 'text' | 'password' | 'textarea';
type InputSize = 'xs' | 'sm' | 'md' | 'lg';
interface AutosizeOptions {
    /** 最小行数 (基线高度); 默认 1. minRows 1 且无用户 block addon 时基线高度对齐单行 input (按 size 24/28/32/36px 含边框). */
    minRows?: number;
    /** 最大行数上限; 超出滚动. 未设则不限高. */
    maxRows?: number;
}
/** autosize: true = 基线 1 行随内容增高 (rows 作为上限); 对象可显式指定 minRows / maxRows. */
type AutosizeProp = boolean | AutosizeOptions;
interface InputProps {
    modelValue?: string | number | null;
    type?: InputType;
    placeholder?: string;
    disabled?: boolean;
    readonly?: boolean;
    id?: string;
    /** 不传时跟随 <ConfigProvider>; 都没有时为 'md'. */
    size?: InputSize;
    clearable?: boolean;
    showCount?: boolean;
    maxlength?: number;
    minlength?: number;
    autofocus?: boolean;
    /** textarea 行数. 非 autosize 时为原生可见行数; autosize=true 时作为最大行数上限 (未设则不限); autosize 对象时忽略 (用 maxRows). */
    rows?: number;
    /** 仅 type='textarea' 时生效. true: 基线 1 行随内容增高, rows 作为上限; 传 {minRows, maxRows} 显式控制 (minRows 默认 1, maxRows 未设则不限). */
    autosize?: AutosizeProp;
    /** 非 textarea: 左侧前缀文字 (与 #inline-start 插槽同位, 插槽优先). */
    inlineStart?: string;
    /** 非 textarea: 左侧前缀 addon 容器样式。 */
    inlineStartClass?: string;
    /** 非 textarea: 右侧后缀文字 (与 #inline-end 插槽同位, 插槽优先). */
    inlineEnd?: string;
    /** 非 textarea: 右侧 addon 容器样式。 */
    inlineEndClass?: string;
    /** textarea: 顶部说明文字 (与 #block-start 插槽同位, 插槽优先). */
    blockStart?: string;
    /** textarea: 底部说明文字 (与 #block-end 插槽同位, 插槽优先). */
    blockEnd?: string;
    class?: string;
}

type __VLS_Slots$20 = {
    'inline-start'?: () => unknown;
    'inline-end'?: () => unknown;
    'block-start'?: () => unknown;
    'block-end'?: () => unknown;
};
declare const __VLS_base$20: vue.DefineComponent<InputProps, {
    focus: () => void | undefined;
    blur: () => void | undefined;
    select: () => void | undefined;
    clear(): void;
}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: (event: FocusEvent) => any;
    focus: (event: FocusEvent) => any;
    "update:modelValue": (value: string | number) => any;
}, string, vue.PublicProps, Readonly<InputProps> & Readonly<{
    onBlur?: ((event: FocusEvent) => any) | undefined;
    onFocus?: ((event: FocusEvent) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
}>, {
    placeholder: string;
    class: string;
    size: InputSize;
    type: InputType;
    disabled: boolean;
    id: string;
    modelValue: string | number | null;
    readonly: boolean;
    clearable: boolean;
    showCount: boolean;
    maxlength: number;
    minlength: number;
    autofocus: boolean;
    rows: number;
    autosize: AutosizeProp;
    inlineStart: string;
    inlineStartClass: string;
    inlineEnd: string;
    inlineEndClass: string;
    blockStart: string;
    blockEnd: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2t: __VLS_WithSlots$20<typeof __VLS_base$20, __VLS_Slots$20>;
declare const _default$2s: typeof __VLS_export$2t;

type __VLS_WithSlots$20<T, S> = T & {
    new (): {
        $slots: S;
    };
};

interface ImagePreviewItem {
    src: string;
    alt?: string;
}
interface ImagePreviewOptions {
    src?: string;
    minScale?: number;
    maxScale?: number;
    scaleStep?: number;
    wheel?: boolean;
    movable?: boolean;
}
interface ImageTransform {
    x: number;
    y: number;
    scale: number;
    rotate: number;
    flipX: boolean;
    flipY: boolean;
}
type ImageTransformAction = 'zoomIn' | 'zoomOut' | 'wheel' | 'doubleClick' | 'rotateLeft' | 'rotateRight' | 'flipX' | 'flipY' | 'move' | 'reset';
type ImagePlaceholder = boolean | {
    progress?: boolean | {
        percent: number;
    };
};
interface ImageProps {
    src: string;
    alt?: string;
    fallback?: string;
    placeholder?: ImagePlaceholder;
    preview?: boolean | ImagePreviewOptions;
    previewSrc?: string;
    /** 显式 items 相册中当前缩略图对应的索引。 */
    previewIndex?: number;
    width?: string | number;
    height?: string | number;
    class?: string;
}
interface ImagePreviewGroupProps {
    /** 不传时自动收集组内 Image；传入后作为相册的完整图片列表。 */
    items?: Array<string | ImagePreviewItem>;
    preview?: boolean | ImagePreviewOptions;
}
interface ImagePreviewGroupExpose {
    openAt: (index: number) => void;
    close: () => void;
}

declare function openPreview(): void;
declare var __VLS_1$p: {};
declare var __VLS_8$W: {
    progress: number | undefined;
};
type __VLS_Slots$1$ = {} & {
    fallback?: (props: typeof __VLS_1$p) => any;
} & {
    placeholder?: (props: typeof __VLS_8$W) => any;
};
declare const __VLS_base$1$: vue.DefineComponent<ImageProps, {
    openPreview: typeof openPreview;
}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    preview: () => any;
    close: () => any;
    error: (event: Event) => any;
    load: (event: Event) => any;
}, string, vue.PublicProps, Readonly<ImageProps> & Readonly<{
    onPreview?: (() => any) | undefined;
    onClose?: (() => any) | undefined;
    onError?: ((event: Event) => any) | undefined;
    onLoad?: ((event: Event) => any) | undefined;
}>, {
    preview: boolean | ImagePreviewOptions;
    placeholder: ImagePlaceholder;
    fallback: string;
    class: string;
    height: string | number;
    width: string | number;
    alt: string;
    previewSrc: string;
    previewIndex: number;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2s: __VLS_WithSlots$1$<typeof __VLS_base$1$, __VLS_Slots$1$>;
declare const _default$2r: typeof __VLS_export$2s;

type __VLS_WithSlots$1$<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_1$o: {};
type __VLS_Slots$1_ = {} & {
    default?: (props: typeof __VLS_1$o) => any;
};
declare const __VLS_base$1_: vue.DefineComponent<ImagePreviewGroupProps, ImagePreviewGroupExpose, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    close: () => any;
    change: (index: number, previous: number) => any;
    open: (index: number) => any;
}, string, vue.PublicProps, Readonly<ImagePreviewGroupProps> & Readonly<{
    onClose?: (() => any) | undefined;
    onChange?: ((index: number, previous: number) => any) | undefined;
    onOpen?: ((index: number) => any) | undefined;
}>, {
    preview: boolean | ImagePreviewOptions;
    items: Array<string | ImagePreviewItem>;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2r: __VLS_WithSlots$1_<typeof __VLS_base$1_, __VLS_Slots$1_>;
declare const _default$2q: typeof __VLS_export$2r;

type __VLS_WithSlots$1_<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const UPLOAD_LIST_IGNORE: unique symbol;
type UploadStatus = 'ready' | 'uploading' | 'done' | 'error' | 'removed';
type UploadListType = 'text' | 'picture' | 'picture-card' | 'picture-circle';
interface UploadFile {
    uid: string;
    name: string;
    status: UploadStatus;
    percent?: number;
    url?: string;
    thumbUrl?: string;
    type?: string;
    size?: number;
    relativePath?: string;
    originFile?: File;
    response?: unknown;
    error?: string;
}
type UploadDataFields = Record<string, string | Blob>;
type UploadAction = string | ((file: File) => string | Promise<string>);
type UploadData = UploadDataFields | ((file: File) => UploadDataFields | Promise<UploadDataFields>);
type UploadBeforeResult = boolean | File | Blob | typeof UPLOAD_LIST_IGNORE;
type UploadListActionOption = boolean | ((file: UploadFile) => boolean);
interface UploadListOptions {
    showPreviewIcon?: UploadListActionOption;
    showDownloadIcon?: UploadListActionOption;
    showRemoveIcon?: UploadListActionOption;
}
interface UploadRequestOptions {
    file: File;
    signal: AbortSignal;
    onProgress: (percent: number) => void;
    action?: string;
    data?: UploadDataFields;
    method: string;
}
type UploadRequest = (options: UploadRequestOptions) => Promise<unknown>;
interface UploadExpose {
    openFileDialog: () => void;
    upload: (uid?: string) => Promise<void>;
    abort: (uid?: string) => void;
}
interface UploadProps {
    /** 传给实际选择入口，避免把标签目标和校验提示绑定到外层容器。 */
    triggerAttrs?: Pick<vue.HTMLAttributes, 'id' | 'aria-label' | 'aria-required' | 'aria-invalid' | 'aria-describedby'>;
    fileList?: UploadFile[];
    defaultFileList?: UploadFile[];
    action?: UploadAction;
    customRequest?: UploadRequest;
    beforeUpload?: (file: File, files: File[]) => UploadBeforeResult | Promise<UploadBeforeResult>;
    onRemove?: (file: UploadFile) => boolean | Promise<boolean>;
    onPreview?: (file: UploadFile) => boolean | void | Promise<boolean | void>;
    onDownload?: (file: UploadFile) => boolean | void | Promise<boolean | void>;
    previewFile?: (file: File) => string | Promise<string>;
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    drag?: boolean;
    directory?: boolean;
    pastable?: boolean;
    openFileDialogOnClick?: boolean;
    listType?: UploadListType;
    maxCount?: number;
    showUploadList?: boolean | UploadListOptions;
    name?: string;
    method?: string;
    headers?: Record<string, string>;
    data?: UploadData;
    withCredentials?: boolean;
    class?: string;
}

declare var __VLS_1$n: {};
declare var __VLS_8$V: {};
declare var __VLS_18$1: {};
declare var __VLS_35$1: {};
declare var __VLS_38$1: {
    file: UploadFile;
    actions: {
        preview: () => Promise<void>;
        download: () => Promise<void>;
        remove: () => Promise<void>;
    };
};
declare var __VLS_41: {
    file: UploadFile;
};
declare var __VLS_44: {
    file: UploadFile;
};
type __VLS_Slots$1Z = {} & {
    'drag-icon'?: (props: typeof __VLS_1$n) => any;
} & {
    trigger?: (props: typeof __VLS_8$V) => any;
} & {
    trigger?: (props: typeof __VLS_18$1) => any;
} & {
    trigger?: (props: typeof __VLS_35$1) => any;
} & {
    'file-item'?: (props: typeof __VLS_38$1) => any;
} & {
    'file-name'?: (props: typeof __VLS_41) => any;
} & {
    'file-extra'?: (props: typeof __VLS_44) => any;
};
declare const __VLS_base$1Z: vue.DefineComponent<UploadProps, UploadExpose, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    preview: (file: UploadFile) => any;
    drop: (event: DragEvent) => any;
    download: (file: UploadFile) => any;
    remove: (file: UploadFile) => any;
    change: (file: UploadFile, files: UploadFile[]) => any;
    error: (file: UploadFile, error: unknown) => any;
    "update:fileList": (files: UploadFile[]) => any;
}, string, vue.PublicProps, Readonly<UploadProps> & Readonly<{
    onPreview?: ((file: UploadFile) => any) | undefined;
    onDrop?: ((event: DragEvent) => any) | undefined;
    onDownload?: ((file: UploadFile) => any) | undefined;
    onRemove?: ((file: UploadFile) => any) | undefined;
    onChange?: ((file: UploadFile, files: UploadFile[]) => any) | undefined;
    onError?: ((file: UploadFile, error: unknown) => any) | undefined;
    "onUpdate:fileList"?: ((files: UploadFile[]) => any) | undefined;
}>, {
    data: UploadData;
    name: string;
    class: string;
    drag: boolean;
    disabled: boolean;
    method: string;
    onPreview: (file: UploadFile) => boolean | void | Promise<boolean | void>;
    listType: UploadListType;
    showUploadList: boolean | UploadListOptions;
    onDownload: (file: UploadFile) => boolean | void | Promise<boolean | void>;
    maxCount: number;
    previewFile: (file: File) => string | Promise<string>;
    fileList: UploadFile[];
    defaultFileList: UploadFile[];
    action: UploadAction;
    customRequest: UploadRequest;
    beforeUpload: (file: File, files: File[]) => UploadBeforeResult | Promise<UploadBeforeResult>;
    onRemove: (file: UploadFile) => boolean | Promise<boolean>;
    accept: string;
    multiple: boolean;
    directory: boolean;
    pastable: boolean;
    openFileDialogOnClick: boolean;
    headers: Record<string, string>;
    withCredentials: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2q: __VLS_WithSlots$1Z<typeof __VLS_base$1Z, __VLS_Slots$1Z>;
declare const _default$2p: typeof __VLS_export$2q;

type __VLS_WithSlots$1Z<T, S> = T & {
    new (): {
        $slots: S;
    };
};

interface AutoCompleteOption {
    /** 选中后写入输入框和 v-model 的文本；必须为非空字符串且应保持唯一。 */
    value: string;
    /** 列表显示文本；默认与 value 相同。 */
    label?: string;
    disabled?: boolean;
}
interface AutoCompleteOptionGroup {
    label: string;
    options: ReadonlyArray<AutoCompleteOption>;
}
type AutoCompleteOptionsProp = ReadonlyArray<AutoCompleteOption> | ReadonlyArray<AutoCompleteOptionGroup>;
type AutoCompleteFilterOption = boolean | ((query: string, option: AutoCompleteOption) => boolean);
interface AutoCompleteProps {
    modelValue?: string;
    options?: AutoCompleteOptionsProp;
    placeholder?: string;
    disabled?: boolean;
    clearable?: boolean;
    loading?: boolean;
    autofocus?: boolean;
    name?: string;
    required?: boolean;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    /** true 使用内置 contains 过滤；false 表示 options 已由调用方过滤。 */
    filterOption?: AutoCompleteFilterOption;
    open?: boolean;
    openOnFocus?: boolean;
    openOnClick?: boolean;
    hideWhenEmpty?: boolean;
    /** 与 Select 一致：允许 xs 弹层保持紧凑布局。 */
    keepPopperSize?: boolean;
    class?: string;
    inputClass?: string;
    contentClass?: string;
}
interface AutoCompleteExpose {
    inputEl: HTMLInputElement | null;
    focus(): void;
    blur(): void;
    open(): void;
    close(): void;
}

type __VLS_Slots$1Y = {
    item?: (props: {
        option: AutoCompleteOption;
        index: number;
        query: string;
    }) => unknown;
    'group-label'?: (props: {
        group: AutoCompleteOptionGroup;
        index: number;
    }) => unknown;
    empty?: (props: {
        query: string;
    }) => unknown;
    loading?: (props: {
        query: string;
    }) => unknown;
    'inline-start'?: () => unknown;
    'inline-end'?: () => unknown;
};
declare const __VLS_base$1Y: vue.DefineComponent<AutoCompleteProps, AutoCompleteExpose, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    select: (value: string, option: AutoCompleteOption) => any;
    clear: () => any;
    search: (query: string) => any;
    blur: (event: FocusEvent) => any;
    focus: (event: FocusEvent) => any;
    "update:modelValue": (value: string) => any;
    "update:open": (open: boolean) => any;
}, string, vue.PublicProps, Readonly<AutoCompleteProps> & Readonly<{
    onSelect?: ((value: string, option: AutoCompleteOption) => any) | undefined;
    onClear?: (() => any) | undefined;
    onSearch?: ((query: string) => any) | undefined;
    onBlur?: ((event: FocusEvent) => any) | undefined;
    onFocus?: ((event: FocusEvent) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
    "onUpdate:open"?: ((open: boolean) => any) | undefined;
}>, {
    loading: boolean;
    placeholder: string;
    name: string;
    class: string;
    size: "xs" | "sm" | "md" | "lg";
    disabled: boolean;
    modelValue: string;
    clearable: boolean;
    autofocus: boolean;
    open: boolean;
    options: AutoCompleteOptionsProp;
    required: boolean;
    contentClass: string;
    filterOption: AutoCompleteFilterOption;
    openOnFocus: boolean;
    openOnClick: boolean;
    hideWhenEmpty: boolean;
    keepPopperSize: boolean;
    inputClass: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2p: __VLS_WithSlots$1Y<typeof __VLS_base$1Y, __VLS_Slots$1Y>;
declare const _default$2o: typeof __VLS_export$2p;

type __VLS_WithSlots$1Y<T, S> = T & {
    new (): {
        $slots: S;
    };
};

interface NumberInputProps {
    modelValue?: number | null;
    /** 输入时允许的最小值；大于等于 0 时同时禁止负号。 */
    min?: number;
    /** 输入时允许的最大值。 */
    max?: number;
    /** 是否只允许整数。 */
    integer?: boolean;
    /** 是否在输入框右侧展示数字增减控制按钮。 */
    controls?: boolean;
    /** 控制按钮和键盘上下键的增减步长；必须大于 0，默认 1。 */
    step?: number;
    /** 清空后在失焦或按 Enter 时是否恢复 defaultValue。 */
    restoreDefaultOnEmpty?: boolean;
    /** restoreDefaultOnEmpty 开启时使用的默认值。 */
    defaultValue?: number;
    placeholder?: string;
    disabled?: boolean;
    readonly?: boolean;
    id?: string;
    /** 不传时跟随 <ConfigProvider>。 */
    size?: InputSize;
    clearable?: boolean;
    autofocus?: boolean;
    inlineStart?: string;
    inlineEnd?: string;
    /** 自定义右侧 addon 的间距。 */
    inlineEndClass?: string;
    blockStart?: string;
    blockEnd?: string;
    class?: string;
}

type __VLS_Slots$1X = {
    'inline-start'?: () => unknown;
    'inline-end'?: () => unknown;
    'block-start'?: () => unknown;
    'block-end'?: () => unknown;
};
declare const __VLS_base$1X: vue.DefineComponent<NumberInputProps, {
    focus: () => void | undefined;
    blur: () => void | undefined;
}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: (event: FocusEvent) => any;
    focus: (event: FocusEvent) => any;
    "update:modelValue": (value: number | undefined) => any;
}, string, vue.PublicProps, Readonly<NumberInputProps> & Readonly<{
    onBlur?: ((event: FocusEvent) => any) | undefined;
    onFocus?: ((event: FocusEvent) => any) | undefined;
    "onUpdate:modelValue"?: ((value: number | undefined) => any) | undefined;
}>, {
    placeholder: string;
    class: string;
    size: InputSize;
    disabled: boolean;
    id: string;
    max: number;
    min: number;
    modelValue: number | null;
    readonly: boolean;
    clearable: boolean;
    autofocus: boolean;
    inlineStart: string;
    inlineEnd: string;
    inlineEndClass: string;
    blockStart: string;
    blockEnd: string;
    defaultValue: number;
    integer: boolean;
    controls: boolean;
    step: number;
    restoreDefaultOnEmpty: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2o: __VLS_WithSlots$1X<typeof __VLS_base$1X, __VLS_Slots$1X>;
declare const _default$2n: typeof __VLS_export$2o;

type __VLS_WithSlots$1X<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1u = {
    for?: string;
    class?: string;
};
declare var __VLS_8$U: {};
type __VLS_Slots$1W = {} & {
    default?: (props: typeof __VLS_8$U) => any;
};
declare const __VLS_base$1W: vue.DefineComponent<__VLS_Props$1u, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1u> & Readonly<{}>, {
    class: string;
    for: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2n: __VLS_WithSlots$1W<typeof __VLS_base$1W, __VLS_Slots$1W>;
declare const _default$2m: typeof __VLS_export$2n;

type __VLS_WithSlots$1W<T, S> = T & {
    new (): {
        $slots: S;
    };
};

/**
 * FormItem 标签定位 + 对齐. 参考 element-plus <el-form label-position>,
 * 用一个字段表达三种常见形态:
 * - 'top': label 在控件上方, 垂直布局.
 * - 'left': label 在控件左侧, 文字左对齐.
 * - 'right': label 在控件左侧, 文字右对齐.
 */
type FormLabelAlign = 'left' | 'right' | 'top';
/** FormItem 内容槽水平对齐. */
type FormContentJustify = 'start' | 'end';
/** FormItem 内容槽垂直对齐. */
type FormContentAlign = 'top' | 'center' | 'bottom';
/** 水平布局下 label 列宽. 数字视为 px; 'auto' / CSS 长度按原样透传. */
type FormLabelWidth = number | string;
/** FormItem 尺寸档位, 与 <ConfigProvider> 的 UiSize 对齐. */
type FormSize = UiSize;
interface FormContext {
    /** 表单级默认标签定位 + 对齐. 单个 FormItem 可覆盖. */
    labelAlign: Readonly<Ref<FormLabelAlign | undefined>>;
    /** 表单级默认内容槽水平对齐. 单个 FormItem 可覆盖. */
    contentJustify: Readonly<Ref<FormContentJustify | undefined>>;
    /** 表单级默认内容槽垂直对齐. 单个 FormItem 可覆盖. */
    contentAlign: Readonly<Ref<FormContentAlign | undefined>>;
    labelWidth: Readonly<Ref<FormLabelWidth | undefined>>;
    /**
     * 表单级默认尺寸档. 单个 FormItem 可覆盖; 都未传时 FormItem 退回
     * <ConfigProvider> 的 size.
     */
    size: Readonly<Ref<FormSize | undefined>>;
}
/**
 * <Form> 通过 provide 注入的 context. FormItem 用 inject 读到默认值.
 * 未包裹 <Form> 时 FormItem 使用自身默认 (top / start / undefined).
 */
declare const FORM_CONTEXT_KEY: InjectionKey<FormContext>;

/** 仅提供 FormItem 的布局默认值和根元素；数据绑定与校验由调用方处理。 */
type __VLS_Props$1t = {
    /**
     * 表单级默认 label 定位 + 对齐. 'top' 垂直, 'left' / 'right' 水平.
     * FormItem 未显式传 labelAlign 时生效.
     */
    labelAlign?: FormLabelAlign;
    /** 表单级默认内容槽水平对齐. FormItem 未显式传 contentJustify 时生效. */
    contentJustify?: FormContentJustify;
    /** 表单级默认内容槽垂直对齐. FormItem 未显式传 contentAlign 时生效. */
    contentAlign?: FormContentAlign;
    /** 水平布局下 label 列宽. */
    labelWidth?: FormLabelWidth;
    /**
     * 表单级默认尺寸档. FormItem 未显式传 size 时生效; 都没有时退回
     * <ConfigProvider> 的 size.
     */
    size?: FormSize;
    /** 根元素 tag. 默认 <form>; 传 'div' 让消费方外面自己套 form. */
    tag?: 'form' | 'div';
    /** 追加根节点 class. */
    class?: string;
};
declare var __VLS_11$2: {};
type __VLS_Slots$1V = {} & {
    default?: (props: typeof __VLS_11$2) => any;
};
declare const __VLS_base$1V: vue.DefineComponent<__VLS_Props$1t, {
    rootEl: vue.Ref<HTMLElement | null, HTMLElement | null>;
}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    submit: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$1t> & Readonly<{
    onSubmit?: ((event: Event) => any) | undefined;
}>, {
    class: string;
    size: FormSize;
    labelAlign: FormLabelAlign;
    contentJustify: FormContentJustify;
    contentAlign: FormContentAlign;
    labelWidth: FormLabelWidth;
    tag: "form" | "div";
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2m: __VLS_WithSlots$1V<typeof __VLS_base$1V, __VLS_Slots$1V>;
declare const _default$2l: typeof __VLS_export$2m;

type __VLS_WithSlots$1V<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1s = {
    /** 标签的 for 目标及说明文字的 id 前缀；未传时自动生成。 */
    fieldId?: string;
    label?: string;
    required?: boolean;
    /** 禁用状态；调用方应把同一状态传给具体控件。 */
    disabled?: boolean;
    /** 紧贴标签显示的说明；控件报错时仍会保留。 */
    description?: string;
    /** 控件下方的帮助文字；有 error 时由错误提示替代。 */
    helpText?: string;
    /** 控件下方的错误提示，同时使插槽的 invalid 为 true。 */
    error?: string;
    /**
     * 'top' 垂直, 'left' / 'right' 水平且分别左/右对齐 label 文字.
     * 未传时跟随祖先 <Form>, 缺省 'left'.
     */
    labelAlign?: FormLabelAlign;
    /** 内容槽水平对齐. 未传时跟随祖先 <Form>, 缺省 'start'. */
    contentJustify?: FormContentJustify;
    /** 内容槽垂直对齐. 未传时跟随祖先 <Form>, 缺省 'center'. */
    contentAlign?: FormContentAlign;
    /** 水平布局下 label 列宽. 数字视为 px; 'auto' / CSS 长度按原样透传. */
    labelWidth?: FormLabelWidth;
    /** 水平布局下 label 的最小宽度；配合 labelWidth="auto" 时按内容扩展。 */
    labelMinWidth?: FormLabelWidth;
    /**
     * 覆盖祖先 <Form> / <ConfigProvider> 的 size, 影响标签 / 描述文字尺寸,
     * 并通过 slot 的 `size` 透传给字段控件.
     */
    size?: FormSize;
    /** 追加根节点 class, 常见用途是 grid 表单里改 col-span. */
    class?: string;
};
type __VLS_Slots$1U = {
    default?: (props: {
        /** 应绑定到控件 id，与标签的 for 对应。 */
        fieldId: string;
        /** 说明和帮助文字的 id，供控件绑定 aria-describedby。 */
        ariaDescribedby: string | undefined;
        /** 有错误时为 true，供宿主传给控件的 invalid 属性。 */
        invalid: boolean;
        /** 按 FormItem → Form → ConfigProvider 顺序解析的尺寸。 */
        size: FormSize;
    }) => unknown;
};
declare const __VLS_base$1U: vue.DefineComponent<__VLS_Props$1s, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1s> & Readonly<{}>, {
    description: string;
    label: string;
    class: string;
    size: FormSize;
    error: string;
    disabled: boolean;
    required: boolean;
    fieldId: string;
    labelAlign: FormLabelAlign;
    contentJustify: FormContentJustify;
    contentAlign: FormContentAlign;
    labelWidth: FormLabelWidth;
    helpText: string;
    labelMinWidth: FormLabelWidth;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2l: __VLS_WithSlots$1U<typeof __VLS_base$1U, __VLS_Slots$1U>;
declare const _default$2k: typeof __VLS_export$2l;

type __VLS_WithSlots$1U<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type AlertType = 'success' | 'info' | 'warning' | 'error';
/** Alert 根节点样式，结构与 shadcn new-york v4 保持一致。 */
declare const alertStyles: (props?: ({
    variant?: "default" | "destructive" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type AlertVariant = NonNullable<VariantProps<typeof alertStyles>['variant']>;

/** 聚合 <Alert> 的常用配置；复杂布局仍可使用同目录导出的组合原语。 */
interface AlertProps {
    /** 提示标题；`title` 插槽优先。 */
    title?: string;
    /** 辅助说明；`description` 插槽优先，其次为该属性，最后使用默认插槽。 */
    description?: string;
    /** 内置状态；info 使用 shadcn default，error 使用 destructive。 */
    type?: AlertType;
    /** 是否显示状态对应的内置图标；`icon` 插槽存在时始终显示自定义图标。 */
    showIcon?: boolean;
    /** 自定义前景色；标题、关闭按钮与使用 currentColor 的图标会继承该颜色。 */
    color?: string;
    /** 是否显示关闭按钮；点击后当前实例自动隐藏。 */
    closable?: boolean;
    /** 关闭按钮的可见文字；不传时显示关闭图标。 */
    closeText?: string;
    /** 关闭按钮的无障碍文案，优先于 closeText 与语言包。 */
    closeLabel?: string;
    /** shadcn Alert 变体。 */
    variant?: AlertVariant;
    class?: string;
}

type __VLS_Slots$1T = {
    default?: () => unknown;
    title?: () => unknown;
    description?: () => unknown;
    icon?: () => unknown;
    action?: () => unknown;
    'close-icon'?: () => unknown;
};
declare const __VLS_base$1T: vue.DefineComponent<AlertProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    close: (value: MouseEvent) => any;
}, string, vue.PublicProps, Readonly<AlertProps> & Readonly<{
    onClose?: ((value: MouseEvent) => any) | undefined;
}>, {
    title: string;
    description: string;
    variant: AlertVariant;
    class: string;
    type: AlertType;
    color: string;
    closeLabel: string;
    showIcon: boolean;
    closable: boolean;
    closeText: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2k: __VLS_WithSlots$1T<typeof __VLS_base$1T, __VLS_Slots$1T>;
declare const _default$2j: typeof __VLS_export$2k;

type __VLS_WithSlots$1T<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1r = {
    class?: string;
};
declare var __VLS_1$m: {};
type __VLS_Slots$1S = {} & {
    default?: (props: typeof __VLS_1$m) => any;
};
declare const __VLS_base$1S: vue.DefineComponent<__VLS_Props$1r, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1r> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2j: __VLS_WithSlots$1S<typeof __VLS_base$1S, __VLS_Slots$1S>;
declare const _default$2i: typeof __VLS_export$2j;

type __VLS_WithSlots$1S<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1q = {
    class?: string;
};
declare var __VLS_1$l: {};
type __VLS_Slots$1R = {} & {
    default?: (props: typeof __VLS_1$l) => any;
};
declare const __VLS_base$1R: vue.DefineComponent<__VLS_Props$1q, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1q> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2i: __VLS_WithSlots$1R<typeof __VLS_base$1R, __VLS_Slots$1R>;
declare const _default$2h: typeof __VLS_export$2i;

type __VLS_WithSlots$1R<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1p = {
    class?: string;
};
declare var __VLS_1$k: {};
type __VLS_Slots$1Q = {} & {
    default?: (props: typeof __VLS_1$k) => any;
};
declare const __VLS_base$1Q: vue.DefineComponent<__VLS_Props$1p, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1p> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2h: __VLS_WithSlots$1Q<typeof __VLS_base$1Q, __VLS_Slots$1Q>;
declare const _default$2g: typeof __VLS_export$2h;

type __VLS_WithSlots$1Q<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1o = {
    orientation?: 'horizontal' | 'vertical';
    decorative?: boolean;
};
declare const __VLS_export$2g: vue.DefineComponent<__VLS_Props$1o, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1o> & Readonly<{}>, {
    orientation: "horizontal" | "vertical";
    decorative: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$2f: typeof __VLS_export$2g;

type __VLS_Props$1n = {
    orientation?: 'horizontal' | 'vertical';
    decorative?: boolean;
};
declare const __VLS_export$2f: vue.DefineComponent<__VLS_Props$1n, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1n> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$2e: typeof __VLS_export$2f;

type DialogWidth = 'sm' | 'md' | 'lg' | 'xl' | 'full';
type DialogFooterLayout = 'full' | 'center' | 'left' | 'right';
interface DialogActionContext {
    open: () => void;
    close: () => void;
    toggle: () => void;
}
/** 通过模板 ref 在任意事件回调中控制 Dialog。 */
interface DialogExpose {
    open: () => void;
    close: () => void;
    toggle: () => void;
}
/** 聚合 <Dialog> 的快捷配置；复杂布局可改用同目录导出的组合原语。 */
interface DialogProps {
    /** 内联只呈现内容框架，不创建遮罩、Portal 或焦点捕获。 */
    presentation?: 'overlay' | 'inline';
    /** bottom 使用底部面板外观，宽度固定为所在视口或局部容器的 100%。 */
    placement?: 'center' | 'bottom';
    /** 受控打开状态，使用 `v-model:open`。 */
    open?: boolean;
    /** 非受控模式的初始打开状态。 */
    defaultOpen?: boolean;
    title?: string;
    description?: string;
    /** 无可见标题时提供给屏幕阅读器；不传则使用语言包中的通用文案。 */
    ariaLabel?: string;
    /** 无可见描述时提供给屏幕阅读器；不传则使用语言包中的通用文案。 */
    ariaDescription?: string;
    /** 预设宽度，或任意 CSS 宽度；数字按 px 处理。 */
    width?: DialogWidth | string | number;
    /** 正文区域最大高度；超出后仅正文滚动，数字按 px 处理。 */
    bodyMaxHeight?: string | number;
    /** 遮罩背景模糊程度，单位为 px；默认 1，传 0 可关闭模糊。 */
    overlayBlur?: number;
    modal?: boolean;
    /** 关闭时是否卸载正文。 */
    destroyOnClose?: boolean;
    showClose?: boolean;
    closeOnClickOutside?: boolean;
    closeOnEscape?: boolean;
    showFooter?: boolean;
    /** 默认固定在弹框底部；设为 content 时放在正文末尾并随正文滚动。 */
    footerPlacement?: 'bottom' | 'content';
    /** 底部操作布局，默认右对齐；铺满时各操作项平分可用横向空间。 */
    footerLayout?: DialogFooterLayout;
    showCancel?: boolean;
    showConfirm?: boolean;
    cancelText?: string;
    confirmText?: string;
    cancelDisabled?: boolean;
    confirmDisabled?: boolean;
    confirmLoading?: boolean;
    confirmVariant?: ButtonVariant;
    /** 点击默认确认按钮后是否自动关闭；异步提交场景通常设为 false。 */
    closeOnConfirm?: boolean;
    contentClass?: string;
    overlayClass?: string;
    headerClass?: string;
    bodyClass?: string;
    footerClass?: string;
}

type AlertDialogLayoutSize = 'default' | 'sm';
type AlertDialogActionContext = DialogActionContext;
type AlertDialogExpose = DialogExpose;
type AlertDialogResult = 'confirm' | 'cancel' | 'close';
interface AlertDialogProps {
    open?: boolean;
    defaultOpen?: boolean;
    title?: string;
    description?: string;
    ariaLabel?: string;
    ariaDescription?: string;
    /** 只控制弹窗布局，不参与控件尺寸或 Provider size 的解析。 */
    layoutSize?: AlertDialogLayoutSize;
    overlayBlur?: number;
    destroyOnClose?: boolean;
    closeOnEscape?: boolean;
    showCancel?: boolean;
    cancelText?: string;
    confirmText?: string;
    cancelDisabled?: boolean;
    confirmDisabled?: boolean;
    confirmLoading?: boolean;
    confirmVariant?: ButtonVariant;
    closeOnConfirm?: boolean;
    contentClass?: string;
    overlayClass?: string;
    headerClass?: string;
    mediaClass?: string;
    bodyClass?: string;
    footerClass?: string;
}
interface AlertDialogOptions extends Omit<AlertDialogProps, 'open' | 'defaultOpen' | 'confirmLoading' | 'closeOnConfirm' | 'destroyOnClose'> {
    content?: string | (() => VNodeChild);
    media?: () => VNodeChild;
    onConfirm?: (context: AlertDialogActionContext) => void | boolean | Promise<void | boolean>;
    onCancel?: (context: AlertDialogActionContext) => void;
    onError?: (error: unknown) => void;
}
interface AlertDialogHandle {
    update: (options: Partial<AlertDialogOptions>) => void;
    close: () => void;
    /** 确认失败或返回 false 时继续等待，直到弹窗真正结束。 */
    result: Promise<AlertDialogResult>;
}
interface AlertDialogService {
    confirm: (options: AlertDialogOptions) => AlertDialogHandle;
    alert: (options: Omit<AlertDialogOptions, 'showCancel' | 'onCancel'>) => AlertDialogHandle;
}

type __VLS_Slots$1P = {
    trigger?: () => unknown;
    media?: () => unknown;
    title?: () => unknown;
    description?: () => unknown;
    default?: (context: AlertDialogActionContext) => unknown;
    footer?: (context: AlertDialogActionContext & {
        confirmLoading: boolean;
    }) => unknown;
    cancel?: () => unknown;
    confirm?: (context: {
        loading: boolean;
    }) => unknown;
};
declare const __VLS_base$1P: vue.DefineComponent<AlertDialogProps, DialogExpose, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    close: () => any;
    cancel: (context: DialogActionContext) => any;
    confirm: (context: DialogActionContext) => any;
    open: () => any;
    "update:open": (value: boolean) => any;
}, string, vue.PublicProps, Readonly<AlertDialogProps> & Readonly<{
    onClose?: (() => any) | undefined;
    onCancel?: ((context: DialogActionContext) => any) | undefined;
    onConfirm?: ((context: DialogActionContext) => any) | undefined;
    onOpen?: (() => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    open: boolean;
    defaultOpen: boolean;
    confirmLoading: boolean;
    closeOnConfirm: boolean;
    destroyOnClose: boolean;
    layoutSize: AlertDialogLayoutSize;
    overlayBlur: number;
    closeOnEscape: boolean;
    showCancel: boolean;
    cancelDisabled: boolean;
    confirmDisabled: boolean;
    confirmVariant: ButtonVariant;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2e: __VLS_WithSlots$1P<typeof __VLS_base$1P, __VLS_Slots$1P>;
declare const _default$2d: typeof __VLS_export$2e;

type __VLS_WithSlots$1P<T, S> = T & {
    new (): {
        $slots: S;
    };
};

/** 在 setup 中获取，继承当前 Provider，随调用方作用域释放全部弹窗。 */
declare function useAlertDialog(): AlertDialogService;

declare var __VLS_8$T: {
    open: boolean;
    close: () => void;
};
type __VLS_Slots$1O = {} & {
    default?: (props: typeof __VLS_8$T) => any;
};
declare const __VLS_base$1O: vue.DefineComponent<AlertDialogProps$1, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, vue.PublicProps, Readonly<AlertDialogProps$1> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    unmountOnHide: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2d: __VLS_WithSlots$1O<typeof __VLS_base$1O, __VLS_Slots$1O>;
declare const _default$2c: typeof __VLS_export$2d;

type __VLS_WithSlots$1O<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$S: {};
type __VLS_Slots$1N = {} & {
    default?: (props: typeof __VLS_8$S) => any;
};
declare const __VLS_base$1N: vue.DefineComponent<AlertDialogTriggerProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<AlertDialogTriggerProps> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2c: __VLS_WithSlots$1N<typeof __VLS_base$1N, __VLS_Slots$1N>;
declare const _default$2b: typeof __VLS_export$2c;

type __VLS_WithSlots$1N<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$R: {};
type __VLS_Slots$1M = {} & {
    default?: (props: typeof __VLS_8$R) => any;
};
declare const __VLS_base$1M: vue.DefineComponent<AlertDialogPortalProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<AlertDialogPortalProps> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2b: __VLS_WithSlots$1M<typeof __VLS_base$1M, __VLS_Slots$1M>;
declare const _default$2a: typeof __VLS_export$2b;

type __VLS_WithSlots$1M<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1m = AlertDialogOverlayProps & {
    class?: string;
    blur?: number;
    local?: boolean;
};
declare var __VLS_8$Q: {};
type __VLS_Slots$1L = {} & {
    default?: (props: typeof __VLS_8$Q) => any;
};
declare const __VLS_base$1L: vue.DefineComponent<__VLS_Props$1m, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1m> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2a: __VLS_WithSlots$1L<typeof __VLS_base$1L, __VLS_Slots$1L>;
declare const _default$29: typeof __VLS_export$2a;

type __VLS_WithSlots$1L<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1l = AlertDialogContentProps & {
    layoutSize?: AlertDialogLayoutSize;
    class?: string;
    style?: StyleValue;
    overlayClass?: string;
    overlayBlur?: number;
    portalTo?: string | HTMLElement;
    portalDisabled?: boolean;
};
declare var __VLS_26$1: {};
type __VLS_Slots$1K = {} & {
    default?: (props: typeof __VLS_26$1) => any;
};
declare const __VLS_base$1K: vue.DefineComponent<__VLS_Props$1l, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: reka_ui.PointerDownOutsideEvent) => any;
    focusOutside: (event: reka_ui.FocusOutsideEvent) => any;
    interactOutside: (event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any;
    openAutoFocus: (event: Event) => any;
    closeAutoFocus: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$1l> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: reka_ui.PointerDownOutsideEvent) => any) | undefined;
    onFocusOutside?: ((event: reka_ui.FocusOutsideEvent) => any) | undefined;
    onInteractOutside?: ((event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any) | undefined;
    onOpenAutoFocus?: ((event: Event) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
}>, {
    style: string | false | vue.CSSProperties | StyleValue[] | null;
    class: string;
    disableOutsidePointerEvents: boolean;
    overlayClass: string;
    layoutSize: AlertDialogLayoutSize;
    overlayBlur: number;
    portalTo: string | HTMLElement;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$29: __VLS_WithSlots$1K<typeof __VLS_base$1K, __VLS_Slots$1K>;
declare const _default$28: typeof __VLS_export$29;

type __VLS_WithSlots$1K<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1k = {
    class?: string;
};
declare var __VLS_1$j: {};
type __VLS_Slots$1J = {} & {
    default?: (props: typeof __VLS_1$j) => any;
};
declare const __VLS_base$1J: vue.DefineComponent<__VLS_Props$1k, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1k> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$28: __VLS_WithSlots$1J<typeof __VLS_base$1J, __VLS_Slots$1J>;
declare const _default$27: typeof __VLS_export$28;

type __VLS_WithSlots$1J<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1j = {
    class?: string;
};
declare var __VLS_1$i: {};
type __VLS_Slots$1I = {} & {
    default?: (props: typeof __VLS_1$i) => any;
};
declare const __VLS_base$1I: vue.DefineComponent<__VLS_Props$1j, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1j> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$27: __VLS_WithSlots$1I<typeof __VLS_base$1I, __VLS_Slots$1I>;
declare const _default$26: typeof __VLS_export$27;

type __VLS_WithSlots$1I<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1i = AlertDialogTitleProps & {
    class?: string;
};
declare var __VLS_8$P: {};
type __VLS_Slots$1H = {} & {
    default?: (props: typeof __VLS_8$P) => any;
};
declare const __VLS_base$1H: vue.DefineComponent<__VLS_Props$1i, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1i> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$26: __VLS_WithSlots$1H<typeof __VLS_base$1H, __VLS_Slots$1H>;
declare const _default$25: typeof __VLS_export$26;

type __VLS_WithSlots$1H<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1h = AlertDialogDescriptionProps & {
    class?: string;
};
declare var __VLS_8$O: {};
type __VLS_Slots$1G = {} & {
    default?: (props: typeof __VLS_8$O) => any;
};
declare const __VLS_base$1G: vue.DefineComponent<__VLS_Props$1h, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1h> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$25: __VLS_WithSlots$1G<typeof __VLS_base$1G, __VLS_Slots$1G>;
declare const _default$24: typeof __VLS_export$25;

type __VLS_WithSlots$1G<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1g = {
    class?: string;
};
declare var __VLS_1$h: {};
type __VLS_Slots$1F = {} & {
    default?: (props: typeof __VLS_1$h) => any;
};
declare const __VLS_base$1F: vue.DefineComponent<__VLS_Props$1g, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1g> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$24: __VLS_WithSlots$1F<typeof __VLS_base$1F, __VLS_Slots$1F>;
declare const _default$23: typeof __VLS_export$24;

type __VLS_WithSlots$1F<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1f = Omit<AlertDialogActionProps, 'as'> & {
    as?: string;
    variant?: ButtonVariant;
    disabled?: boolean;
    loading?: boolean;
    closeOnClick?: boolean;
    class?: string;
};
declare var __VLS_14$4: {};
type __VLS_Slots$1E = {} & {
    default?: (props: typeof __VLS_14$4) => any;
};
declare const __VLS_base$1E: vue.DefineComponent<__VLS_Props$1f, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1f> & Readonly<{}>, {
    variant: ButtonVariant;
    class: string;
    as: string;
    closeOnClick: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$23: __VLS_WithSlots$1E<typeof __VLS_base$1E, __VLS_Slots$1E>;
declare const _default$22: typeof __VLS_export$23;

type __VLS_WithSlots$1E<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1e = Omit<AlertDialogCancelProps, 'as'> & {
    as?: string;
    disabled?: boolean;
    class?: string;
};
declare var __VLS_14$3: {};
type __VLS_Slots$1D = {} & {
    default?: (props: typeof __VLS_14$3) => any;
};
declare const __VLS_base$1D: vue.DefineComponent<__VLS_Props$1e, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1e> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$22: __VLS_WithSlots$1D<typeof __VLS_base$1D, __VLS_Slots$1D>;
declare const _default$21: typeof __VLS_export$22;

type __VLS_WithSlots$1D<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const AlertDialog: typeof _default$2d & AlertDialogService;

type __VLS_Props$1d = {
    class?: string;
};
declare var __VLS_1$g: {};
type __VLS_Slots$1C = {} & {
    default?: (props: typeof __VLS_1$g) => any;
};
declare const __VLS_base$1C: vue.DefineComponent<__VLS_Props$1d, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1d> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$21: __VLS_WithSlots$1C<typeof __VLS_base$1C, __VLS_Slots$1C>;
declare const _default$20: typeof __VLS_export$21;

type __VLS_WithSlots$1C<T, S> = T & {
    new (): {
        $slots: S;
    };
};

/**
 * InputGroup 组件族样式 (移植自 shadcn-vue input-group).
 *
 * 不引 class-variance-authority, 用 Record + 字符串拼接, 与 Input 包风格一致;
 * 组件层用 cn() 合并用户传入的 class.
 */
type InputGroupAddonAlign = 'inline-start' | 'inline-end' | 'block-start' | 'block-end';
type InputGroupButtonSize = 'xs' | 'sm' | 'icon-xs' | 'icon-sm';
interface InputGroupButtonProps {
    variant?: ButtonVariant;
    size?: InputGroupButtonSize;
    type?: 'button' | 'submit' | 'reset';
    class?: string;
}

type __VLS_Props$1c = {
    align?: InputGroupAddonAlign;
    class?: string;
};
declare var __VLS_1$f: {};
type __VLS_Slots$1B = {} & {
    default?: (props: typeof __VLS_1$f) => any;
};
declare const __VLS_base$1B: vue.DefineComponent<__VLS_Props$1c, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1c> & Readonly<{}>, {
    class: string;
    align: InputGroupAddonAlign;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$20: __VLS_WithSlots$1B<typeof __VLS_base$1B, __VLS_Slots$1B>;
declare const _default$1$: typeof __VLS_export$20;

type __VLS_WithSlots$1B<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$N: {};
type __VLS_Slots$1A = {} & {
    default?: (props: typeof __VLS_8$N) => any;
};
declare const __VLS_base$1A: vue.DefineComponent<InputGroupButtonProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<InputGroupButtonProps> & Readonly<{}>, {
    variant: ButtonVariant;
    class: string;
    size: InputGroupButtonSize;
    type: "button" | "submit" | "reset";
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1$: __VLS_WithSlots$1A<typeof __VLS_base$1A, __VLS_Slots$1A>;
declare const _default$1_: typeof __VLS_export$1$;

type __VLS_WithSlots$1A<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1b = {
    class?: string;
};
declare var __VLS_1$e: {};
type __VLS_Slots$1z = {} & {
    default?: (props: typeof __VLS_1$e) => any;
};
declare const __VLS_base$1z: vue.DefineComponent<__VLS_Props$1b, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$1b> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1_: __VLS_WithSlots$1z<typeof __VLS_base$1z, __VLS_Slots$1z>;
declare const _default$1Z: typeof __VLS_export$1_;

type __VLS_WithSlots$1z<T, S> = T & {
    new (): {
        $slots: S;
    };
};

/**
 * 手动组合 <InputGroup> 时用的裸 input: 去边框 / 去圆角 / 透明背景,
 * 带 data-slot=input-group-control 让容器接管焦点态.
 * v-model 与原生属性 (placeholder / disabled / maxlength ...) 透传.
 * 默认 md 尺寸 (h-8), 需要其它尺寸用 class 覆盖.
 */
type __VLS_Props$1a = {
    modelValue?: string | number | null;
    type?: string;
    class?: string;
};
declare const __VLS_export$1Z: vue.DefineComponent<__VLS_Props$1a, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: (event: FocusEvent) => any;
    focus: (event: FocusEvent) => any;
    "update:modelValue": (value: string | number) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$1a> & Readonly<{
    onBlur?: ((event: FocusEvent) => any) | undefined;
    onFocus?: ((event: FocusEvent) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$1Y: typeof __VLS_export$1Z;

/**
 * 手动组合 <InputGroup> 时用的裸 textarea (通常配合 block-start / block-end addon).
 * v-model 与原生属性透传; 默认 min-h-16, 需要其它尺寸用 class 覆盖.
 */
type __VLS_Props$19 = {
    modelValue?: string | number | null;
    class?: string;
};
declare const __VLS_export$1Y: vue.DefineComponent<__VLS_Props$19, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    blur: (event: FocusEvent) => any;
    focus: (event: FocusEvent) => any;
    "update:modelValue": (value: string | number) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$19> & Readonly<{
    onBlur?: ((event: FocusEvent) => any) | undefined;
    onFocus?: ((event: FocusEvent) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string | number) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$1X: typeof __VLS_export$1Y;

interface SelectOption<V = unknown> {
    label: string;
    /** 空字符串会被过滤。null/undefined 可用作带标签的空值选项，仅识别第一个。 */
    value: V;
    disabled?: boolean;
}
interface SelectOptionGroup<V = unknown> {
    /** 分组标题; 渲染在 SelectLabel 内, 不可选中. */
    label: string;
    /** 分组下的选项. */
    options: ReadonlyArray<SelectOption<V>>;
}
/** 选项可为扁平列表或分组列表。 */
type SelectOptionsProp<V = unknown> = ReadonlyArray<SelectOption<V>> | ReadonlyArray<SelectOptionGroup<V>>;
/**
 * 聚合 Select 的选择模式，与 Ant Design Select.mode 对齐。
 * - undefined: 单选
 * - multiple: 仅选择已有选项
 * - tags: 选择已有选项，也可输入并创建字符串标签
 */
type SelectMode = 'multiple' | 'tags';
type SelectModelValue<V, Mode extends SelectMode | undefined = undefined> = Mode extends SelectMode ? V[] : V | null;
interface SelectProps<V = unknown, Mode extends SelectMode | undefined = SelectMode | undefined> {
    /** 单选为 V | null；multiple/tags 模式为 V[]。没有空值选项时，null 表示未选中。 */
    modelValue?: SelectModelValue<V, Mode>;
    /** 扁平或分组选项；不传时可通过默认插槽自行组合底层 Select 组件。 */
    options?: SelectOptionsProp<V>;
    /** 未选中时的 trigger 占位. */
    placeholder?: string;
    /** 整体禁用. */
    disabled?: boolean;
    /** 有已选值时显示清空按钮；单选清为 null，多选清为 []. */
    clearable?: boolean;
    /**
     * 选择模式，与 Ant Design API 对齐。
     * - multiple: 仅选择已有选项
     * - tags: 支持输入字符串，按 Enter 或 Tab 提交高亮项或创建标签
     */
    mode?: Mode;
    /** tags 模式下用于自动分词创建标签的分隔符，例如 [',', '，']. */
    tokenSeparators?: ReadonlyArray<string>;
    /** 多选数量上限；不传或小于 1 时不限制. */
    maxCount?: number;
    /** trigger 内最多直接展示的标签数；多余项折叠为 +N，默认 1. */
    maxTagCount?: number;
    /** trigger 高度. 不传则跟随 <ConfigProvider> 的 size, 都没有则 'md'. */
    size?: 'xs' | 'sm' | 'md' | 'lg';
    /** 透传给 trigger 的 id; 给外部 <Label for="..."> 用. */
    id?: string;
    /** 透传给 trigger 的 aria-describedby (FormItem 错误描述用). */
    ariaDescribedby?: string;
    /** trigger / content 的额外 class. 不开放整个 root class, 避免误用. */
    triggerClass?: string;
    contentClass?: string;
    /**
     * popper 默认在下方展开，空间不足且上方更宽敞时向上展开；
     * item-aligned 将选中项与触发器垂直对齐。默认 popper。
     */
    position?: 'popper' | 'item-aligned';
    /**
     * 默认把 xs 触发器对应的弹层布局提升到 sm；设为 true 时保持 xs 内边距。
     * 两种情况下选项高度都不低于 28px，字号仍跟随触发器。
     */
    keepPopperSize?: boolean;
}

declare const __VLS_export$1X: <V, Mode extends SelectMode | undefined = undefined>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal$8<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: vue.PublicProps & __VLS_PrettifyLocal$8<SelectProps<V, Mode> & {
        onSelect?: ((value: V, option: SelectOption<V>) => any) | undefined;
        onClear?: (() => any) | undefined;
        onBlur?: (() => any) | undefined;
        onChange?: ((value: V | V[], option: SelectOption<V> | SelectOption<V>[]) => any) | undefined;
        onFocus?: (() => any) | undefined;
        "onUpdate:modelValue"?: ((value: SelectModelValue<V, Mode>) => any) | undefined;
        onDeselect?: ((value: V, option: SelectOption<V>) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: vue.ShallowUnwrapRef<{
        focus(): void | Promise<void>;
        blur(): void;
        open(): void;
        close(): void;
    }>) => void;
    attrs: any;
    slots: {
        /** 完全自定义内容 (不传 options 时使用; 跟 reka-ui 5 件套同形). */
        default?: () => unknown;
        /** 单项自定义渲染. 默认渲染 option.label. */
        item?: (props: {
            option: SelectOption<V>;
            index: number;
        }) => unknown;
        /** 触发器内容；默认显示选中项标签或占位文本。 */
        trigger?: (props: {
            selected: SelectOption<V> | null;
            selectedOptions: ReadonlyArray<SelectOption<V>>;
            placeholder: string | undefined;
        }) => unknown;
        /** mode='multiple' | 'tags' 时的单个已选标签. */
        tag?: (props: {
            option: SelectOption<V>;
            index: number;
            remove: () => void;
        }) => unknown;
        /** mode='multiple' | 'tags' 时折叠项的 +N 内容. */
        'max-tag-placeholder'?: (props: {
            omittedOptions: ReadonlyArray<SelectOption<V>>;
        }) => unknown;
        /** options 为空时的占位；未提供时显示统一的空数据状态。 */
        empty?: () => unknown;
        /** 固定在选项滚动区之外的底部内容。 */
        footer?: () => unknown;
    };
    emit: {
        (e: "update:modelValue", value: SelectModelValue<V, Mode>): void;
        (e: "change", value: V | V[], option: SelectOption<V> | SelectOption<V>[]): void;
        (e: "select", value: V, option: SelectOption<V>): void;
        (e: "deselect", value: V, option: SelectOption<V>): void;
        (e: "clear"): void;
        (e: "focus"): void;
        (e: "blur"): void;
    };
}>) => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}> & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default$1W: typeof __VLS_export$1X;

type __VLS_PrettifyLocal$8<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};

type __VLS_Props$18 = SelectRootProps;
declare var __VLS_8$M: {};
type __VLS_Slots$1y = {} & {
    default?: (props: typeof __VLS_8$M) => any;
};
declare const __VLS_base$1y: vue.DefineComponent<__VLS_Props$18, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (value: reka_ui.AcceptableValue) => any;
    "update:open": (value: boolean) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$18> & Readonly<{
    "onUpdate:modelValue"?: ((value: reka_ui.AcceptableValue) => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1W: __VLS_WithSlots$1y<typeof __VLS_base$1y, __VLS_Slots$1y>;
declare const _default$1V: typeof __VLS_export$1W;

type __VLS_WithSlots$1y<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$17 = SelectTriggerProps & {
    class?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg';
};
declare var __VLS_8$L: {};
type __VLS_Slots$1x = {} & {
    default?: (props: typeof __VLS_8$L) => any;
};
declare const __VLS_base$1x: vue.DefineComponent<__VLS_Props$17, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$17> & Readonly<{}>, {
    class: string;
    size: "xs" | "sm" | "md" | "lg";
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1V: __VLS_WithSlots$1x<typeof __VLS_base$1x, __VLS_Slots$1x>;
declare const _default$1U: typeof __VLS_export$1V;

type __VLS_WithSlots$1x<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$K: {};
type __VLS_Slots$1w = {} & {
    default?: (props: typeof __VLS_8$K) => any;
};
declare const __VLS_base$1w: vue.DefineComponent<SelectValueProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<SelectValueProps> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1U: __VLS_WithSlots$1w<typeof __VLS_base$1w, __VLS_Slots$1w>;
declare const _default$1T: typeof __VLS_export$1U;

type __VLS_WithSlots$1w<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$16 = SelectContentProps & {
    class?: string;
};
type __VLS_Slots$1v = {
    default?: () => unknown;
    footer?: () => unknown;
};
declare const __VLS_base$1v: vue.DefineComponent<__VLS_Props$16, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: reka_ui.PointerDownOutsideEvent) => any;
    closeAutoFocus: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$16> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: reka_ui.PointerDownOutsideEvent) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
}>, {
    class: string;
    avoidCollisions: boolean;
    collisionPadding: number | Partial<Record<"left" | "right" | "top" | "bottom", number>>;
    prioritizePosition: boolean;
    position: "item-aligned" | "popper";
    sideFlip: boolean;
    alignFlip: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1T: __VLS_WithSlots$1v<typeof __VLS_base$1v, __VLS_Slots$1v>;
declare const _default$1S: typeof __VLS_export$1T;

type __VLS_WithSlots$1v<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$15 = SelectItemProps & {
    class?: string;
};
declare var __VLS_25: {};
type __VLS_Slots$1u = {} & {
    default?: (props: typeof __VLS_25) => any;
};
declare const __VLS_base$1u: vue.DefineComponent<__VLS_Props$15, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$15> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: reka_ui.AsTag | vue.Component;
    disabled: boolean;
    textValue: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1S: __VLS_WithSlots$1u<typeof __VLS_base$1u, __VLS_Slots$1u>;
declare const _default$1R: typeof __VLS_export$1S;

type __VLS_WithSlots$1u<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$14 = SelectGroupProps & {
    class?: string;
};
declare var __VLS_8$J: {};
type __VLS_Slots$1t = {} & {
    default?: (props: typeof __VLS_8$J) => any;
};
declare const __VLS_base$1t: vue.DefineComponent<__VLS_Props$14, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$14> & Readonly<{}>, {
    class: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1R: __VLS_WithSlots$1t<typeof __VLS_base$1t, __VLS_Slots$1t>;
declare const _default$1Q: typeof __VLS_export$1R;

type __VLS_WithSlots$1t<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$13 = SelectLabelProps & {
    class?: string;
};
declare var __VLS_8$I: {};
type __VLS_Slots$1s = {} & {
    default?: (props: typeof __VLS_8$I) => any;
};
declare const __VLS_base$1s: vue.DefineComponent<__VLS_Props$13, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$13> & Readonly<{}>, {
    class: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1Q: __VLS_WithSlots$1s<typeof __VLS_base$1s, __VLS_Slots$1s>;
declare const _default$1P: typeof __VLS_export$1Q;

type __VLS_WithSlots$1s<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$12 = SelectScrollUpButtonProps & {
    class?: string;
};
declare var __VLS_8$H: {};
type __VLS_Slots$1r = {} & {
    default?: (props: typeof __VLS_8$H) => any;
};
declare const __VLS_base$1r: vue.DefineComponent<__VLS_Props$12, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$12> & Readonly<{}>, {
    class: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1P: __VLS_WithSlots$1r<typeof __VLS_base$1r, __VLS_Slots$1r>;
declare const _default$1O: typeof __VLS_export$1P;

type __VLS_WithSlots$1r<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$11 = SelectScrollDownButtonProps & {
    class?: string;
};
declare var __VLS_8$G: {};
type __VLS_Slots$1q = {} & {
    default?: (props: typeof __VLS_8$G) => any;
};
declare const __VLS_base$1q: vue.DefineComponent<__VLS_Props$11, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$11> & Readonly<{}>, {
    class: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1O: __VLS_WithSlots$1q<typeof __VLS_base$1q, __VLS_Slots$1q>;
declare const _default$1N: typeof __VLS_export$1O;

type __VLS_WithSlots$1q<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type TabsListVariant = 'default' | 'line';
type __VLS_Props$10 = TabsListProps & {
    variant?: TabsListVariant;
    class?: string;
};
declare var __VLS_8$F: {};
type __VLS_Slots$1p = {} & {
    default?: (props: typeof __VLS_8$F) => any;
};
declare const __VLS_base$1p: vue.DefineComponent<__VLS_Props$10, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$10> & Readonly<{}>, {
    variant: TabsListVariant;
    asChild: boolean;
    class: string;
    as: reka_ui.AsTag | vue.Component;
    loop: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1N: __VLS_WithSlots$1p<typeof __VLS_base$1p, __VLS_Slots$1p>;
declare const _default$1M: typeof __VLS_export$1N;

type __VLS_WithSlots$1p<T, S> = T & {
    new (): {
        $slots: S;
    };
};

interface TabsItem {
    value: string | number;
    label: string;
    disabled?: boolean;
}
interface TabsProps extends TabsRootProps {
    items?: readonly TabsItem[];
    variant?: TabsListVariant;
    /** 页签列表的无障碍名称。 */
    listLabel?: string;
}

type __VLS_Slots$1o = {
    default?: () => VNodeChild;
    label?: (props: {
        item: TabsItem;
    }) => VNodeChild;
    panel?: (props: {
        item: TabsItem;
    }) => VNodeChild;
};
declare const __VLS_base$1o: vue.DefineComponent<TabsProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (payload: reka_ui.StringOrNumber) => any;
}, string, vue.PublicProps, Readonly<TabsProps> & Readonly<{
    "onUpdate:modelValue"?: ((payload: reka_ui.StringOrNumber) => any) | undefined;
}>, {
    unmountOnHide: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1M: __VLS_WithSlots$1o<typeof __VLS_base$1o, __VLS_Slots$1o>;
declare const _default$1L: typeof __VLS_export$1M;

type __VLS_WithSlots$1o<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$$ = TabsRootProps & {
    appearance?: 'shadcn';
};
declare var __VLS_8$E: {};
type __VLS_Slots$1n = {} & {
    default?: (props: typeof __VLS_8$E) => any;
};
declare const __VLS_base$1n: vue.DefineComponent<__VLS_Props$$, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (payload: reka_ui.StringOrNumber) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$$> & Readonly<{
    "onUpdate:modelValue"?: ((payload: reka_ui.StringOrNumber) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1L: __VLS_WithSlots$1n<typeof __VLS_base$1n, __VLS_Slots$1n>;
declare const _default$1K: typeof __VLS_export$1L;

type __VLS_WithSlots$1n<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$_ = TabsTriggerProps & {
    class?: string;
};
declare var __VLS_8$D: {};
type __VLS_Slots$1m = {} & {
    default?: (props: typeof __VLS_8$D) => any;
};
declare const __VLS_base$1m: vue.DefineComponent<__VLS_Props$_, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$_> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: reka_ui.AsTag | vue.Component;
    disabled: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1K: __VLS_WithSlots$1m<typeof __VLS_base$1m, __VLS_Slots$1m>;
declare const _default$1J: typeof __VLS_export$1K;

type __VLS_WithSlots$1m<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$Z = TabsContentProps & {
    class?: string;
};
declare var __VLS_8$C: {};
type __VLS_Slots$1l = {} & {
    default?: (props: typeof __VLS_8$C) => any;
};
declare const __VLS_base$1l: vue.DefineComponent<__VLS_Props$Z, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$Z> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: reka_ui.AsTag | vue.Component;
    forceMount: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1J: __VLS_WithSlots$1l<typeof __VLS_base$1l, __VLS_Slots$1l>;
declare const _default$1I: typeof __VLS_export$1J;

type __VLS_WithSlots$1l<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type AccordionValue = string | string[];
interface AccordionItemOption {
    value: string;
    label: string;
    content?: string;
    disabled?: boolean;
    /** 未指定时继承根组件的内容卸载策略。 */
    unmountOnHide?: boolean;
}
interface AccordionRootProps extends Omit<AccordionRootProps$1, 'dir' | 'orientation'> {
    class?: HTMLAttributes['class'];
}
interface AccordionProps extends AccordionRootProps {
    items?: readonly AccordionItemOption[];
}

type __VLS_Slots$1k = {
    default?: () => VNodeChild;
    label?: (props: {
        item: AccordionItemOption;
        open: boolean;
    }) => VNodeChild;
    content?: (props: {
        item: AccordionItemOption;
        open: boolean;
    }) => VNodeChild;
};
declare const __VLS_base$1k: vue.DefineComponent<AccordionProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (value: string | string[] | undefined) => any;
}, string, vue.PublicProps, Readonly<AccordionProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | string[] | undefined) => any) | undefined;
}>, {
    unmountOnHide: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1I: __VLS_WithSlots$1k<typeof __VLS_base$1k, __VLS_Slots$1k>;
declare const _default$1H: typeof __VLS_export$1I;

type __VLS_WithSlots$1k<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$B: {
    modelValue: reka_ui.AcceptableValue | reka_ui.AcceptableValue[] | undefined;
};
type __VLS_Slots$1j = {} & {
    default?: (props: typeof __VLS_8$B) => any;
};
declare const __VLS_base$1j: vue.DefineComponent<AccordionRootProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (value: string | string[] | undefined) => any;
}, string, vue.PublicProps, Readonly<AccordionRootProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | string[] | undefined) => any) | undefined;
}>, {
    unmountOnHide: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1H: __VLS_WithSlots$1j<typeof __VLS_base$1j, __VLS_Slots$1j>;
declare const _default$1G: typeof __VLS_export$1H;

type __VLS_WithSlots$1j<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$Y = AccordionItemProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_8$A: {
    open: boolean;
};
type __VLS_Slots$1i = {} & {
    default?: (props: typeof __VLS_8$A) => any;
};
declare const __VLS_base$1i: vue.DefineComponent<__VLS_Props$Y, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$Y> & Readonly<{}>, {
    class: string | false | Record<string, any> | vue.ClassValue[] | null;
    unmountOnHide: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1G: __VLS_WithSlots$1i<typeof __VLS_base$1i, __VLS_Slots$1i>;
declare const _default$1F: typeof __VLS_export$1G;

type __VLS_WithSlots$1i<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$X = AccordionHeaderProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_8$z: {};
type __VLS_Slots$1h = {} & {
    default?: (props: typeof __VLS_8$z) => any;
};
declare const __VLS_base$1h: vue.DefineComponent<__VLS_Props$X, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$X> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1F: __VLS_WithSlots$1h<typeof __VLS_base$1h, __VLS_Slots$1h>;
declare const _default$1E: typeof __VLS_export$1F;

type __VLS_WithSlots$1h<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$W = AccordionTriggerProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_8$y: {};
declare var __VLS_10$6: {};
declare var __VLS_12$1: {};
type __VLS_Slots$1g = {} & {
    default?: (props: typeof __VLS_8$y) => any;
} & {
    default?: (props: typeof __VLS_10$6) => any;
} & {
    icon?: (props: typeof __VLS_12$1) => any;
};
declare const __VLS_base$1g: vue.DefineComponent<__VLS_Props$W, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$W> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1E: __VLS_WithSlots$1g<typeof __VLS_base$1g, __VLS_Slots$1g>;
declare const _default$1D: typeof __VLS_export$1E;

type __VLS_WithSlots$1g<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$V = AccordionContentProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_8$x: {};
declare var __VLS_10$5: {};
type __VLS_Slots$1f = {} & {
    default?: (props: typeof __VLS_8$x) => any;
} & {
    default?: (props: typeof __VLS_10$5) => any;
};
declare const __VLS_base$1f: vue.DefineComponent<__VLS_Props$V, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$V> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1D: __VLS_WithSlots$1f<typeof __VLS_base$1f, __VLS_Slots$1f>;
declare const _default$1C: typeof __VLS_export$1D;

type __VLS_WithSlots$1f<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$w: {};
type __VLS_Slots$1e = {} & {
    default?: (props: typeof __VLS_8$w) => any;
};
declare const __VLS_base$1e: vue.DefineComponent<CollapsibleRootProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, vue.PublicProps, Readonly<CollapsibleRootProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1C: __VLS_WithSlots$1e<typeof __VLS_base$1e, __VLS_Slots$1e>;
declare const _default$1B: typeof __VLS_export$1C;

type __VLS_WithSlots$1e<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$U = CollapsibleTriggerProps & {
    class?: string;
};
declare var __VLS_8$v: {};
type __VLS_Slots$1d = {} & {
    default?: (props: typeof __VLS_8$v) => any;
};
declare const __VLS_base$1d: vue.DefineComponent<__VLS_Props$U, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$U> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: reka_ui.AsTag | vue.Component;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1B: __VLS_WithSlots$1d<typeof __VLS_base$1d, __VLS_Slots$1d>;
declare const _default$1A: typeof __VLS_export$1B;

type __VLS_WithSlots$1d<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$T = CollapsibleContentProps & {
    class?: string;
};
declare var __VLS_8$u: {};
type __VLS_Slots$1c = {} & {
    default?: (props: typeof __VLS_8$u) => any;
};
declare const __VLS_base$1c: vue.DefineComponent<__VLS_Props$T, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$T> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    forceMount: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1A: __VLS_WithSlots$1c<typeof __VLS_base$1c, __VLS_Slots$1c>;
declare const _default$1z: typeof __VLS_export$1A;

type __VLS_WithSlots$1c<T, S> = T & {
    new (): {
        $slots: S;
    };
};

interface PaginationRootProps {
    class?: string;
    total?: number;
    pageSizeOptions?: readonly number[];
    disabled?: boolean;
    size?: UiSize;
}
interface PaginationProps extends PaginationRootProps {
    page?: number;
    pageSize?: number;
    showTotal?: boolean;
    showSizeChanger?: boolean;
    showQuickJumper?: boolean;
}

type __VLS_Props$S = Omit<PaginationProps, 'page' | 'pageSize'>;
type __VLS_ModelProps$1 = {
    'page'?: number;
    'pageSize'?: number;
};
type __VLS_PublicProps$1 = __VLS_Props$S & __VLS_ModelProps$1;
declare const __VLS_export$1z: vue.DefineComponent<__VLS_PublicProps$1, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:page": (value: number) => any;
    "update:pageSize": (value: number) => any;
}, string, vue.PublicProps, Readonly<__VLS_PublicProps$1> & Readonly<{
    "onUpdate:page"?: ((value: number) => any) | undefined;
    "onUpdate:pageSize"?: ((value: number) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$1y: typeof __VLS_export$1z;

type __VLS_Props$R = PaginationRootProps;
type __VLS_ModelProps = {
    'page'?: number;
    'pageSize'?: number;
};
type __VLS_PublicProps = __VLS_Props$R & __VLS_ModelProps;
declare var __VLS_10$4: {
    page: number;
    pageCount: number;
};
type __VLS_Slots$1b = {} & {
    default?: (props: typeof __VLS_10$4) => any;
};
declare const __VLS_base$1b: vue.DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:page": (value: number) => any;
    "update:pageSize": (value: number) => any;
}, string, vue.PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:page"?: ((value: number) => any) | undefined;
    "onUpdate:pageSize"?: ((value: number) => any) | undefined;
}>, {
    total: number;
    pageSizeOptions: readonly number[];
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1y: __VLS_WithSlots$1b<typeof __VLS_base$1b, __VLS_Slots$1b>;
declare const _default$1x: typeof __VLS_export$1y;

type __VLS_WithSlots$1b<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_1$d: {};
type __VLS_Slots$1a = {} & {
    default?: (props: typeof __VLS_1$d) => any;
};
declare const __VLS_base$1a: vue.DefineComponent<{}, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const __VLS_export$1x: __VLS_WithSlots$1a<typeof __VLS_base$1a, __VLS_Slots$1a>;
declare const _default$1w: typeof __VLS_export$1x;

type __VLS_WithSlots$1a<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$Q = {
    iconOnly?: boolean;
};
declare const __VLS_export$1w: vue.DefineComponent<__VLS_Props$Q, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$Q> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$1v: typeof __VLS_export$1w;

type __VLS_Props$P = {
    iconOnly?: boolean;
};
declare const __VLS_export$1v: vue.DefineComponent<__VLS_Props$P, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$P> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$1u: typeof __VLS_export$1v;

declare const __VLS_export$1u: vue.DefineComponent<{}, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const _default$1t: typeof __VLS_export$1u;

type __VLS_Props$O = {
    value: number;
};
declare var __VLS_14$2: {};
type __VLS_Slots$19 = {} & {
    default?: (props: typeof __VLS_14$2) => any;
};
declare const __VLS_base$19: vue.DefineComponent<__VLS_Props$O, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$O> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1t: __VLS_WithSlots$19<typeof __VLS_base$19, __VLS_Slots$19>;
declare const _default$1s: typeof __VLS_export$1t;

type __VLS_WithSlots$19<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const __VLS_export$1s: vue.DefineComponent<{}, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const _default$1r: typeof __VLS_export$1s;

declare var __VLS_1$c: {
    total: number;
};
type __VLS_Slots$18 = {} & {
    default?: (props: typeof __VLS_1$c) => any;
};
declare const __VLS_base$18: vue.DefineComponent<{}, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const __VLS_export$1r: __VLS_WithSlots$18<typeof __VLS_base$18, __VLS_Slots$18>;
declare const _default$1q: typeof __VLS_export$1r;

type __VLS_WithSlots$18<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const __VLS_export$1q: vue.DefineComponent<{}, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const _default$1p: typeof __VLS_export$1q;

declare const __VLS_export$1p: vue.DefineComponent<{}, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const _default$1o: typeof __VLS_export$1p;

declare const switchRootStyles: (props?: ({
    size?: "xs" | "sm" | "md" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type SwitchSize = NonNullable<VariantProps<typeof switchRootStyles>['size']>;

type __VLS_Props$N = SwitchRootProps<unknown> & {
    /** 不传时从 <ConfigProvider> 取默认 size, 都没有时为 'md'. */
    size?: SwitchSize;
    class?: string;
    ariaLabel?: string;
};
declare const __VLS_export$1o: vue.DefineComponent<__VLS_Props$N, {
    focus: () => void | undefined;
    blur: () => void | undefined;
}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (payload: unknown) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$N> & Readonly<{
    "onUpdate:modelValue"?: ((payload: unknown) => any) | undefined;
}>, {
    ariaLabel: string;
    value: string;
    asChild: boolean;
    class: string;
    as: reka_ui.AsTag | vue.Component;
    size: SwitchSize;
    disabled: boolean;
    id: string;
    modelValue: undefined;
    defaultValue: undefined;
    trueValue: undefined;
    falseValue: undefined;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$1n: typeof __VLS_export$1o;

declare const checkboxRootStyles: (props?: ({
    size?: "xs" | "sm" | "md" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type CheckboxSize = NonNullable<VariantProps<typeof checkboxRootStyles>['size']>;

type CheckboxValue = boolean | string | number | bigint | Record<string, unknown> | null;
type CheckboxModelValue = CheckboxValue | 'indeterminate';
type CheckboxProps = Omit<CheckboxRootProps<CheckboxValue>, 'modelValue' | 'defaultValue' | 'trueValue' | 'falseValue'> & {
    defaultValue?: CheckboxModelValue;
    modelValue?: CheckboxModelValue;
    trueValue?: CheckboxValue;
    falseValue?: CheckboxValue;
    /** 不传时从 <ConfigProvider> 取默认 size, 都没有时为 'md'. */
    size?: CheckboxSize;
    class?: string;
    ariaLabel?: string;
};
declare const __VLS_export$1n: vue.DefineComponent<CheckboxProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (value: unknown) => any;
}, string, vue.PublicProps, Readonly<CheckboxProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: unknown) => any) | undefined;
}>, {
    ariaLabel: string;
    value: reka_ui.AcceptableValue;
    asChild: boolean;
    class: string;
    as: reka_ui.AsTag | vue.Component;
    size: CheckboxSize;
    disabled: boolean;
    id: string;
    modelValue: CheckboxModelValue;
    defaultValue: CheckboxModelValue;
    trueValue: CheckboxValue;
    falseValue: CheckboxValue;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$1m: typeof __VLS_export$1n;

declare const sliderRootStyles: (props?: ({
    orientation?: "horizontal" | "vertical" | null | undefined;
    size?: "xs" | "sm" | "md" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const sliderThumbStyles: (props?: ({
    size?: "xs" | "sm" | "md" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type SliderSize = NonNullable<VariantProps<typeof sliderThumbStyles>['size']>;
type SliderOrientation = NonNullable<VariantProps<typeof sliderRootStyles>['orientation']>;

type SliderValue = number | number[];
interface SliderProps extends Omit<SliderRootProps, 'defaultValue' | 'modelValue' | 'orientation'> {
    /** 单值时使用 number, 多滑块或范围值时使用 number[]. */
    modelValue?: SliderValue;
    /** 非受控初始值. 不传时默认为 0. */
    defaultValue?: SliderValue;
    /** 显式声明使用数组值; 传入数组时会自动识别为数组值. */
    range?: boolean;
    orientation?: SliderOrientation;
    /** 不传时从 <ConfigProvider> 取默认 size, 都没有时为 'md'. */
    size?: SliderSize;
    class?: string;
    ariaLabel?: string;
}
declare const __VLS_export$1m: vue.DefineComponent<SliderProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (value: SliderValue) => any;
    valueCommit: (value: SliderValue) => any;
}, string, vue.PublicProps, Readonly<SliderProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: SliderValue) => any) | undefined;
    onValueCommit?: ((value: SliderValue) => any) | undefined;
}>, {
    ariaLabel: string;
    asChild: boolean;
    class: string;
    as: reka_ui.AsTag | vue.Component;
    size: SliderSize;
    disabled: boolean;
    max: number;
    min: number;
    orientation: SliderOrientation;
    dir: reka_ui.Direction;
    modelValue: SliderValue;
    range: boolean;
    defaultValue: SliderValue;
    step: number;
    inverted: boolean;
    minStepsBetweenThumbs: number;
    thumbAlignment: "overflow" | "contain";
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$1l: typeof __VLS_export$1m;

/** 项目 UI 尺寸体系。 */
type RateSize = 'xs' | 'sm' | 'md' | 'lg';
interface RateProps {
    /** 当前评分；不传时使用 defaultValue 并进入非受控模式。 */
    modelValue?: number | null;
    /** 非受控初始评分。 */
    defaultValue?: number | null;
    /** 星星总数，默认为 5。 */
    count?: number;
    /** 再次点击当前评分时是否清零，默认为 true。 */
    allowClear?: boolean;
    /** 是否允许选择半星，默认为 false。 */
    allowHalf?: boolean;
    /** 禁用交互并使用禁用态样式。 */
    disabled?: boolean;
    /** 只读展示，保留正常评分颜色但不响应交互。 */
    readonly?: boolean;
    /** readOnly 是 readonly 的大小写兼容别名。 */
    readOnly?: boolean;
    /** 不传时从 ConfigProvider 读取尺寸。 */
    size?: RateSize;
    id?: string;
    /** 评分组的无障碍名称。 */
    ariaLabel?: string;
    class?: string;
}

declare const __VLS_export$1l: vue.DefineComponent<RateProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    blur: (event: FocusEvent) => any;
    change: (value: number) => any;
    focus: (event: FocusEvent) => any;
    "update:modelValue": (value: number) => any;
}, string, vue.PublicProps, Readonly<RateProps> & Readonly<{
    onBlur?: ((event: FocusEvent) => any) | undefined;
    onChange?: ((value: number) => any) | undefined;
    onFocus?: ((event: FocusEvent) => any) | undefined;
    "onUpdate:modelValue"?: ((value: number) => any) | undefined;
}>, {
    ariaLabel: string;
    class: string;
    size: RateSize;
    disabled: boolean;
    modelValue: number | null;
    readonly: boolean;
    defaultValue: number | null;
    count: number;
    allowClear: boolean;
    allowHalf: boolean;
    readOnly: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$1k: typeof __VLS_export$1l;

type SegmentedValue = string | number;
type SegmentedSize = UiSize;
type SegmentedOrientation = 'horizontal' | 'vertical';
type SegmentedShape = 'default' | 'round';
interface SegmentedOption<V extends SegmentedValue = SegmentedValue> {
    value: V;
    label?: string | number;
    icon?: Component;
    disabled?: boolean;
    ariaLabel?: string;
    class?: string;
}
interface SegmentedRootProps extends Omit<RadioGroupRootProps, 'modelValue' | 'defaultValue' | 'asChild'> {
    modelValue?: SegmentedValue;
    defaultValue?: SegmentedValue;
    size?: SegmentedSize;
    block?: boolean;
    shape?: SegmentedShape;
    class?: string;
    ariaLabel?: string;
}
interface SegmentedProps<V extends SegmentedValue = SegmentedValue> extends Omit<SegmentedRootProps, 'modelValue' | 'defaultValue'> {
    modelValue?: V;
    /** 未传时默认选中 options 的首项。 */
    defaultValue?: V;
    options: readonly (V | SegmentedOption<V>)[];
}

declare const __VLS_export$1k: <V extends SegmentedValue = SegmentedValue>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal$7<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: vue.PublicProps & __VLS_PrettifyLocal$7<SegmentedProps<V> & {
        onChange?: ((value: V) => any) | undefined;
        "onUpdate:modelValue"?: ((value: V) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        item?: (props: {
            option: SegmentedOption<V>;
            selected: boolean;
        }) => VNodeChild;
        icon?: (props: {
            option: SegmentedOption<V>;
            selected: boolean;
        }) => VNodeChild;
    };
    emit: ((evt: "change", value: V) => void) & ((evt: "update:modelValue", value: V) => void);
}>) => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}> & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default_1: typeof __VLS_export$1k;

type __VLS_PrettifyLocal$7<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};

declare var __VLS_11$1: {};
type __VLS_Slots$17 = {} & {
    default?: (props: typeof __VLS_11$1) => any;
};
declare const __VLS_base$17: vue.DefineComponent<SegmentedRootProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (value: SegmentedValue) => any;
}, string, vue.PublicProps, Readonly<SegmentedRootProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: SegmentedValue) => any) | undefined;
}>, {
    shape: SegmentedShape;
    orientation: reka_ui.DataOrientation;
    loop: boolean;
    block: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1j: __VLS_WithSlots$17<typeof __VLS_base$17, __VLS_Slots$17>;
declare const _default$1j: typeof __VLS_export$1j;

type __VLS_WithSlots$17<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$M = Omit<RadioGroupItemProps, 'value'> & {
    value: SegmentedValue;
    size?: SegmentedSize;
    class?: string;
    ariaLabel?: string;
};
declare var __VLS_8$t: {};
type __VLS_Slots$16 = {} & {
    default?: (props: typeof __VLS_8$t) => any;
};
declare const __VLS_base$16: vue.DefineComponent<__VLS_Props$M, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$M> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1i: __VLS_WithSlots$16<typeof __VLS_base$16, __VLS_Slots$16>;
declare const _default$1i: typeof __VLS_export$1i;

type __VLS_WithSlots$16<T, S> = T & {
    new (): {
        $slots: S;
    };
};

interface NavigationMenuLinkOption {
    key: string;
    label: string;
    href?: string;
    description?: string;
    active?: boolean;
    target?: string;
    rel?: string;
}
interface NavigationMenuOption extends NavigationMenuLinkOption {
    /** 有子项时显示展开触发器；空数组可配合 content 插槽提供自定义面板。 */
    children?: readonly NavigationMenuLinkOption[];
    /** 仅用于禁用带 children 的展开触发器。 */
    disabled?: boolean;
}
interface NavigationMenuRootProps extends NavigationMenuRootProps$1 {
    class?: HTMLAttributes['class'];
    /** 默认将展开内容放入共享视口，关闭后在各菜单项下方展示。 */
    viewport?: boolean;
}
interface NavigationMenuProps extends Omit<NavigationMenuRootProps, 'asChild'> {
    items: readonly NavigationMenuOption[];
}

type __VLS_Slots$15 = {
    trigger?: (props: {
        item: NavigationMenuOption;
        open: boolean;
    }) => VNodeChild;
    content?: (props: {
        item: NavigationMenuOption;
        open: boolean;
    }) => VNodeChild;
    /** 插槽需返回单个链接元素，可用路由组件替换默认的 a。 */
    link?: (props: {
        item: NavigationMenuLinkOption;
    }) => VNodeChild;
};
declare const __VLS_base$15: vue.DefineComponent<NavigationMenuProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    select: (item: NavigationMenuLinkOption, event: CustomEvent<{
        originalEvent: Event;
    }>) => any;
    "update:modelValue": (value: string) => any;
}, string, vue.PublicProps, Readonly<NavigationMenuProps> & Readonly<{
    onSelect?: ((item: NavigationMenuLinkOption, event: CustomEvent<{
        originalEvent: Event;
    }>) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1h: __VLS_WithSlots$15<typeof __VLS_base$15, __VLS_Slots$15>;
declare const _default$1h: typeof __VLS_export$1h;

type __VLS_WithSlots$15<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$s: {
    modelValue: string;
};
declare var __VLS_10$3: {};
type __VLS_Slots$14 = {} & {
    default?: (props: typeof __VLS_8$s) => any;
} & {
    viewport?: (props: typeof __VLS_10$3) => any;
};
declare const __VLS_base$14: vue.DefineComponent<NavigationMenuRootProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (value: string) => any;
}, string, vue.PublicProps, Readonly<NavigationMenuRootProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {
    viewport: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1g: __VLS_WithSlots$14<typeof __VLS_base$14, __VLS_Slots$14>;
declare const _default$1g: typeof __VLS_export$1g;

type __VLS_WithSlots$14<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$L = NavigationMenuListProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_8$r: {};
type __VLS_Slots$13 = {} & {
    default?: (props: typeof __VLS_8$r) => any;
};
declare const __VLS_base$13: vue.DefineComponent<__VLS_Props$L, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$L> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1f: __VLS_WithSlots$13<typeof __VLS_base$13, __VLS_Slots$13>;
declare const _default$1f: typeof __VLS_export$1f;

type __VLS_WithSlots$13<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$K = NavigationMenuItemProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_8$q: {};
type __VLS_Slots$12 = {} & {
    default?: (props: typeof __VLS_8$q) => any;
};
declare const __VLS_base$12: vue.DefineComponent<__VLS_Props$K, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$K> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1e: __VLS_WithSlots$12<typeof __VLS_base$12, __VLS_Slots$12>;
declare const _default$1e: typeof __VLS_export$1e;

type __VLS_WithSlots$12<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$J = NavigationMenuTriggerProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_8$p: {};
type __VLS_Slots$11 = {} & {
    default?: (props: typeof __VLS_8$p) => any;
};
declare const __VLS_base$11: vue.DefineComponent<__VLS_Props$J, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$J> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1d: __VLS_WithSlots$11<typeof __VLS_base$11, __VLS_Slots$11>;
declare const _default$1d: typeof __VLS_export$1d;

type __VLS_WithSlots$11<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$I = NavigationMenuContentProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_8$o: {};
type __VLS_Slots$10 = {} & {
    default?: (props: typeof __VLS_8$o) => any;
};
declare const __VLS_base$10: vue.DefineComponent<__VLS_Props$I, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: reka_ui.PointerDownOutsideEvent) => any;
    focusOutside: (event: reka_ui.FocusOutsideEvent) => any;
    interactOutside: (event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$I> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: reka_ui.PointerDownOutsideEvent) => any) | undefined;
    onFocusOutside?: ((event: reka_ui.FocusOutsideEvent) => any) | undefined;
    onInteractOutside?: ((event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1c: __VLS_WithSlots$10<typeof __VLS_base$10, __VLS_Slots$10>;
declare const _default$1c: typeof __VLS_export$1c;

type __VLS_WithSlots$10<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$H = NavigationMenuLinkProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_8$n: {};
type __VLS_Slots$$ = {} & {
    default?: (props: typeof __VLS_8$n) => any;
};
declare const __VLS_base$$: vue.DefineComponent<__VLS_Props$H, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    select: (payload: CustomEvent<{
        originalEvent: Event;
    }>) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$H> & Readonly<{
    onSelect?: ((payload: CustomEvent<{
        originalEvent: Event;
    }>) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1b: __VLS_WithSlots$$<typeof __VLS_base$$, __VLS_Slots$$>;
declare const _default$1b: typeof __VLS_export$1b;

type __VLS_WithSlots$$<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$G = NavigationMenuViewportProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_7: {};
type __VLS_Slots$_ = {} & {
    default?: (props: typeof __VLS_7) => any;
};
declare const __VLS_base$_: vue.DefineComponent<__VLS_Props$G, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$G> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$1a: __VLS_WithSlots$_<typeof __VLS_base$_, __VLS_Slots$_>;
declare const _default$1a: typeof __VLS_export$1a;

type __VLS_WithSlots$_<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$F = NavigationMenuIndicatorProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_8$m: {};
type __VLS_Slots$Z = {} & {
    default?: (props: typeof __VLS_8$m) => any;
};
declare const __VLS_base$Z: vue.DefineComponent<__VLS_Props$F, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$F> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$19: __VLS_WithSlots$Z<typeof __VLS_base$Z, __VLS_Slots$Z>;
declare const _default$19: typeof __VLS_export$19;

type __VLS_WithSlots$Z<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const navigationMenuTriggerStyle: (props?: class_variance_authority_types.ClassProp | undefined) => string;

declare const radioGroupRootStyles: (props?: ({
    variant?: "button" | "default" | "segmented" | null | undefined;
    orientation?: "horizontal" | "vertical" | null | undefined;
    size?: "xs" | "sm" | "md" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
declare const radioGroupItemStyles: (props?: ({
    size?: "xs" | "sm" | "md" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type RadioGroupSize = NonNullable<VariantProps<typeof radioGroupItemStyles>['size']>;
type RadioGroupVariant = NonNullable<VariantProps<typeof radioGroupRootStyles>['variant']>;
type RadioGroupOrientation = NonNullable<VariantProps<typeof radioGroupRootStyles>['orientation']>;

type RadioGroupValue = string | number | bigint | Record<string, unknown> | null;
interface RadioGroupOption<V = RadioGroupValue> {
    label: string;
    value: V;
    description?: string;
    disabled?: boolean;
}
interface RadioGroupProps<V = RadioGroupValue> extends Omit<RadioGroupRootProps, 'modelValue' | 'defaultValue' | 'orientation'> {
    modelValue?: V;
    defaultValue?: V;
    options: RadioGroupOption<V>[];
    /** 默认圆点单选；按钮和分段外观默认横向排列。 */
    variant?: RadioGroupVariant;
    orientation?: RadioGroupOrientation;
    size?: RadioGroupSize;
    class?: string;
    ariaLabel?: string;
    ariaInvalid?: boolean | 'true' | 'false';
}

declare const __VLS_export$18: <V extends RadioGroupValue = RadioGroupValue>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal$6<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: vue.PublicProps & __VLS_PrettifyLocal$6<RadioGroupProps<V> & {
        onChange?: ((value: V) => any) | undefined;
        "onUpdate:modelValue"?: ((value: V) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {};
    emit: ((evt: "change", value: V) => void) & ((evt: "update:modelValue", value: V) => void);
}>) => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}> & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default$18: typeof __VLS_export$18;

type __VLS_PrettifyLocal$6<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};

type __VLS_Props$E = RadioGroupRootProps & {
    orientation?: RadioGroupOrientation;
    size?: RadioGroupSize;
    variant?: RadioGroupVariant;
    class?: string;
    ariaLabel?: string;
};
declare var __VLS_9$1: {};
type __VLS_Slots$Y = {} & {
    default?: (props: typeof __VLS_9$1) => any;
};
declare const __VLS_base$Y: vue.DefineComponent<__VLS_Props$E, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (payload: reka_ui.AcceptableValue) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$E> & Readonly<{
    "onUpdate:modelValue"?: ((payload: reka_ui.AcceptableValue) => any) | undefined;
}>, {
    ariaLabel: string;
    name: string;
    variant: RadioGroupVariant;
    asChild: boolean;
    class: string;
    as: reka_ui.AsTag | vue.Component;
    size: RadioGroupSize;
    disabled: boolean;
    orientation: "horizontal" | "vertical";
    dir: reka_ui.Direction;
    modelValue: reka_ui.AcceptableValue;
    required: boolean;
    defaultValue: reka_ui.AcceptableValue;
    loop: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$17: __VLS_WithSlots$Y<typeof __VLS_base$Y, __VLS_Slots$Y>;
declare const _default$17: typeof __VLS_export$17;

type __VLS_WithSlots$Y<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$D = RadioGroupItemProps & {
    size?: RadioGroupSize;
    variant?: RadioGroupVariant;
    class?: string;
    ariaLabel?: string;
};
declare var __VLS_8$l: {};
type __VLS_Slots$X = {} & {
    default?: (props: typeof __VLS_8$l) => any;
};
declare const __VLS_base$X: vue.DefineComponent<__VLS_Props$D, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    select: (event: reka_ui.RadioGroupItemSelectEvent) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$D> & Readonly<{
    onSelect?: ((event: reka_ui.RadioGroupItemSelectEvent) => any) | undefined;
}>, {
    ariaLabel: string;
    value: reka_ui.AcceptableValue;
    name: string;
    variant: RadioGroupVariant;
    asChild: boolean;
    class: string;
    as: reka_ui.AsTag | vue.Component;
    size: RadioGroupSize;
    disabled: boolean;
    id: string;
    required: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$16: __VLS_WithSlots$X<typeof __VLS_base$X, __VLS_Slots$X>;
declare const _default$16: typeof __VLS_export$16;

type __VLS_WithSlots$X<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const checkboxGroupStyles: (props?: ({
    orientation?: "horizontal" | "vertical" | null | undefined;
    size?: "xs" | "sm" | "md" | "lg" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
type CheckboxGroupOrientation = NonNullable<VariantProps<typeof checkboxGroupStyles>['orientation']>;

type CheckboxGroupValue = string | number | boolean | bigint | Record<string, unknown> | null;
interface CheckboxGroupOption<V = CheckboxGroupValue> {
    label: string;
    value: V;
    description?: string;
    disabled?: boolean;
}
interface CheckboxGroupProps<V = CheckboxGroupValue> {
    modelValue?: V[];
    options: CheckboxGroupOption<V>[];
    orientation?: CheckboxGroupOrientation;
    disabled?: boolean;
    size?: CheckboxSize;
    class?: string;
    ariaLabel?: string;
    ariaInvalid?: boolean | 'true' | 'false';
}

declare const __VLS_export$15: <V extends CheckboxGroupValue = CheckboxGroupValue>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal$5<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: vue.PublicProps & __VLS_PrettifyLocal$5<CheckboxGroupProps<V> & {
        onChange?: ((value: V[]) => any) | undefined;
        "onUpdate:modelValue"?: ((value: V[]) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {};
    emit: ((evt: "change", value: V[]) => void) & ((evt: "update:modelValue", value: V[]) => void);
}>) => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}> & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default$15: typeof __VLS_export$15;

type __VLS_PrettifyLocal$5<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};

type __VLS_Slots$W = {
    trigger?: () => unknown;
    header?: (props: DialogActionContext) => unknown;
    title?: () => unknown;
    description?: () => unknown;
    default?: (props: DialogActionContext) => unknown;
    footer?: (props: DialogActionContext & {
        confirmLoading: boolean;
    }) => unknown;
    cancel?: () => unknown;
    confirm?: (props: {
        loading: boolean;
    }) => unknown;
};
declare const __VLS_base$W: vue.DefineComponent<DialogProps, DialogExpose, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    close: () => any;
    cancel: (context: DialogActionContext) => any;
    confirm: (context: DialogActionContext) => any;
    open: () => any;
    "update:open": (value: boolean) => any;
}, string, vue.PublicProps, Readonly<DialogProps> & Readonly<{
    onClose?: (() => any) | undefined;
    onCancel?: ((context: DialogActionContext) => any) | undefined;
    onConfirm?: ((context: DialogActionContext) => any) | undefined;
    onOpen?: (() => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    title: string;
    description: string;
    ariaLabel: string;
    width: DialogWidth | string | number;
    open: boolean;
    defaultOpen: boolean;
    contentClass: string;
    modal: boolean;
    overlayClass: string;
    confirmLoading: boolean;
    closeOnConfirm: boolean;
    destroyOnClose: boolean;
    ariaDescription: string;
    overlayBlur: number;
    closeOnEscape: boolean;
    showCancel: boolean;
    cancelText: string;
    confirmText: string;
    cancelDisabled: boolean;
    confirmDisabled: boolean;
    confirmVariant: ButtonVariant;
    headerClass: string;
    bodyClass: string;
    footerClass: string;
    placement: "center" | "bottom";
    presentation: "overlay" | "inline";
    bodyMaxHeight: string | number;
    showClose: boolean;
    closeOnClickOutside: boolean;
    showFooter: boolean;
    footerPlacement: "bottom" | "content";
    footerLayout: DialogFooterLayout;
    showConfirm: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$14: __VLS_WithSlots$W<typeof __VLS_base$W, __VLS_Slots$W>;
declare const _default$14: typeof __VLS_export$14;

type __VLS_WithSlots$W<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$k: {
    open: boolean;
    close: () => void;
};
type __VLS_Slots$V = {} & {
    default?: (props: typeof __VLS_8$k) => any;
};
declare const __VLS_base$V: vue.DefineComponent<DialogRootProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, vue.PublicProps, Readonly<DialogRootProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    modal: boolean;
    unmountOnHide: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$13: __VLS_WithSlots$V<typeof __VLS_base$V, __VLS_Slots$V>;
declare const _default$13: typeof __VLS_export$13;

type __VLS_WithSlots$V<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$j: {};
type __VLS_Slots$U = {} & {
    default?: (props: typeof __VLS_8$j) => any;
};
declare const __VLS_base$U: vue.DefineComponent<DialogTriggerProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<DialogTriggerProps> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$12: __VLS_WithSlots$U<typeof __VLS_base$U, __VLS_Slots$U>;
declare const _default$12: typeof __VLS_export$12;

type __VLS_WithSlots$U<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$C = DialogContentProps & {
    class?: string;
    style?: StyleValue;
    overlayClass?: string;
    overlayBlur?: number;
    showCloseButton?: boolean;
    placement?: 'center' | 'bottom';
    closeButtonClass?: string;
    closeLabel?: string;
    portalTo?: string | HTMLElement;
    portalDisabled?: boolean;
};
declare var __VLS_26: {};
type __VLS_Slots$T = {} & {
    default?: (props: typeof __VLS_26) => any;
};
declare const __VLS_base$T: vue.DefineComponent<__VLS_Props$C, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: reka_ui.PointerDownOutsideEvent) => any;
    focusOutside: (event: reka_ui.FocusOutsideEvent) => any;
    interactOutside: (event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any;
    openAutoFocus: (event: Event) => any;
    closeAutoFocus: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$C> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: reka_ui.PointerDownOutsideEvent) => any) | undefined;
    onFocusOutside?: ((event: reka_ui.FocusOutsideEvent) => any) | undefined;
    onInteractOutside?: ((event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any) | undefined;
    onOpenAutoFocus?: ((event: Event) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
}>, {
    style: string | false | vue.CSSProperties | StyleValue[] | null;
    class: string;
    closeLabel: string;
    disableOutsidePointerEvents: boolean;
    overlayClass: string;
    overlayBlur: number;
    portalTo: string | HTMLElement;
    portalDisabled: boolean;
    showCloseButton: boolean;
    placement: "center" | "bottom";
    closeButtonClass: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$11: __VLS_WithSlots$T<typeof __VLS_base$T, __VLS_Slots$T>;
declare const _default$11: typeof __VLS_export$11;

type __VLS_WithSlots$T<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$B = DialogOverlayProps & {
    class?: string;
    blur?: number;
    local?: boolean;
};
declare const __VLS_export$10: vue.DefineComponent<__VLS_Props$B, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$B> & Readonly<{}>, {
    class: string;
    blur: number;
    local: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$10: typeof __VLS_export$10;

declare var __VLS_8$i: {};
type __VLS_Slots$S = {} & {
    default?: (props: typeof __VLS_8$i) => any;
};
declare const __VLS_base$S: vue.DefineComponent<DialogCloseProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<DialogCloseProps> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$$: __VLS_WithSlots$S<typeof __VLS_base$S, __VLS_Slots$S>;
declare const _default$$: typeof __VLS_export$$;

type __VLS_WithSlots$S<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$A = {
    class?: string;
};
declare var __VLS_1$b: {};
type __VLS_Slots$R = {} & {
    default?: (props: typeof __VLS_1$b) => any;
};
declare const __VLS_base$R: vue.DefineComponent<__VLS_Props$A, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$A> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$_: __VLS_WithSlots$R<typeof __VLS_base$R, __VLS_Slots$R>;
declare const _default$_: typeof __VLS_export$_;

type __VLS_WithSlots$R<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$z = {
    class?: string;
};
declare var __VLS_1$a: {};
type __VLS_Slots$Q = {} & {
    default?: (props: typeof __VLS_1$a) => any;
};
declare const __VLS_base$Q: vue.DefineComponent<__VLS_Props$z, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$z> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$Z: __VLS_WithSlots$Q<typeof __VLS_base$Q, __VLS_Slots$Q>;
declare const _default$Z: typeof __VLS_export$Z;

type __VLS_WithSlots$Q<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$y = DialogTitleProps & {
    class?: string;
};
declare var __VLS_8$h: {};
type __VLS_Slots$P = {} & {
    default?: (props: typeof __VLS_8$h) => any;
};
declare const __VLS_base$P: vue.DefineComponent<__VLS_Props$y, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$y> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$Y: __VLS_WithSlots$P<typeof __VLS_base$P, __VLS_Slots$P>;
declare const _default$Y: typeof __VLS_export$Y;

type __VLS_WithSlots$P<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$x = DialogDescriptionProps & {
    class?: string;
};
declare var __VLS_8$g: {};
type __VLS_Slots$O = {} & {
    default?: (props: typeof __VLS_8$g) => any;
};
declare const __VLS_base$O: vue.DefineComponent<__VLS_Props$x, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$x> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$X: __VLS_WithSlots$O<typeof __VLS_base$O, __VLS_Slots$O>;
declare const _default$X: typeof __VLS_export$X;

type __VLS_WithSlots$O<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$w = DropdownMenuRootProps & {
    size?: UiSize;
};
declare var __VLS_8$f: {};
type __VLS_Slots$N = {} & {
    default?: (props: typeof __VLS_8$f) => any;
};
declare const __VLS_base$N: vue.DefineComponent<__VLS_Props$w, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:open": (payload: boolean) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$w> & Readonly<{
    "onUpdate:open"?: ((payload: boolean) => any) | undefined;
}>, {
    size: UiSize;
    modal: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$W: __VLS_WithSlots$N<typeof __VLS_base$N, __VLS_Slots$N>;
declare const _default$W: typeof __VLS_export$W;

type __VLS_WithSlots$N<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$e: {};
type __VLS_Slots$M = {} & {
    default?: (props: typeof __VLS_8$e) => any;
};
declare const __VLS_base$M: vue.DefineComponent<DropdownMenuTriggerProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<DropdownMenuTriggerProps> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$V: __VLS_WithSlots$M<typeof __VLS_base$M, __VLS_Slots$M>;
declare const _default$V: typeof __VLS_export$V;

type __VLS_WithSlots$M<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$v = DropdownMenuContentProps & {
    class?: string;
};
declare var __VLS_20$1: {};
type __VLS_Slots$L = {} & {
    default?: (props: typeof __VLS_20$1) => any;
};
declare const __VLS_base$L: vue.DefineComponent<__VLS_Props$v, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: reka_ui.PointerDownOutsideEvent) => any;
    focusOutside: (event: reka_ui.FocusOutsideEvent) => any;
    interactOutside: (event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any;
    closeAutoFocus: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$v> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: reka_ui.PointerDownOutsideEvent) => any) | undefined;
    onFocusOutside?: ((event: reka_ui.FocusOutsideEvent) => any) | undefined;
    onInteractOutside?: ((event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
}>, {
    class: string;
    align: "end" | "center" | "start";
    sideOffset: number;
    avoidCollisions: boolean;
    sideFlip: boolean;
    alignFlip: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$U: __VLS_WithSlots$L<typeof __VLS_base$L, __VLS_Slots$L>;
declare const _default$U: typeof __VLS_export$U;

type __VLS_WithSlots$L<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type DropdownItemVariant = 'default' | 'destructive';

type __VLS_Props$u = DropdownMenuItemProps & {
    variant?: DropdownItemVariant;
    inset?: boolean;
    class?: string;
};
declare var __VLS_10$2: {};
type __VLS_Slots$K = {} & {
    default?: (props: typeof __VLS_10$2) => any;
};
declare const __VLS_base$K: vue.DefineComponent<__VLS_Props$u, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    select: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$u> & Readonly<{
    onSelect?: ((event: Event) => any) | undefined;
}>, {
    variant: DropdownItemVariant;
    class: string;
    inset: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$T: __VLS_WithSlots$K<typeof __VLS_base$K, __VLS_Slots$K>;
declare const _default$T: typeof __VLS_export$T;

type __VLS_WithSlots$K<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$d: {};
type __VLS_Slots$J = {} & {
    default?: (props: typeof __VLS_8$d) => any;
};
declare const __VLS_base$J: vue.DefineComponent<DropdownMenuGroupProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<DropdownMenuGroupProps> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$S: __VLS_WithSlots$J<typeof __VLS_base$J, __VLS_Slots$J>;
declare const _default$S: typeof __VLS_export$S;

type __VLS_WithSlots$J<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$t = DropdownMenuSeparatorProps & {
    class?: string;
};
declare const __VLS_export$R: vue.DefineComponent<__VLS_Props$t, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$t> & Readonly<{}>, {
    class: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$R: typeof __VLS_export$R;

type __VLS_Props$s = DropdownMenuLabelProps & {
    inset?: boolean;
    class?: string;
};
declare var __VLS_8$c: {};
type __VLS_Slots$I = {} & {
    default?: (props: typeof __VLS_8$c) => any;
};
declare const __VLS_base$I: vue.DefineComponent<__VLS_Props$s, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$s> & Readonly<{}>, {
    class: string;
    inset: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$Q: __VLS_WithSlots$I<typeof __VLS_base$I, __VLS_Slots$I>;
declare const _default$Q: typeof __VLS_export$Q;

type __VLS_WithSlots$I<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_1$9: {};
type __VLS_Slots$H = {} & {
    default?: (props: typeof __VLS_1$9) => any;
};
declare const __VLS_base$H: vue.DefineComponent<{}, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const __VLS_export$P: __VLS_WithSlots$H<typeof __VLS_base$H, __VLS_Slots$H>;
declare const _default$P: typeof __VLS_export$P;

type __VLS_WithSlots$H<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$b: {
    open: boolean;
    close: () => void;
};
type __VLS_Slots$G = {} & {
    default?: (props: typeof __VLS_8$b) => any;
};
declare const __VLS_base$G: vue.DefineComponent<PopoverRootProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, vue.PublicProps, Readonly<PopoverRootProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    modal: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$O: __VLS_WithSlots$G<typeof __VLS_base$G, __VLS_Slots$G>;
declare const _default$O: typeof __VLS_export$O;

type __VLS_WithSlots$G<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$a: {};
type __VLS_Slots$F = {} & {
    default?: (props: typeof __VLS_8$a) => any;
};
declare const __VLS_base$F: vue.DefineComponent<PopoverTriggerProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<PopoverTriggerProps> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$N: __VLS_WithSlots$F<typeof __VLS_base$F, __VLS_Slots$F>;
declare const _default$N: typeof __VLS_export$N;

type __VLS_WithSlots$F<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$r = PopoverContentProps & {
    class?: string;
};
declare var __VLS_23$3: {};
type __VLS_Slots$E = {} & {
    default?: (props: typeof __VLS_23$3) => any;
};
declare const __VLS_base$E: vue.DefineComponent<__VLS_Props$r, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: reka_ui.PointerDownOutsideEvent) => any;
    focusOutside: (event: reka_ui.FocusOutsideEvent) => any;
    interactOutside: (event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any;
    openAutoFocus: (event: Event) => any;
    closeAutoFocus: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$r> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: reka_ui.PointerDownOutsideEvent) => any) | undefined;
    onFocusOutside?: ((event: reka_ui.FocusOutsideEvent) => any) | undefined;
    onInteractOutside?: ((event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any) | undefined;
    onOpenAutoFocus?: ((event: Event) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
}>, {
    class: string;
    align: "end" | "center" | "start";
    sideOffset: number;
    prioritizePosition: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$M: __VLS_WithSlots$E<typeof __VLS_base$E, __VLS_Slots$E>;
declare const _default$M: typeof __VLS_export$M;

type __VLS_WithSlots$E<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$9: {};
type __VLS_Slots$D = {} & {
    default?: (props: typeof __VLS_8$9) => any;
};
declare const __VLS_base$D: vue.DefineComponent<PopoverPortalProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<PopoverPortalProps> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$L: __VLS_WithSlots$D<typeof __VLS_base$D, __VLS_Slots$D>;
declare const _default$L: typeof __VLS_export$L;

type __VLS_WithSlots$D<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$8: {
    open: boolean;
};
type __VLS_Slots$C = {} & {
    default?: (props: typeof __VLS_8$8) => any;
};
declare const __VLS_base$C: vue.DefineComponent<TooltipRootProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, vue.PublicProps, Readonly<TooltipRootProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$K: __VLS_WithSlots$C<typeof __VLS_base$C, __VLS_Slots$C>;
declare const _default$K: typeof __VLS_export$K;

type __VLS_WithSlots$C<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$q = TooltipContentProps & {
    class?: string;
    prioritizePosition?: boolean;
};
declare var __VLS_17: {};
type __VLS_Slots$B = {} & {
    default?: (props: typeof __VLS_17) => any;
};
declare const __VLS_base$B: vue.DefineComponent<__VLS_Props$q, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$q> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: Event) => any) | undefined;
}>, {
    class: string;
    align: "end" | "center" | "start";
    side: "left" | "right" | "top" | "bottom";
    sideOffset: number;
    avoidCollisions: boolean;
    collisionPadding: number | Partial<Record<"left" | "right" | "top" | "bottom", number>>;
    sticky: "partial" | "always";
    prioritizePosition: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$J: __VLS_WithSlots$B<typeof __VLS_base$B, __VLS_Slots$B>;
declare const _default$J: typeof __VLS_export$J;

type __VLS_WithSlots$B<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$7: {};
type __VLS_Slots$A = {} & {
    default?: (props: typeof __VLS_8$7) => any;
};
declare const __VLS_base$A: vue.DefineComponent<TooltipProviderProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<TooltipProviderProps> & Readonly<{}>, {
    delayDuration: number;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$I: __VLS_WithSlots$A<typeof __VLS_base$A, __VLS_Slots$A>;
declare const _default$I: typeof __VLS_export$I;

type __VLS_WithSlots$A<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type TooltipSide = NonNullable<TooltipContentProps['side']>;
type TooltipAlign = NonNullable<TooltipContentProps['align']>;
interface TooltipTextProps {
    content: string;
    side?: TooltipSide;
    align?: TooltipAlign;
    sideOffset?: number;
    alignOffset?: number;
    delayDuration?: number;
    disabled?: boolean;
    contentClass?: string;
}
type TooltipDirectiveOptions = TooltipTextProps;
type TooltipDirectiveValue = string | TooltipDirectiveOptions;

declare var __VLS_14$1: {};
type __VLS_Slots$z = {} & {
    default?: (props: typeof __VLS_14$1) => any;
};
declare const __VLS_base$z: vue.DefineComponent<TooltipTextProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<TooltipTextProps> & Readonly<{}>, {
    disabled: boolean;
    align: TooltipAlign;
    delayDuration: number;
    side: TooltipSide;
    sideOffset: number;
    alignOffset: number;
    contentClass: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$H: __VLS_WithSlots$z<typeof __VLS_base$z, __VLS_Slots$z>;
declare const _default$H: typeof __VLS_export$H;

type __VLS_WithSlots$z<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8$6: {};
type __VLS_Slots$y = {} & {
    default?: (props: typeof __VLS_8$6) => any;
};
declare const __VLS_base$y: vue.DefineComponent<TooltipTriggerProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<TooltipTriggerProps> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$G: __VLS_WithSlots$y<typeof __VLS_base$y, __VLS_Slots$y>;
declare const _default$G: typeof __VLS_export$G;

type __VLS_WithSlots$y<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const vTooltip: ObjectDirective<HTMLElement, TooltipDirectiveValue>;

type BindCallback = <Args extends unknown[], Result>(callback: (...args: Args) => Result) => (...args: Args) => Result;
declare const METHOD_CALLBACK_KEY: InjectionKey<BindCallback>;
/** 在公开方法内绑定需要延迟执行的回调，独立使用时保持原回调。 */
declare function useMethodCallback(): BindCallback;

/** 标签和普通选项正文共用的字号。 */
declare const CONTROL_TEXT_SIZE_CLASS: {
    readonly xs: "text-xs";
    readonly sm: "text-[13px]";
    readonly md: "text-sm";
    readonly lg: "text-sm";
};

type LocaleMessageDictionary = Record<string, string>;
type LocaleMessageParams = Record<string, string | number | boolean>;

type __VLS_Props$p = {
    messages: LocaleMessageDictionary;
};
declare var __VLS_1$8: {};
type __VLS_Slots$x = {} & {
    default?: (props: typeof __VLS_1$8) => any;
};
declare const __VLS_base$x: vue.DefineComponent<__VLS_Props$p, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$p> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$F: __VLS_WithSlots$x<typeof __VLS_base$x, __VLS_Slots$x>;
declare const _default$F: typeof __VLS_export$F;

type __VLS_WithSlots$x<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare function useLocaleMessages<Messages extends object = LocaleMessageDictionary>(): {
    messages: vue.ComputedRef<Messages>;
    t: <Key extends Extract<keyof Messages, string>>(key: Key, params?: LocaleMessageParams) => string;
};

/**
 * 缩放滚动内容时，应同时缩放滚动容器并设置尺寸；
 * 只缩放视口内的内容会使溢出计算仍使用原始高度。
 */
type __VLS_Props$o = {
    /** 启用的滚动轴，同时决定视口的 overflow 方向；默认 both。 */
    orientation?: 'vertical' | 'horizontal' | 'both';
    /** 开启滚动边缘渐隐，方向跟随 orientation；默认关闭。 */
    fade?: boolean;
    /** 是否展示滚动条，隐藏后仍保留滚动能力；默认开启。 */
    showScrollbar?: boolean;
    /**
     * 让插槽的单个根节点直接作为视口内容，适合内容需要撑满视口的场景。
     * 横向滚动通常保持默认值，以保留内部 wrapper 的最小内容宽度。
     */
    asChild?: boolean;
    /** 追加到滚动视口的 class。 */
    viewportClass?: string;
    /** 接管现有的第三方滚动视口；传 null 表示视口尚未就绪。 */
    viewportElement?: HTMLElement | null;
    /** 第三方视口的内容节点，用于监听内容尺寸变化。 */
    contentElement?: HTMLElement | null;
    /** 追加到根的 class. */
    class?: string;
};
declare var __VLS_15: {};
declare var __VLS_23$2: {};
type __VLS_Slots$w = {} & {
    default?: (props: typeof __VLS_15) => any;
} & {
    default?: (props: typeof __VLS_23$2) => any;
};
declare const __VLS_base$w: vue.DefineComponent<__VLS_Props$o, {
    rootEl: vue.ComputedRef<HTMLElement | null>;
    viewportEl: vue.ComputedRef<HTMLElement | null>;
}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$o> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    orientation: "vertical" | "horizontal" | "both";
    viewportElement: HTMLElement | null;
    contentElement: HTMLElement | null;
    showScrollbar: boolean;
    fade: boolean;
    viewportClass: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$E: __VLS_WithSlots$w<typeof __VLS_base$w, __VLS_Slots$w>;
declare const _default$E: typeof __VLS_export$E;

type __VLS_WithSlots$w<T, S> = T & {
    new (): {
        $slots: S;
    };
};

interface ResizablePanelOption extends Pick<SplitterPanelProps, 'defaultSize' | 'minSize' | 'maxSize' | 'collapsible' | 'collapsedSize' | 'sizeUnit'> {
    /** 对应具名内容插槽，同一组内保持唯一。 */
    key: string;
    /** 面板容器样式，边框在容器自身绘制以免被内容裁切。 */
    class?: HTMLAttributes['class'];
}
interface ResizableProps {
    panels: readonly ResizablePanelOption[];
    direction?: SplitterGroupProps['direction'];
    withHandle?: boolean;
    handleLabel?: string;
    keyboardResizeBy?: number;
    class?: HTMLAttributes['class'];
}

declare var __VLS_22: string;
declare var __VLS_23$1: {};
type __VLS_Slots$v = {} & {
    [K in NonNullable<typeof __VLS_22>]?: (props: typeof __VLS_23$1) => any;
};
declare const __VLS_base$v: vue.DefineComponent<ResizableProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    layout: (sizes: number[]) => any;
}, string, vue.PublicProps, Readonly<ResizableProps> & Readonly<{
    onLayout?: ((sizes: number[]) => any) | undefined;
}>, {
    direction: reka_ui.SplitterGroupProps["direction"];
    withHandle: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$D: __VLS_WithSlots$v<typeof __VLS_base$v, __VLS_Slots$v>;
declare const _default$D: typeof __VLS_export$D;

type __VLS_WithSlots$v<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$n = SplitterGroupProps & {
    class?: HTMLAttributes['class'];
};
declare var __VLS_10$1: {};
type __VLS_Slots$u = {} & {
    default?: (props: typeof __VLS_10$1) => any;
};
declare const __VLS_base$u: vue.DefineComponent<__VLS_Props$n, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    layout: (sizes: number[]) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$n> & Readonly<{
    onLayout?: ((sizes: number[]) => any) | undefined;
}>, {
    class: string | false | Record<string, any> | vue.ClassValue[] | null;
    direction: "horizontal" | "vertical";
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$C: __VLS_WithSlots$u<typeof __VLS_base$u, __VLS_Slots$u>;
declare const _default$C: typeof __VLS_export$C;

type __VLS_WithSlots$u<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$m = SplitterPanelProps & {
    class?: HTMLAttributes['class'];
    inert?: HTMLAttributes['inert'];
};
declare var __VLS_9: {};
type __VLS_Slots$t = {} & {
    default?: (props: typeof __VLS_9) => any;
};
declare const __VLS_base$t: vue.DefineComponent<__VLS_Props$m, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$m> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$B: __VLS_WithSlots$t<typeof __VLS_base$t, __VLS_Slots$t>;
declare const _default$B: typeof __VLS_export$B;

type __VLS_WithSlots$t<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$l = SplitterResizeHandleProps & {
    withHandle?: boolean;
    class?: HTMLAttributes['class'];
};
declare var __VLS_12: {};
type __VLS_Slots$s = {} & {
    default?: (props: typeof __VLS_12) => any;
};
declare const __VLS_base$s: vue.DefineComponent<__VLS_Props$l, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    dragging: (active: boolean) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$l> & Readonly<{
    onDragging?: ((active: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$A: __VLS_WithSlots$s<typeof __VLS_base$s, __VLS_Slots$s>;
declare const _default$A: typeof __VLS_export$A;

type __VLS_WithSlots$s<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type TreeKey = string | number;
interface TreeNode {
    value: TreeKey;
    label: string;
    children?: TreeNode[];
    disabled?: boolean;
}
type TreeSelectionMode = 'none' | 'single' | 'multiple';
interface TreeVirtualOptions {
    /** 可见节点达到该数量后启用虚拟列表。 */
    threshold?: number;
    /** 预估行高，单位 px。 */
    estimateSize?: number;
    /** 视口外额外渲染的节点数量。 */
    overscan?: number;
}
interface TreeProps<T extends object = TreeNode> {
    items: T[];
    modelValue?: TreeKey | TreeKey[] | null;
    expandedKeys?: TreeKey[];
    defaultExpandedKeys?: TreeKey[];
    selectionMode?: TreeSelectionMode;
    /** 多选时父子节点是否互不联动。默认 false，保持级联勾选。 */
    checkStrictly?: boolean;
    getKey?: (item: T) => TreeKey;
    getLabel?: (item: T) => string;
    getChildren?: (item: T) => T[] | undefined;
    getDisabled?: (item: T) => boolean;
    filter?: string;
    filterMethod?: (query: string, item: T, label: string) => boolean;
    virtual?: boolean | TreeVirtualOptions;
    indent?: number;
    /** 是否显示节点图标（包括内置图标与 `icon` 插槽）。默认 true。 */
    showIcon?: boolean;
    /** 使用 ScrollArea 提供横向和纵向滚动条。 */
    scrollArea?: boolean;
    /** 启用 ScrollArea 时追加到滚动视口的 class。 */
    scrollAreaViewportClass?: string;
    /** 悬停嵌套节点时显示父级缩进指示线。 */
    hoverIndentGuide?: boolean;
    class?: string;
    ariaLabel?: string;
}
interface TreeItemSlotProps<T extends object = TreeNode> {
    item: T;
    key: TreeKey;
    label: string;
    level: number;
    isLeaf: boolean;
    isExpanded: boolean;
    isSelected: boolean;
    isIndeterminate: boolean;
    disabled: boolean;
    toggle: () => void;
    select: () => void;
}
interface TreeExpose {
    rootEl: HTMLElement | null;
    itemsEl: HTMLElement | null;
    scrollToKey: (key: TreeKey) => boolean;
}

declare const __VLS_export$z: <T extends object = TreeNode>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal$4<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: vue.PublicProps & __VLS_PrettifyLocal$4<TreeProps<T> & {
        "onUpdate:modelValue"?: ((value: TreeKey | TreeKey[] | null) => any) | undefined;
        onCheck?: ((item: T, key: TreeKey, checked: boolean, value: TreeKey[]) => any) | undefined;
        "onUpdate:expandedKeys"?: ((value: TreeKey[]) => any) | undefined;
        onNodeClick?: ((item: T, key: TreeKey) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: vue.ShallowUnwrapRef<TreeExpose>) => void;
    attrs: any;
    slots: {
        icon?: (props: TreeItemSlotProps<T>) => unknown;
        label?: (props: TreeItemSlotProps<T>) => unknown;
        suffix?: (props: TreeItemSlotProps<T>) => unknown;
        empty?: (props: {
            filter: string;
        }) => unknown;
    };
    emit: {
        (event: "update:modelValue", value: TreeKey | TreeKey[] | null): void;
        (event: "update:expandedKeys", value: TreeKey[]): void;
        (event: "nodeClick", item: T, key: TreeKey): void;
        (event: "check", item: T, key: TreeKey, checked: boolean, value: TreeKey[]): void;
    };
}>) => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}> & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default$z: typeof __VLS_export$z;

type __VLS_PrettifyLocal$4<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};

type TreeSelectCheckedStrategy = 'child' | 'parent' | 'all';
type TreeSelectModelValue<Multiple extends boolean | undefined = undefined> = Multiple extends true ? TreeKey[] : TreeKey | null;
interface TreeSelectProps<T extends object = TreeNode, Multiple extends boolean | undefined = boolean | undefined> {
    items: T[];
    modelValue?: TreeSelectModelValue<Multiple>;
    multiple?: Multiple & boolean;
    checkStrictly?: boolean;
    showCheckedStrategy?: TreeSelectCheckedStrategy;
    expandedKeys?: TreeKey[];
    defaultExpandedKeys?: TreeKey[];
    /** 默认展开所有有子节点的项；受控 expandedKeys 优先。 */
    defaultExpandAll?: boolean;
    getKey?: (item: T) => TreeKey;
    getLabel?: (item: T) => string;
    getChildren?: (item: T) => T[] | undefined;
    getDisabled?: (item: T) => boolean;
    placeholder?: string;
    disabled?: boolean;
    clearable?: boolean;
    filterable?: boolean;
    searchPlaceholder?: string;
    filterMethod?: (query: string, item: T, label: string) => boolean;
    maxTagCount?: number;
    size?: UiSize;
    virtual?: boolean | TreeVirtualOptions;
    indent?: number;
    /** 是否显示下拉树节点图标（包括内置图标与 `icon` 插槽）。默认 true。 */
    showIcon?: boolean;
    hoverIndentGuide?: boolean;
    open?: boolean;
    id?: string;
    ariaDescribedby?: string;
    ariaLabel?: string;
    class?: string;
    triggerClass?: string;
    contentClass?: string;
    keepPopperSize?: boolean;
}
interface TreeSelectEntry<T extends object = TreeNode> {
    key: TreeKey;
    label: string;
    item: T | null;
    disabled: boolean;
}
interface TreeSelectExpose {
    triggerEl: HTMLElement | null;
    treeRef: TreeExpose | null;
    focus(): void;
    blur(): void;
    open(): void;
    close(): void;
}
type TreeSelectNodeSlotProps<T extends object = TreeNode> = TreeItemSlotProps<T>;

declare const __VLS_export$y: <T extends object = TreeNode, Multiple extends boolean | undefined = undefined>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal$3<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: vue.PublicProps & __VLS_PrettifyLocal$3<TreeSelectProps<T, Multiple> & {
        onSelect?: ((key: TreeKey, item: T) => any) | undefined;
        onClear?: (() => any) | undefined;
        onBlur?: (() => any) | undefined;
        onChange?: ((value: TreeSelectModelValue<Multiple>) => any) | undefined;
        onFocus?: (() => any) | undefined;
        "onUpdate:modelValue"?: ((value: TreeSelectModelValue<Multiple>) => any) | undefined;
        "onUpdate:open"?: ((value: boolean) => any) | undefined;
        onDeselect?: ((key: TreeKey, item: T) => any) | undefined;
        "onUpdate:expandedKeys"?: ((value: TreeKey[]) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: vue.ShallowUnwrapRef<TreeSelectExpose>) => void;
    attrs: any;
    slots: {
        trigger?: (props: {
            selected: TreeSelectEntry<T> | null;
            selectedEntries: ReadonlyArray<TreeSelectEntry<T>>;
            placeholder: string | undefined;
        }) => unknown;
        tag?: (props: TreeSelectEntry<T> & {
            index: number;
            remove: () => void;
        }) => unknown;
        'max-tag-placeholder'?: (props: {
            omittedEntries: ReadonlyArray<TreeSelectEntry<T>>;
        }) => unknown;
        icon?: (props: TreeItemSlotProps<T>) => unknown;
        label?: (props: TreeItemSlotProps<T>) => unknown;
        suffix?: (props: TreeItemSlotProps<T>) => unknown;
        empty?: (props: {
            filter: string;
        }) => unknown;
    };
    emit: {
        (event: "update:modelValue", value: TreeSelectModelValue<Multiple>): void;
        (event: "change", value: TreeSelectModelValue<Multiple>): void;
        (event: "select", key: TreeKey, item: T): void;
        (event: "deselect", key: TreeKey, item: T): void;
        (event: "clear"): void;
        (event: "update:open", value: boolean): void;
        (event: "update:expandedKeys", value: TreeKey[]): void;
        (event: "focus"): void;
        (event: "blur"): void;
    };
}>) => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}> & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default$y: typeof __VLS_export$y;

type __VLS_PrettifyLocal$3<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};

type CascaderValue = string | number;
type CascaderCheckedStrategy = 'child' | 'parent' | 'all';
type CascaderExpandTrigger = 'click' | 'hover';
interface CascaderOption<V extends CascaderValue = CascaderValue> {
    value: V;
    label: string;
    children?: CascaderOption<V>[];
    disabled?: boolean;
    /** 异步加载时，false 表示仍有尚未加载的子级。 */
    isLeaf?: boolean;
}
type CascaderModelValue<V extends CascaderValue = CascaderValue, Multiple extends boolean = false, EmitPath extends boolean = true> = Multiple extends true ? EmitPath extends true ? V[][] : V[] : EmitPath extends true ? V[] | null : V | null;
interface CascaderBaseProps<T extends object = CascaderOption> {
    options: ReadonlyArray<T>;
    getValue?: (option: T) => CascaderValue;
    getLabel?: (option: T) => string;
    getChildren?: (option: T) => ReadonlyArray<T> | undefined;
    getDisabled?: (option: T) => boolean;
    getIsLeaf?: (option: T) => boolean | undefined;
    changeOnSelect?: boolean;
    checkStrictly?: boolean;
    showCheckedStrategy?: CascaderCheckedStrategy;
    expandTrigger?: CascaderExpandTrigger;
    filterable?: boolean;
    filterMethod?: (query: string, path: ReadonlyArray<T>) => boolean;
    searchPlaceholder?: string;
    loadData?: (path: ReadonlyArray<T>) => Promise<ReadonlyArray<T>>;
    expandedPath?: CascaderValue[];
    defaultExpandedPath?: CascaderValue[];
    disabled?: boolean;
    maxTagCount?: number;
    size?: UiSize;
    class?: string;
    contentClass?: string;
    keepPopperSize?: boolean;
}
interface CascaderPanelProps<T extends object = CascaderOption, V extends CascaderValue = CascaderValue, Multiple extends boolean = false, EmitPath extends boolean = true> extends CascaderBaseProps<T> {
    modelValue?: CascaderModelValue<V, Multiple, EmitPath>;
    multiple?: Multiple;
    emitPath?: EmitPath;
    ariaLabel?: string;
}
interface CascaderProps<T extends object = CascaderOption, V extends CascaderValue = CascaderValue, Multiple extends boolean = false, EmitPath extends boolean = true> extends CascaderPanelProps<T, V, Multiple, EmitPath> {
    placeholder?: string;
    clearable?: boolean;
    open?: boolean;
    id?: string;
    ariaDescribedby?: string;
    triggerClass?: string;
}
interface CascaderEntry<T extends object = CascaderOption> {
    path: CascaderValue[];
    labels: string[];
    options: T[];
    option: T;
    disabled: boolean;
}
interface CascaderExpose {
    triggerEl: HTMLElement | null;
    focus(): void;
    blur(): void;
    open(): void;
    close(): void;
}
interface CascaderPanelExpose {
    rootEl: HTMLElement | null;
    focusFirst(): void;
}

declare const __VLS_export$x: <T extends object = CascaderOption<CascaderValue>, V extends CascaderValue = CascaderValue, Multiple extends boolean = false, EmitPath extends boolean = true>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal$2<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: vue.PublicProps & __VLS_PrettifyLocal$2<CascaderProps<T, V, Multiple, EmitPath> & {
        onSelect?: ((path: T[]) => any) | undefined;
        onClear?: (() => any) | undefined;
        onLoadError?: ((path: T[], error: unknown) => any) | undefined;
        onSearch?: ((query: string) => any) | undefined;
        onBlur?: (() => any) | undefined;
        onChange?: ((value: CascaderModelValue<V, Multiple, EmitPath>, paths: T[][]) => any) | undefined;
        onFocus?: (() => any) | undefined;
        "onUpdate:modelValue"?: ((value: CascaderModelValue<V, Multiple, EmitPath>) => any) | undefined;
        "onUpdate:open"?: ((open: boolean) => any) | undefined;
        onDeselect?: ((path: T[]) => any) | undefined;
        "onUpdate:expandedPath"?: ((path: CascaderValue[]) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: vue.ShallowUnwrapRef<CascaderExpose>) => void;
    attrs: any;
    slots: {
        trigger?: (props: {
            selected: CascaderEntry<T> | null;
            selectedEntries: CascaderEntry<T>[];
            placeholder: string;
        }) => unknown;
        tag?: (props: {
            entry: CascaderEntry<T>;
            index: number;
            remove: () => void;
        }) => unknown;
        'max-tag-placeholder'?: (props: {
            omittedEntries: CascaderEntry<T>[];
        }) => unknown;
        option?: (props: {
            option: T;
            path: T[];
            depth: number;
            selected: boolean;
            indeterminate: boolean;
            loading: boolean;
        }) => unknown;
        'search-result'?: (props: {
            option: T;
            path: T[];
            labels: string[];
        }) => unknown;
        empty?: () => unknown;
        loading?: (props: {
            path: T[];
        }) => unknown;
    };
    emit: {
        (event: "update:modelValue", value: CascaderModelValue<V, Multiple, EmitPath>): void;
        (event: "change", value: CascaderModelValue<V, Multiple, EmitPath>, paths: T[][]): void;
        (event: "select", path: T[]): void;
        (event: "deselect", path: T[]): void;
        (event: "update:expandedPath", path: CascaderValue[]): void;
        (event: "loadError", path: T[], error: unknown): void;
        (event: "search", query: string): void;
        (event: "update:open", open: boolean): void;
        (event: "clear"): void;
        (event: "focus"): void;
        (event: "blur"): void;
    };
}>) => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}> & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default$x: typeof __VLS_export$x;

type __VLS_PrettifyLocal$2<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};

declare const __VLS_export$w: <T extends object = CascaderOption<CascaderValue>, V extends CascaderValue = CascaderValue, Multiple extends boolean = false, EmitPath extends boolean = true>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal$1<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: vue.PublicProps & __VLS_PrettifyLocal$1<CascaderPanelProps<T, V, Multiple, EmitPath> & {
        onSelect?: ((path: T[]) => any) | undefined;
        onLoadError?: ((path: T[], error: unknown) => any) | undefined;
        onSearch?: ((query: string) => any) | undefined;
        onChange?: ((value: CascaderModelValue<V, Multiple, EmitPath>, paths: T[][]) => any) | undefined;
        "onUpdate:modelValue"?: ((value: CascaderModelValue<V, Multiple, EmitPath>) => any) | undefined;
        onDeselect?: ((path: T[]) => any) | undefined;
        "onUpdate:expandedPath"?: ((path: CascaderValue[]) => any) | undefined;
        onFinish?: (() => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: vue.ShallowUnwrapRef<CascaderPanelExpose>) => void;
    attrs: any;
    slots: {
        option?: (props: {
            option: T;
            path: T[];
            depth: number;
            selected: boolean;
            indeterminate: boolean;
            loading: boolean;
        }) => unknown;
        'search-result'?: (props: {
            option: T;
            path: T[];
            labels: string[];
        }) => unknown;
        empty?: () => unknown;
        loading?: (props: {
            path: T[];
        }) => unknown;
    };
    emit: {
        (event: "update:modelValue", value: CascaderModelValue<V, Multiple, EmitPath>): void;
        (event: "change", value: CascaderModelValue<V, Multiple, EmitPath>, paths: T[][]): void;
        (event: "select", path: T[]): void;
        (event: "deselect", path: T[]): void;
        (event: "update:expandedPath", path: CascaderValue[]): void;
        (event: "loadError", path: T[], error: unknown): void;
        (event: "search", query: string): void;
        (event: "finish"): void;
    };
}>) => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}> & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default$w: typeof __VLS_export$w;

type __VLS_PrettifyLocal$1<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};

type ColorPickerFormat = 'hex' | 'rgb' | 'hsb';
type ColorPickerSize = 'xs' | 'sm' | 'md' | 'lg';
type ColorPickerTrigger = 'click' | 'hover';
type ColorPickerPlacement = 'top' | 'topLeft' | 'topRight' | 'bottom' | 'bottomLeft' | 'bottomRight' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end';
interface ColorPickerPreset {
    /** 预设分组的标题。 */
    label: string;
    /** 可快速选择的颜色值。 */
    colors: ReadonlyArray<string>;
    /** 是否默认展开，默认为 true。 */
    defaultOpen?: boolean;
    /** 用于稳定标识分组的 key。 */
    key?: string | number;
}
interface ColorPickerProps {
    /** 当前颜色，传 null 表示没有颜色。 */
    modelValue?: string | null;
    /** 非受控模式下的初始颜色。 */
    defaultValue?: string;
    /** 初始显示的颜色格式。 */
    defaultFormat?: ColorPickerFormat;
    /** 当前显示的颜色格式。 */
    format?: ColorPickerFormat;
    /** 是否允许清除颜色。 */
    allowClear?: boolean;
    /** 是否禁用透明度调节。 */
    disabledAlpha?: boolean;
    /** 是否禁用颜色格式切换。 */
    disabledFormat?: boolean;
    /** 是否禁用颜色选择器。 */
    disabled?: boolean;
    /** 是否在触发器中显示颜色文本。 */
    showText?: boolean;
    /** 是否在触发器中显示下拉箭头，默认关闭。 */
    showArrow?: boolean;
    /** 是否在滑块右侧显示当前颜色预览，默认开启。 */
    showPreview?: boolean;
    /** 触发器尺寸，不传时跟随 ConfigProvider。 */
    size?: ColorPickerSize;
    /** 是否受控打开弹层。 */
    open?: boolean;
    /** 非受控模式下是否默认打开弹层。 */
    defaultOpen?: boolean;
    /** 触发弹层的方式。 */
    trigger?: ColorPickerTrigger;
    /** 弹层相对于触发器的位置。 */
    placement?: ColorPickerPlacement;
    /** 预设颜色分组。 */
    presets?: ReadonlyArray<ColorPickerPreset>;
    /** 触发器 id。 */
    id?: string;
    /** 根元素的 class。 */
    class?: string;
    /** 根元素的 style。 */
    style?: StyleValue;
    /** 默认触发器的额外 class。 */
    triggerClass?: string;
    /** 弹层的额外 class。 */
    contentClass?: string;
}

type __VLS_Slots$r = {
    /** 覆盖默认触发器，默认 slot 与 trigger slot 二选一。 */
    default?: (props: {
        color: string | null;
        cssColor: string;
        open: boolean;
    }) => unknown;
    trigger?: (props: {
        color: string | null;
        cssColor: string;
        open: boolean;
    }) => unknown;
    /** 自定义触发器中的颜色文本。 */
    text?: (props: {
        color: string | null;
        text: string;
    }) => unknown;
};
declare const __VLS_base$r: vue.DefineComponent<ColorPickerProps, {
    focus: () => void | undefined;
    blur: () => void | undefined;
    open(): void;
    close(): void;
}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    clear: () => any;
    change: (value: string | null, cssValue: string | null) => any;
    "update:modelValue": (value: string | null) => any;
    "update:open": (value: boolean) => any;
    changeComplete: (value: string) => any;
    formatChange: (value: ColorPickerFormat) => any;
}, string, vue.PublicProps, Readonly<ColorPickerProps> & Readonly<{
    onClear?: (() => any) | undefined;
    onChange?: ((value: string | null, cssValue: string | null) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string | null) => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
    onChangeComplete?: ((value: string) => any) | undefined;
    onFormatChange?: ((value: ColorPickerFormat) => any) | undefined;
}>, {
    style: string | false | vue.CSSProperties | StyleValue[] | null;
    class: string;
    size: ColorPickerSize;
    disabled: boolean;
    id: string;
    format: ColorPickerFormat;
    modelValue: string | null;
    open: boolean;
    defaultOpen: boolean;
    contentClass: string;
    trigger: ColorPickerTrigger;
    defaultValue: string;
    triggerClass: string;
    allowClear: boolean;
    placement: ColorPickerPlacement;
    defaultFormat: ColorPickerFormat;
    disabledAlpha: boolean;
    disabledFormat: boolean;
    showText: boolean;
    showArrow: boolean;
    showPreview: boolean;
    presets: ReadonlyArray<ColorPickerPreset>;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$v: __VLS_WithSlots$r<typeof __VLS_base$r, __VLS_Slots$r>;
declare const _default$v: typeof __VLS_export$v;

type __VLS_WithSlots$r<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type PickerPlacement = 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end';
type DatePickerMode = 'single' | 'range' | 'multiple';
type DatePickerKind = 'date' | 'week' | 'month' | 'quarter' | 'year';
type PickerScalar = string | number;
type DatePickerModelValue = PickerScalar | [PickerScalar, PickerScalar] | PickerScalar[] | null;
type TimePickerModelValue = string | null;
interface PickerTimeParts {
    hour: number;
    minute: number;
    second: number;
}
interface PickerInvalidInfo {
    input: string;
    reason: 'invalid-format' | 'out-of-range' | 'disabled' | 'incomplete-range';
    boundary?: 'start' | 'end';
}
interface DatePickerDisabledDateInfo {
    mode: DatePickerMode;
    picker: DatePickerKind;
    boundary?: 'start' | 'end';
    from?: Date;
}
type DatePickerDisabledDate = (date: Date, info: DatePickerDisabledDateInfo) => boolean;
type PickerDisabledTime = (time: PickerTimeParts, info: {
    boundary?: 'start' | 'end';
    date?: Date;
}) => boolean;
interface DatePickerShowTimeOptions {
    format?: string;
    hourCycle?: 12 | 24;
    hourStep?: number;
    minuteStep?: number;
    secondStep?: number;
    disabledTime?: PickerDisabledTime;
    showNow?: boolean;
}
interface DatePickerPreset {
    label: string;
    /** 支持在点击时计算动态范围，例如“最近 7 天”。 */
    value: DatePickerModelValue | (() => DatePickerModelValue);
}
interface DatePickerProps {
    modelValue?: DatePickerModelValue;
    mode?: DatePickerMode;
    picker?: DatePickerKind;
    showTime?: boolean | DatePickerShowTimeOptions;
    format?: string;
    valueFormat?: string | 'timestamp';
    minDate?: PickerScalar;
    maxDate?: PickerScalar;
    disabledDate?: DatePickerDisabledDate;
    disabledTime?: PickerDisabledTime;
    maxRangeDays?: number;
    presets?: ReadonlyArray<DatePickerPreset>;
    allowClear?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    size?: UiSize;
    placeholder?: string | [string, string];
    open?: boolean;
    defaultOpen?: boolean;
    placement?: PickerPlacement;
    needConfirm?: boolean;
    maxTagCount?: number;
    id?: string;
    name?: string;
    ariaInvalid?: boolean | 'true' | 'false';
    /** 透传给输入框的 aria-describedby (FormItem 描述/错误用). */
    ariaDescribedby?: string;
    class?: string;
}
interface TimePickerProps {
    modelValue?: TimePickerModelValue;
    format?: string;
    valueFormat?: string;
    hourCycle?: 12 | 24;
    hourStep?: number;
    minuteStep?: number;
    secondStep?: number;
    disabledTime?: PickerDisabledTime;
    hideDisabledOptions?: boolean;
    showNow?: boolean;
    allowClear?: boolean;
    readonly?: boolean;
    disabled?: boolean;
    size?: UiSize;
    placeholder?: string;
    open?: boolean;
    defaultOpen?: boolean;
    placement?: PickerPlacement;
    needConfirm?: boolean;
    id?: string;
    name?: string;
    ariaInvalid?: boolean | 'true' | 'false';
    /** 透传给输入框的 aria-describedby (FormItem 描述/错误用). */
    ariaDescribedby?: string;
    class?: string;
}
interface PickerExpose {
    inputEl: HTMLInputElement | null;
    focus(): void;
    blur(): void;
    open(): void;
    close(): void;
}

declare const __VLS_export$u: vue.DefineComponent<DatePickerProps, PickerExpose, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:modelValue": (value: DatePickerModelValue) => void;
    change: (value: DatePickerModelValue) => void;
    clear: () => void;
    confirm: (value: DatePickerModelValue) => void;
    invalid: (info: PickerInvalidInfo) => void;
    focusin: (value: FocusEvent) => void;
    focusout: (value: FocusEvent) => void;
    "update:open": (value: boolean) => void;
    openChange: (value: boolean) => void;
}, string, vue.PublicProps, Readonly<DatePickerProps> & Readonly<{
    onClear?: (() => any) | undefined;
    onConfirm?: ((value: DatePickerModelValue) => any) | undefined;
    onInvalid?: ((info: PickerInvalidInfo) => any) | undefined;
    onChange?: ((value: DatePickerModelValue) => any) | undefined;
    onFocusin?: ((value: FocusEvent) => any) | undefined;
    onFocusout?: ((value: FocusEvent) => any) | undefined;
    "onUpdate:modelValue"?: ((value: DatePickerModelValue) => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
    onOpenChange?: ((value: boolean) => any) | undefined;
}>, {
    placeholder: string | [string, string];
    name: string;
    class: string;
    size: UiSize;
    disabled: boolean;
    mode: DatePickerMode;
    id: string;
    format: string;
    modelValue: DatePickerModelValue;
    readonly: boolean;
    open: boolean;
    defaultOpen: boolean;
    ariaDescribedby: string;
    maxTagCount: number;
    allowClear: boolean;
    ariaInvalid: boolean | "true" | "false";
    placement: PickerPlacement;
    presets: ReadonlyArray<DatePickerPreset>;
    picker: DatePickerKind;
    showTime: boolean | DatePickerShowTimeOptions;
    valueFormat: string | "timestamp";
    minDate: PickerScalar;
    maxDate: PickerScalar;
    disabledDate: DatePickerDisabledDate;
    disabledTime: PickerDisabledTime;
    maxRangeDays: number;
    needConfirm: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$u: typeof __VLS_export$u;

/** 将日期选择器的模型值转换为每一项的展示文本。 */
declare function formatDatePickerValue(value: DatePickerProps['modelValue'], options?: Pick<DatePickerProps, 'picker' | 'mode' | 'showTime' | 'format' | 'valueFormat'>, locale?: string): string[];
type TimePickerFormatOptions = Pick<TimePickerProps, 'format' | 'valueFormat' | 'hourCycle'>;
/** 将时间选择器的模型值转换为展示文本。 */
declare function formatTimePickerValue(value: TimePickerProps['modelValue'], options?: TimePickerFormatOptions): string;

declare const __VLS_export$t: vue.DefineComponent<TimePickerProps, PickerExpose, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {} & {
    clear: () => any;
    confirm: (value: TimePickerModelValue) => any;
    invalid: (info: PickerInvalidInfo) => any;
    change: (value: TimePickerModelValue) => any;
    "update:modelValue": (value: TimePickerModelValue) => any;
    "update:open": (value: boolean) => any;
    openChange: (value: boolean) => any;
}, string, vue.PublicProps, Readonly<TimePickerProps> & Readonly<{
    onClear?: (() => any) | undefined;
    onConfirm?: ((value: TimePickerModelValue) => any) | undefined;
    onInvalid?: ((info: PickerInvalidInfo) => any) | undefined;
    onChange?: ((value: TimePickerModelValue) => any) | undefined;
    "onUpdate:modelValue"?: ((value: TimePickerModelValue) => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
    onOpenChange?: ((value: boolean) => any) | undefined;
}>, {
    placeholder: string;
    name: string;
    class: string;
    size: UiSize;
    disabled: boolean;
    id: string;
    format: string;
    modelValue: TimePickerModelValue;
    readonly: boolean;
    open: boolean;
    defaultOpen: boolean;
    ariaDescribedby: string;
    allowClear: boolean;
    ariaInvalid: boolean | "true" | "false";
    placement: PickerPlacement;
    valueFormat: string;
    disabledTime: PickerDisabledTime;
    needConfirm: boolean;
    hourCycle: 12 | 24;
    hourStep: number;
    minuteStep: number;
    secondStep: number;
    hideDisabledOptions: boolean;
    showNow: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const _default$t: typeof __VLS_export$t;

/**
 * 合并 class. clsx 处理条件 / 数组形态, tailwind-merge 处理冲突 (例如 px-2 + px-4).
 *
 * 整个 monorepo 内唯一一份 cn, 由 @form-making/ui 提供.
 */
declare function cn(...inputs: ClassValue[]): string;

interface MarqueeSelectionRect {
    left: number;
    top: number;
    width: number;
    height: number;
}
interface MarqueeSelectionTarget<Key = string> {
    key: Key;
    element: HTMLElement;
}
interface MarqueeSelectionResult<Key = string> {
    keys: Key[];
    rect: MarqueeSelectionRect;
}
interface MarqueeSelectionOptions<Key = string> {
    container: Readonly<Ref<HTMLElement | null>>;
    getTargets(): readonly MarqueeSelectionTarget<Key>[];
    canStart?(event: PointerEvent): boolean;
    threshold?: number;
    onStart?(): void;
    onChange?(result: MarqueeSelectionResult<Key>): void;
    onEnd?(result: MarqueeSelectionResult<Key>): void;
    onCancel?(): void;
}
/** 只负责鼠标手势和几何命中，选区语义及框的呈现由调用方决定。 */
declare function useMarqueeSelection<Key = string>(options: MarqueeSelectionOptions<Key>): {
    rect: Readonly<Ref<{
        readonly left: number;
        readonly top: number;
        readonly width: number;
        readonly height: number;
    } | null, {
        readonly left: number;
        readonly top: number;
        readonly width: number;
        readonly height: number;
    } | null>>;
    active: Readonly<Ref<boolean, boolean>>;
    onPointerdown: (event: PointerEvent) => void;
    cancel: () => void | undefined;
};

type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
interface ToastAction {
    label: string;
    onClick: (event: MouseEvent) => void;
}
interface ToastOptions {
    description?: string;
    action?: ToastAction;
    position?: ToastPosition;
    /** 在右侧操作区显示无底色的 X 关闭图标，默认不显示。 */
    closeButton?: boolean;
    /** 是否展示类型图标，默认展示；普通消息没有图标。 */
    showIcon?: boolean;
    /** 自动关闭时长，单位毫秒，默认 4000；0 表示不自动关闭。 */
    duration?: number;
}
interface ToastPromiseOptions<Data = unknown> extends ToastOptions {
    loading: string;
    success: string | ((data: Data) => string);
    error: string | ((error: unknown) => string);
}

declare function promise<Data>(input: Promise<Data> | (() => Promise<Data>), options: ToastPromiseOptions<Data>): number;
declare const toast: ((message: string, options?: ToastOptions) => number) & {
    success: (message: string, options?: ToastOptions) => number;
    info: (message: string, options?: ToastOptions) => number;
    warning: (message: string, options?: ToastOptions) => number;
    error: (message: string, options?: ToastOptions) => number;
    promise: typeof promise;
};

interface CardProps {
    title?: string;
    description?: string;
    /** 使用统一尺寸档位；未指定时跟随 ConfigProvider。 */
    size?: UiSize;
    class?: string;
    headerActionsCollapse?: boolean;
    footerActionsLayout?: 'vertical' | 'horizontal' | 'left' | 'center' | 'right';
    /** 四边统一的内边距，单位为 px。设置后底栏背景延伸到卡片边缘。 */
    padding?: number;
}

type __VLS_Slots$q = {
    default?: () => unknown;
    title?: () => unknown;
    description?: () => unknown;
    extra?: (props: {
        mode: 'inline' | 'measure' | 'menu';
        size: UiSize;
    }) => unknown;
    'extra-trigger'?: (props: {
        size: UiSize;
    }) => unknown;
    footer?: (props: {
        size: UiSize;
    }) => unknown;
};
declare const __VLS_base$q: vue.DefineComponent<CardProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<CardProps> & Readonly<{}>, {
    title: string;
    description: string;
    class: string;
    size: UiSize;
    padding: number;
    headerActionsCollapse: boolean;
    footerActionsLayout: "vertical" | "horizontal" | "left" | "center" | "right";
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$s: __VLS_WithSlots$q<typeof __VLS_base$q, __VLS_Slots$q>;
declare const _default$s: typeof __VLS_export$s;

type __VLS_WithSlots$q<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$k = Pick<CardProps, 'size' | 'class'>;
declare var __VLS_1$7: {};
type __VLS_Slots$p = {} & {
    default?: (props: typeof __VLS_1$7) => any;
};
declare const __VLS_base$p: vue.DefineComponent<__VLS_Props$k, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$k> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$r: __VLS_WithSlots$p<typeof __VLS_base$p, __VLS_Slots$p>;
declare const _default$r: typeof __VLS_export$r;

type __VLS_WithSlots$p<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$j = {
    class?: string;
};
declare var __VLS_1$6: {};
type __VLS_Slots$o = {} & {
    default?: (props: typeof __VLS_1$6) => any;
};
declare const __VLS_base$o: vue.DefineComponent<__VLS_Props$j, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$j> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$q: __VLS_WithSlots$o<typeof __VLS_base$o, __VLS_Slots$o>;
declare const _default$q: typeof __VLS_export$q;

type __VLS_WithSlots$o<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$i = {
    class?: string;
};
declare var __VLS_1$5: {};
type __VLS_Slots$n = {} & {
    default?: (props: typeof __VLS_1$5) => any;
};
declare const __VLS_base$n: vue.DefineComponent<__VLS_Props$i, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$i> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$p: __VLS_WithSlots$n<typeof __VLS_base$n, __VLS_Slots$n>;
declare const _default$p: typeof __VLS_export$p;

type __VLS_WithSlots$n<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$h = {
    class?: string;
};
declare var __VLS_1$4: {};
type __VLS_Slots$m = {} & {
    default?: (props: typeof __VLS_1$4) => any;
};
declare const __VLS_base$m: vue.DefineComponent<__VLS_Props$h, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$h> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$o: __VLS_WithSlots$m<typeof __VLS_base$m, __VLS_Slots$m>;
declare const _default$o: typeof __VLS_export$o;

type __VLS_WithSlots$m<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$g = {
    class?: string;
};
declare var __VLS_1$3: {};
type __VLS_Slots$l = {} & {
    default?: (props: typeof __VLS_1$3) => any;
};
declare const __VLS_base$l: vue.DefineComponent<__VLS_Props$g, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$g> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$n: __VLS_WithSlots$l<typeof __VLS_base$l, __VLS_Slots$l>;
declare const _default$n: typeof __VLS_export$n;

type __VLS_WithSlots$l<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$f = {
    class?: string;
};
declare var __VLS_1$2: {};
type __VLS_Slots$k = {} & {
    default?: (props: typeof __VLS_1$2) => any;
};
declare const __VLS_base$k: vue.DefineComponent<__VLS_Props$f, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$f> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$m: __VLS_WithSlots$k<typeof __VLS_base$k, __VLS_Slots$k>;
declare const _default$m: typeof __VLS_export$m;

type __VLS_WithSlots$k<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$e = {
    class?: string;
    layout?: CardProps['footerActionsLayout'];
    padding?: number;
};
declare var __VLS_1$1: {};
declare var __VLS_3: {};
type __VLS_Slots$j = {} & {
    default?: (props: typeof __VLS_1$1) => any;
} & {
    default?: (props: typeof __VLS_3) => any;
};
declare const __VLS_base$j: vue.DefineComponent<__VLS_Props$e, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$e> & Readonly<{}>, {
    class: string;
    padding: number;
    layout: "horizontal" | "vertical" | "center" | "left" | "right";
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$l: __VLS_WithSlots$j<typeof __VLS_base$j, __VLS_Slots$j>;
declare const _default$l: typeof __VLS_export$l;

type __VLS_WithSlots$j<T, S> = T & {
    new (): {
        $slots: S;
    };
};

interface ContextMenuOption {
    key: string;
    label?: string;
    disabled?: boolean;
    type?: 'item' | 'separator' | 'label';
    shortcut?: string;
    variant?: 'default' | 'destructive';
    children?: ContextMenuOption[];
}
interface ContextMenuProps {
    items?: ContextMenuOption[];
    disabled?: boolean;
    modal?: boolean;
}

declare var __VLS_16$3: {};
declare var __VLS_24: {};
declare var __VLS_35: {
    item: ContextMenuOption;
};
type __VLS_Slots$i = {} & {
    default?: (props: typeof __VLS_16$3) => any;
} & {
    content?: (props: typeof __VLS_24) => any;
} & {
    item?: (props: typeof __VLS_35) => any;
};
declare const __VLS_base$i: vue.DefineComponent<ContextMenuProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    select: (item: ContextMenuOption, event: Event) => any;
    "update:open": (open: boolean) => any;
}, string, vue.PublicProps, Readonly<ContextMenuProps> & Readonly<{
    onSelect?: ((item: ContextMenuOption, event: Event) => any) | undefined;
    "onUpdate:open"?: ((open: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$k: __VLS_WithSlots$i<typeof __VLS_base$i, __VLS_Slots$i>;
declare const _default$k: typeof __VLS_export$k;

type __VLS_WithSlots$i<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$d = ContextMenuContentProps & {
    class?: string;
};
declare var __VLS_16$2: {};
type __VLS_Slots$h = {} & {
    default?: (props: typeof __VLS_16$2) => any;
};
declare const __VLS_base$h: vue.DefineComponent<__VLS_Props$d, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: reka_ui.PointerDownOutsideEvent) => any;
    focusOutside: (event: reka_ui.FocusOutsideEvent) => any;
    interactOutside: (event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any;
    closeAutoFocus: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$d> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: reka_ui.PointerDownOutsideEvent) => any) | undefined;
    onFocusOutside?: ((event: reka_ui.FocusOutsideEvent) => any) | undefined;
    onInteractOutside?: ((event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$j: __VLS_WithSlots$h<typeof __VLS_base$h, __VLS_Slots$h>;
declare const _default$j: typeof __VLS_export$j;

type __VLS_WithSlots$h<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$c = ContextMenuSubContentProps & {
    class?: string;
};
declare var __VLS_11: {};
type __VLS_Slots$g = {} & {
    default?: (props: typeof __VLS_11) => any;
};
declare const __VLS_base$g: vue.DefineComponent<__VLS_Props$c, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    escapeKeyDown: (event: KeyboardEvent) => any;
    pointerDownOutside: (event: reka_ui.PointerDownOutsideEvent) => any;
    focusOutside: (event: reka_ui.FocusOutsideEvent) => any;
    interactOutside: (event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any;
    openAutoFocus: (event: Event) => any;
    closeAutoFocus: (event: Event) => any;
    entryFocus: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$c> & Readonly<{
    onEscapeKeyDown?: ((event: KeyboardEvent) => any) | undefined;
    onPointerDownOutside?: ((event: reka_ui.PointerDownOutsideEvent) => any) | undefined;
    onFocusOutside?: ((event: reka_ui.FocusOutsideEvent) => any) | undefined;
    onInteractOutside?: ((event: reka_ui.PointerDownOutsideEvent | reka_ui.FocusOutsideEvent) => any) | undefined;
    onOpenAutoFocus?: ((event: Event) => any) | undefined;
    onCloseAutoFocus?: ((event: Event) => any) | undefined;
    onEntryFocus?: ((event: Event) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$i: __VLS_WithSlots$g<typeof __VLS_base$g, __VLS_Slots$g>;
declare const _default$i: typeof __VLS_export$i;

type __VLS_WithSlots$g<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$b = ContextMenuItemProps & {
    class?: string;
    inset?: boolean;
    variant?: 'default' | 'destructive';
};
declare var __VLS_8$5: {};
type __VLS_Slots$f = {} & {
    default?: (props: typeof __VLS_8$5) => any;
};
declare const __VLS_base$f: vue.DefineComponent<__VLS_Props$b, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    select: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$b> & Readonly<{
    onSelect?: ((event: Event) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$h: __VLS_WithSlots$f<typeof __VLS_base$f, __VLS_Slots$f>;
declare const _default$h: typeof __VLS_export$h;

type __VLS_WithSlots$f<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$a = ContextMenuCheckboxItemProps & {
    class?: string;
};
declare var __VLS_19$1: {};
type __VLS_Slots$e = {} & {
    default?: (props: typeof __VLS_19$1) => any;
};
declare const __VLS_base$e: vue.DefineComponent<__VLS_Props$a, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    select: (event: Event) => any;
    "update:modelValue": (payload: boolean) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$a> & Readonly<{
    onSelect?: ((event: Event) => any) | undefined;
    "onUpdate:modelValue"?: ((payload: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$g: __VLS_WithSlots$e<typeof __VLS_base$e, __VLS_Slots$e>;
declare const _default$g: typeof __VLS_export$g;

type __VLS_WithSlots$e<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$9 = ContextMenuRadioItemProps & {
    class?: string;
};
declare var __VLS_19: {};
type __VLS_Slots$d = {} & {
    default?: (props: typeof __VLS_19) => any;
};
declare const __VLS_base$d: vue.DefineComponent<__VLS_Props$9, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    select: (event: Event) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$9> & Readonly<{
    onSelect?: ((event: Event) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$f: __VLS_WithSlots$d<typeof __VLS_base$d, __VLS_Slots$d>;
declare const _default$f: typeof __VLS_export$f;

type __VLS_WithSlots$d<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$8 = ContextMenuSubTriggerProps & {
    class?: string;
    inset?: boolean;
    variant?: 'default' | 'destructive';
};
declare var __VLS_8$4: {};
type __VLS_Slots$c = {} & {
    default?: (props: typeof __VLS_8$4) => any;
};
declare const __VLS_base$c: vue.DefineComponent<__VLS_Props$8, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$8> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$e: __VLS_WithSlots$c<typeof __VLS_base$c, __VLS_Slots$c>;
declare const _default$e: typeof __VLS_export$e;

type __VLS_WithSlots$c<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$7 = ContextMenuLabelProps & {
    class?: string;
    inset?: boolean;
    variant?: 'default' | 'destructive';
};
declare var __VLS_8$3: {};
type __VLS_Slots$b = {} & {
    default?: (props: typeof __VLS_8$3) => any;
};
declare const __VLS_base$b: vue.DefineComponent<__VLS_Props$7, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$7> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$d: __VLS_WithSlots$b<typeof __VLS_base$b, __VLS_Slots$b>;
declare const _default$d: typeof __VLS_export$d;

type __VLS_WithSlots$b<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$6 = ContextMenuSeparatorProps & {
    class?: string;
};
declare var __VLS_8$2: {};
type __VLS_Slots$a = {} & {
    default?: (props: typeof __VLS_8$2) => any;
};
declare const __VLS_base$a: vue.DefineComponent<__VLS_Props$6, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$6> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$c: __VLS_WithSlots$a<typeof __VLS_base$a, __VLS_Slots$a>;
declare const _default$c: typeof __VLS_export$c;

type __VLS_WithSlots$a<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$5 = {
    class?: string;
};
declare var __VLS_1: {};
type __VLS_Slots$9 = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_base$9: vue.DefineComponent<__VLS_Props$5, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$5> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$b: __VLS_WithSlots$9<typeof __VLS_base$9, __VLS_Slots$9>;
declare const _default$b: typeof __VLS_export$b;

type __VLS_WithSlots$9<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type VirtualKey = string | number;
interface VirtualTarget {
    has(key: VirtualKey): boolean;
    reveal(key: VirtualKey): Promise<boolean>;
}
interface VirtualViewport {
    readonly enabled: Readonly<Ref<boolean>>;
    readonly retainedKeys: Readonly<Ref<ReadonlySet<VirtualKey>>>;
    retain(key: VirtualKey): () => void;
    register(target: VirtualTarget): () => void;
    reveal(key: VirtualKey): Promise<boolean>;
}
/** 创建共享可见性上下文；未传配置时消费最近的上下文。 */
declare function useVirtualViewport(options?: {
    enabled?: () => boolean;
}): VirtualViewport;

declare const __VLS_export$a: <T>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: vue.PublicProps & __VLS_PrettifyLocal<{
        items: readonly T[];
        itemKey: (item: T, index: number) => VirtualKey;
        enabled?: boolean;
        estimateSize?: number | ((item: T, index: number) => number);
        estimateFromMeasurements?: boolean;
        overscan?: number;
        keepMounted?: (item: T, index: number) => boolean;
        gap?: number;
        measurementVersion?: unknown;
        measurementKey?: (item: T, index: number) => unknown;
        as?: string;
        viewport?: HTMLElement | Window | null;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: vue.ShallowUnwrapRef<{
        scrollToKey: (key: VirtualKey) => Promise<boolean>;
        retain: (key: VirtualKey) => () => void;
        invalidateMeasurements: (targets?: readonly VirtualKey[]) => void;
    }>) => void;
    attrs: any;
    slots: {
        default(props: {
            item: T;
            index: number;
            size: number;
        }): unknown;
        spacer?(props: {
            size: number;
        }): unknown;
        empty?(): unknown;
    };
    emit: {};
}>) => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}> & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default$a: typeof __VLS_export$a;

type __VLS_PrettifyLocal<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};

type __VLS_Props$4 = {
    itemKey: VirtualKey;
    enabled?: boolean;
    estimateSize?: number;
    keepMounted?: boolean;
    deferMount?: boolean;
};
type __VLS_Slots$8 = {
    default(props: {
        mounted: boolean;
        style: Record<string, string>;
    }): unknown;
};
declare function retain(): () => void;
declare const __VLS_base$8: vue.DefineComponent<__VLS_Props$4, {
    retain: typeof retain;
}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$4> & Readonly<{}>, {
    enabled: boolean;
    estimateSize: number;
    keepMounted: boolean;
    deferMount: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$9: __VLS_WithSlots$8<typeof __VLS_base$8, __VLS_Slots$8>;
declare const _default$9: typeof __VLS_export$9;

type __VLS_WithSlots$8<T, S> = T & {
    new (): {
        $slots: S;
    };
};

interface VirtualListOptions<T> {
    items: () => readonly T[];
    itemKey: (item: T, index: number) => VirtualKey;
    enabled?: () => boolean;
    estimateSize?: number | ((item: T, index: number) => number);
    /** 在列表起点用完整条目的测量中位数估算未测条目。 */
    estimateFromMeasurements?: boolean;
    overscan?: number;
    viewport?: () => HTMLElement | Window | null;
    keepMounted?: (item: T, index: number) => boolean;
    gap?: number;
    measurementVersion?: () => unknown;
    measurementKey?: (item: T, index: number) => unknown;
}
type VirtualListEntry<T> = {
    kind: 'item';
    key: VirtualKey;
    item: T;
    index: number;
    size: number;
    start: number;
} | {
    kind: 'space';
    key: string;
    size: number;
    first: number;
    last: number;
};
declare function useVirtualList<T>(options: VirtualListOptions<T>, root: Ref<HTMLElement | null>): {
    entries: vue.ComputedRef<VirtualListEntry<T>[]>;
    enabled: vue.ComputedRef<boolean>;
    measure: (key: VirtualKey, element: unknown) => void;
    bindNavigation: (key: VirtualKey, value: unknown, group?: string) => void;
    measureSpacer: (entry: Extract<VirtualListEntry<T>, {
        kind: "space";
    }>, value: unknown, group?: string) => void;
    retain: (key: VirtualKey) => () => void;
    scrollToKey: (key: VirtualKey) => Promise<boolean>;
    invalidateMeasurements: (targets?: readonly VirtualKey[]) => void;
    focusAdjacent: (key: VirtualKey, direction: number, group?: string) => boolean;
    totalSize: vue.ComputedRef<number>;
};

type SheetSide = 'left' | 'right' | 'top' | 'bottom';
interface SheetProps {
    open?: boolean;
    defaultOpen?: boolean;
    side?: SheetSide;
    title?: string;
    description?: string;
    showClose?: boolean;
    closeOnEscape?: boolean;
    closeOnClickOutside?: boolean;
    width?: string;
    height?: string;
}

declare var __VLS_16$1: {};
declare var __VLS_30: {};
declare var __VLS_38: {};
declare var __VLS_46: {};
type __VLS_Slots$7 = {} & {
    trigger?: (props: typeof __VLS_16$1) => any;
} & {
    header?: (props: typeof __VLS_30) => any;
} & {
    default?: (props: typeof __VLS_38) => any;
} & {
    footer?: (props: typeof __VLS_46) => any;
};
declare const __VLS_base$7: vue.DefineComponent<SheetProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
}, string, vue.PublicProps, Readonly<SheetProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {
    open: boolean;
    defaultOpen: boolean;
    closeOnEscape: boolean;
    showClose: boolean;
    closeOnClickOutside: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$8: __VLS_WithSlots$7<typeof __VLS_base$7, __VLS_Slots$7>;
declare const _default$8: typeof __VLS_export$8;

type __VLS_WithSlots$7<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$3 = {
    side?: SheetSide;
    title?: string;
    description?: string;
    showClose?: boolean;
    closeOnEscape?: boolean;
    closeOnClickOutside?: boolean;
    width?: string;
    height?: string;
    class?: string;
};
declare var __VLS_23: {};
type __VLS_Slots$6 = {} & {
    default?: (props: typeof __VLS_23) => any;
};
declare const __VLS_base$6: vue.DefineComponent<__VLS_Props$3, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$3> & Readonly<{}>, {
    title: string;
    description: string;
    class: string;
    height: string;
    width: string;
    side: SheetSide;
    closeOnEscape: boolean;
    showClose: boolean;
    closeOnClickOutside: boolean;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$7: __VLS_WithSlots$6<typeof __VLS_base$6, __VLS_Slots$6>;
declare const _default$7: typeof __VLS_export$7;

type __VLS_WithSlots$6<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const SheetHeader: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SheetFooter: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;

interface SidebarItemOption {
    key: string;
    label: string;
    href?: string;
    icon?: Component;
    disabled?: boolean;
    badge?: string | number;
    children?: readonly SidebarItemOption[];
}
interface SidebarGroupOption {
    key: string;
    label?: string;
    collapsible?: boolean;
    items: readonly SidebarItemOption[];
}
interface SidebarProps {
    items: readonly SidebarGroupOption[];
    activeKey?: string;
    expandedKeys?: string[];
    side?: 'left' | 'right';
    variant?: 'sidebar' | 'floating' | 'inset';
    collapsible?: 'offcanvas' | 'icon' | 'none';
    dir?: 'ltr' | 'rtl';
}

declare var __VLS_14: {};
declare var __VLS_65: {
    group: SidebarGroupOption;
};
declare var __VLS_77: {
    item: SidebarItemOption;
    active: boolean;
};
declare var __VLS_85: {};
type __VLS_Slots$5 = {} & {
    header?: (props: typeof __VLS_14) => any;
} & {
    group?: (props: typeof __VLS_65) => any;
} & {
    item?: (props: typeof __VLS_77) => any;
} & {
    footer?: (props: typeof __VLS_85) => any;
};
declare const __VLS_base$5: vue.DefineComponent<SidebarProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    select: (item: SidebarItemOption) => any;
    "update:expandedKeys": (value: string[]) => any;
    "update:activeKey": (value: string) => any;
}, string, vue.PublicProps, Readonly<SidebarProps> & Readonly<{
    onSelect?: ((item: SidebarItemOption) => any) | undefined;
    "onUpdate:expandedKeys"?: ((value: string[]) => any) | undefined;
    "onUpdate:activeKey"?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$6: __VLS_WithSlots$5<typeof __VLS_base$5, __VLS_Slots$5>;
declare const _default$6: typeof __VLS_export$6;

type __VLS_WithSlots$5<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$2 = {
    side?: 'left' | 'right';
    variant?: 'sidebar' | 'floating' | 'inset';
    collapsible?: 'offcanvas' | 'icon' | 'none';
    dir?: 'ltr' | 'rtl';
};
declare var __VLS_18: {};
declare var __VLS_20: {};
type __VLS_Slots$4 = {} & {
    default?: (props: typeof __VLS_18) => any;
} & {
    default?: (props: typeof __VLS_20) => any;
};
declare const __VLS_base$4: vue.DefineComponent<__VLS_Props$2, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<__VLS_Props$2> & Readonly<{}>, {
    variant: "sidebar" | "floating" | "inset";
    dir: "ltr" | "rtl";
    side: "left" | "right";
    collapsible: "offcanvas" | "icon" | "none";
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$5: __VLS_WithSlots$4<typeof __VLS_base$4, __VLS_Slots$4>;
declare const _default$5: typeof __VLS_export$5;

type __VLS_WithSlots$4<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props$1 = {
    open?: boolean;
    defaultOpen?: boolean;
    openMobile?: boolean;
    defaultOpenMobile?: boolean;
    mobileBreakpoint?: number;
    keyboardShortcut?: string | false;
    width?: string;
    mobileWidth?: string;
    iconWidth?: string;
};
declare var __VLS_8$1: {};
type __VLS_Slots$3 = {} & {
    default?: (props: typeof __VLS_8$1) => any;
};
declare const __VLS_base$3: vue.DefineComponent<__VLS_Props$1, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
    "update:openMobile": (value: boolean) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props$1> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
    "onUpdate:openMobile"?: ((value: boolean) => any) | undefined;
}>, {
    width: string;
    open: boolean;
    defaultOpen: boolean;
    openMobile: boolean;
    defaultOpenMobile: boolean;
    mobileBreakpoint: number;
    keyboardShortcut: string | false;
    mobileWidth: string;
    iconWidth: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$4: __VLS_WithSlots$3<typeof __VLS_base$3, __VLS_Slots$3>;
declare const _default$4: typeof __VLS_export$4;

type __VLS_WithSlots$3<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_8: {};
type __VLS_Slots$2 = {} & {
    default?: (props: typeof __VLS_8) => any;
};
declare const __VLS_base$2: vue.DefineComponent<{}, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const __VLS_export$3: __VLS_WithSlots$2<typeof __VLS_base$2, __VLS_Slots$2>;
declare const _default$3: typeof __VLS_export$3;

type __VLS_WithSlots$2<T, S> = T & {
    new (): {
        $slots: S;
    };
};

type __VLS_Props = {
    as?: string;
    asChild?: boolean;
    isActive?: boolean;
    disabled?: boolean;
    tooltip?: string;
    class?: string;
};
declare var __VLS_16: {};
type __VLS_Slots$1 = {} & {
    default?: (props: typeof __VLS_16) => any;
};
declare const __VLS_base$1: vue.DefineComponent<__VLS_Props, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
    click: (event: MouseEvent) => any;
}, string, vue.PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
}>, {
    class: string;
    as: string;
    tooltip: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export$2: __VLS_WithSlots$1<typeof __VLS_base$1, __VLS_Slots$1>;
declare const _default$2: typeof __VLS_export$2;

type __VLS_WithSlots$1<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare var __VLS_10: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_10) => any;
};
declare const __VLS_base: vue.DefineComponent<{}, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const __VLS_export$1: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default$1: typeof __VLS_export$1;

type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

declare const __VLS_export: vue.DefineComponent<{}, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const _default: typeof __VLS_export;

declare const SidebarHeader: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarFooter: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarGroup: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarGroupLabel: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarGroupContent: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarGroupAction: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarMenu: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarMenuItem: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarMenuSub: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarMenuSubItem: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarMenuAction: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarMenuBadge: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarSeparator: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarMenuSkeleton: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;
declare const SidebarInset: vue.DefineComponent<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>, () => vue.VNode<vue.RendererNode, vue.RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {}, string, vue.PublicProps, Readonly<vue.ExtractPropTypes<{
    as: {
        type: StringConstructor;
        default: string;
    };
    asChild: BooleanConstructor;
    class: {
        type: StringConstructor;
        default: undefined;
    };
}>> & Readonly<{}>, {
    asChild: boolean;
    class: string;
    as: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, true, {}, any>;

interface SidebarContext {
    mobileWidth: ComputedRef<string>;
    open: ComputedRef<boolean>;
    openMobile: ComputedRef<boolean>;
    isMobile: ComputedRef<boolean>;
    state: ComputedRef<'expanded' | 'collapsed'>;
    setOpen: (value: boolean) => void;
    setOpenMobile: (value: boolean) => void;
    toggleSidebar: () => void;
}
declare function useSidebar(): SidebarContext;

export { _default$1H as Accordion, _default$1C as AccordionContent, _default$1E as AccordionHeader, _default$1F as AccordionItem, _default$1G as AccordionRoot, _default$1D as AccordionTrigger, _default$2j as Alert, _default$2g as AlertAction, _default$2h as AlertDescription, AlertDialog, _default$22 as AlertDialogAction, _default$21 as AlertDialogCancel, _default$28 as AlertDialogContent, _default$24 as AlertDialogDescription, _default$23 as AlertDialogFooter, _default$27 as AlertDialogHeader, _default$26 as AlertDialogMedia, _default$29 as AlertDialogOverlay, _default$2a as AlertDialogPortal, _default$2c as AlertDialogRoot, _default$25 as AlertDialogTitle, _default$2b as AlertDialogTrigger, _default$2i as AlertTitle, _default$2o as AutoComplete, _default$2y as Badge, _default$2x as BadgeRoot, _default$2w as Button, _default$2v as ButtonGroup, _default$2u as ButtonGroupSeparator, _default$2t as ButtonGroupText, CONTROL_TEXT_SIZE_CLASS, _default$s as Card, _default$n as CardAction, _default$m as CardContent, _default$o as CardDescription, _default$l as CardFooter, _default$q as CardHeader, _default$r as CardRoot, _default$p as CardTitle, _default$x as Cascader, _default$w as CascaderPanel, _default$1m as Checkbox, _default$15 as CheckboxGroup, _default$1B as Collapsible, _default$1z as CollapsibleContent, _default$1A as CollapsibleTrigger, _default$v as ColorPicker, _default$k as ContextMenu, _default$g as ContextMenuCheckboxItem, _default$j as ContextMenuContent, _default$h as ContextMenuItem, _default$d as ContextMenuLabel, _default$f as ContextMenuRadioItem, _default$c as ContextMenuSeparator, _default$b as ContextMenuShortcut, _default$i as ContextMenuSubContent, _default$e as ContextMenuSubTrigger, _default$u as DatePicker, _default$14 as Dialog, _default$$ as DialogClose, _default$11 as DialogContent, _default$X as DialogDescription, _default$Z as DialogFooter, _default$_ as DialogHeader, _default$10 as DialogOverlay, _default$13 as DialogRoot, _default$Y as DialogTitle, _default$12 as DialogTrigger, _default$W as DropdownMenu, _default$U as DropdownMenuContent, _default$S as DropdownMenuGroup, _default$T as DropdownMenuItem, _default$Q as DropdownMenuLabel, _default$R as DropdownMenuSeparator, _default$P as DropdownMenuShortcut, _default$V as DropdownMenuTrigger, FORM_CONTEXT_KEY, _default$2l as Form, _default$2k as FormItem, _default$2r as Image, _default$2q as ImagePreviewGroup, _default$2s as Input, _default$20 as InputGroup, _default$1$ as InputGroupAddon, _default$1_ as InputGroupButton, _default$1Y as InputGroupInput, _default$1Z as InputGroupText, _default$1X as InputGroupTextarea, _default$2m as Label, _default$F as LocaleMessagesProvider, METHOD_CALLBACK_KEY, _default$1h as NavigationMenu, _default$1c as NavigationMenuContent, _default$19 as NavigationMenuIndicator, _default$1e as NavigationMenuItem, _default$1b as NavigationMenuLink, _default$1f as NavigationMenuList, _default$1g as NavigationMenuRoot, _default$1d as NavigationMenuTrigger, _default$1a as NavigationMenuViewport, _default$2n as NumberInput, _default$1y as Pagination, _default$1w as PaginationContent, _default$1r as PaginationEllipsis, _default$1s as PaginationItem, _default$1u as PaginationNext, _default$1p as PaginationPageSize, _default$1t as PaginationPages, _default$1v as PaginationPrevious, _default$1o as PaginationQuickJumper, _default$1x as PaginationRoot, _default$1q as PaginationTotal, _default$O as Popover, _default$M as PopoverContent, _default$L as PopoverPortal, _default$O as PopoverRoot, _default$N as PopoverTrigger, _default$18 as RadioGroup, _default$16 as RadioGroupItem, _default$17 as RadioGroupRoot, _default$1k as Rate, _default$D as Resizable, _default$A as ResizableHandle, _default$B as ResizablePanel, _default$C as ResizablePanelGroup, _default$E as ScrollArea, _default_1 as Segmented, _default$1i as SegmentedItem, _default$1j as SegmentedRoot, _default$1W as Select, _default$1S as SelectContent, _default$1Q as SelectGroup, _default$1R as SelectItem, _default$1P as SelectLabel, _default$1V as SelectRoot, _default$1N as SelectScrollDownButton, _default$1O as SelectScrollUpButton, _default$1U as SelectTrigger, _default$1T as SelectValue, _default$2f as Separator, _default$2e as SeparatorRoot, _default$8 as Sheet, _default$$ as SheetClose, _default$7 as SheetContent, _default$X as SheetDescription, SheetFooter, SheetHeader, _default$13 as SheetRoot, _default$Y as SheetTitle, _default$12 as SheetTrigger, _default$6 as Sidebar, _default$3 as SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, _default$2 as SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, _default$2 as SidebarMenuSubButton, SidebarMenuSubItem, _default$4 as SidebarProvider, _default as SidebarRail, _default$5 as SidebarRoot, SidebarSeparator, _default$1 as SidebarTrigger, _default$1l as Slider, _default$1n as Switch, _default$1L as Tabs, _default$1I as TabsContent, _default$1M as TabsList, _default$1K as TabsRoot, _default$1J as TabsTrigger, _default$t as TimePicker, _default$K as Tooltip, _default$J as TooltipContent, _default$I as TooltipProvider, _default$H as TooltipText, _default$G as TooltipTrigger, _default$z as Tree, _default$y as TreeSelect, UPLOAD_LIST_IGNORE, UiSize, _default$2p as Upload, _default$a as VirtualList, _default$9 as VirtualRegion, cn, formatDatePickerValue, formatTimePickerValue, navigationMenuTriggerStyle, toast, useAlertDialog, useLocaleMessages, useMarqueeSelection, useMethodCallback, useSidebar, useVirtualList, useVirtualViewport, vTooltip };
export type { AccordionItemOption, AccordionProps, AccordionRootProps, AccordionValue, AlertDialogActionContext, AlertDialogExpose, AlertDialogHandle, AlertDialogLayoutSize, AlertDialogOptions, AlertDialogProps, AlertDialogResult, AlertDialogService, AlertProps, AlertType, AlertVariant, AutoCompleteExpose, AutoCompleteFilterOption, AutoCompleteOption, AutoCompleteOptionGroup, AutoCompleteOptionsProp, AutoCompleteProps, AutosizeOptions, AutosizeProp, BadgeProps, BadgeVariant, ButtonGroupOrientation, ButtonGroupProps, ButtonGroupSeparatorProps, ButtonGroupTextProps, ButtonShape, ButtonSize, ButtonVariant, CardProps, CascaderBaseProps, CascaderCheckedStrategy, CascaderEntry, CascaderExpandTrigger, CascaderExpose, CascaderModelValue, CascaderOption, CascaderPanelExpose, CascaderPanelProps, CascaderProps, CascaderValue, CheckboxGroupOption, CheckboxGroupOrientation, CheckboxGroupProps, CheckboxGroupValue, CheckboxSize, ColorPickerFormat, ColorPickerPlacement, ColorPickerPreset, ColorPickerProps, ColorPickerSize, ColorPickerTrigger, ContextMenuOption, ContextMenuProps, DatePickerDisabledDate, DatePickerDisabledDateInfo, PickerExpose as DatePickerExpose, DatePickerKind, DatePickerMode, DatePickerModelValue, DatePickerPreset, DatePickerProps, DatePickerShowTimeOptions, DialogActionContext, DialogExpose, DialogFooterLayout, DialogProps, DialogWidth, DropdownItemVariant, FormContentAlign, FormContentJustify, FormContext, FormLabelAlign, FormLabelWidth, FormSize, ImagePlaceholder, ImagePreviewGroupExpose, ImagePreviewGroupProps, ImagePreviewItem, ImagePreviewOptions, ImageProps, ImageTransform, ImageTransformAction, InputGroupAddonAlign, InputGroupButtonProps, InputGroupButtonSize, InputProps, InputSize, InputType, LocaleMessageDictionary, LocaleMessageParams, MarqueeSelectionOptions, MarqueeSelectionRect, MarqueeSelectionResult, MarqueeSelectionTarget, NavigationMenuLinkOption, NavigationMenuOption, NavigationMenuProps, NavigationMenuRootProps, NumberInputProps, PaginationProps, PickerDisabledTime, PickerInvalidInfo, PickerPlacement, PickerScalar, PickerTimeParts, RadioGroupOption, RadioGroupOrientation, RadioGroupProps, RadioGroupSize, RadioGroupValue, RadioGroupVariant, RateProps, RateSize, ResizablePanelOption, ResizableProps, SegmentedOption, SegmentedOrientation, SegmentedProps, SegmentedRootProps, SegmentedShape, SegmentedSize, SegmentedValue, SelectMode, SelectModelValue, SelectOption, SelectOptionGroup, SelectOptionsProp, SelectProps, SheetProps, SheetSide, SidebarGroupOption, SidebarItemOption, SidebarProps, SliderOrientation, SliderProps, SliderSize, SliderValue, SwitchSize, TabsItem, TabsListVariant, TabsProps, PickerExpose as TimePickerExpose, TimePickerModelValue, TimePickerProps, ToastAction, ToastOptions, ToastPosition, ToastPromiseOptions, TooltipAlign, TooltipDirectiveOptions, TooltipDirectiveValue, TooltipSide, TooltipTextProps, TreeExpose, TreeItemSlotProps, TreeKey, TreeNode, TreeProps, TreeSelectCheckedStrategy, TreeSelectEntry, TreeSelectExpose, TreeSelectModelValue, TreeSelectNodeSlotProps, TreeSelectProps, TreeSelectionMode, TreeVirtualOptions, UploadAction, UploadBeforeResult, UploadData, UploadDataFields, UploadExpose, UploadFile, UploadListActionOption, UploadListOptions, UploadListType, UploadProps, UploadRequest, UploadRequestOptions, UploadStatus, VirtualKey, VirtualListEntry, VirtualListOptions, VirtualViewport };
