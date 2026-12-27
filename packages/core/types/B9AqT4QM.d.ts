import { b as FieldNode, h as FieldNodeTemplate, V as ValidatorRule } from './1eLsH6l8.js';
import { Properties } from 'csstype';
import { J as JsonValue } from './BfCWZK7u.js';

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

/**
 * 可选的 CSS 属性提示类型。
 *
 * Schema 仍使用开放 Record，避免限制自定义 CSS；这个类型只为字段定义和业务侧配置
 * 提供常见 CSS 属性补全，并允许 CSS 自定义属性。
 */
type CssProperties = Properties<string | number> & {
    [name: `--${string}`]: string | number | undefined;
};
/** 样式属性应用位置。 */
type StyleTarget = 'form' | 'field' | 'container';
/**
 * 设计器内置样式编辑器标识。
 *
 * `custom` 可配合 setter 提供业务侧专用编辑器；core 只保存声明，不依赖 Vue 运行时。
 */
type StylePropertyEditor = 'length' | 'box' | 'color' | 'border' | 'radius' | 'opacity' | 'shadow' | 'custom';
/** 样式检查器中的属性分组。 */
interface StyleGroupDefinition {
    key: string;
    title?: string;
    order?: number;
    visible?: boolean;
}
/**
 * 单个样式能力的目录声明。
 *
 * key 由 `StyleSystemConfig.properties` 的对象键提供。复合编辑器（如 border）可通过
 * `properties` 声明一次编辑所管理的多个扁平 CSS 属性。
 */
interface StylePropertyDefinition {
    label?: string;
    description?: string;
    group?: string;
    targets?: StyleTarget[];
    editor?: StylePropertyEditor;
    /** 复合编辑器管理的 CSS 属性；省略时仅管理当前目录 key。 */
    properties?: string[];
    order?: number;
    visible?: boolean;
    /** true 为固定行；false/省略时从“添加属性”菜单按需加入。 */
    defaultVisible?: boolean;
    setter?: SetterComponent;
    setterProps?: Record<string, unknown>;
}
/**
 * 样式系统目录覆盖。
 *
 * 合并由设计器执行：内置目录 → DesignerConfig.styleSystem → 字段级
 * stylesConfig/containerStylesConfig。对象项逐属性合并，`visible:false` 可禁用分组或属性。
 */
interface StyleSystemConfig {
    groups?: Record<string, StyleGroupDefinition>;
    properties?: Record<string, StylePropertyDefinition>;
}

/** 容器宿主由设计器或填写端提供；标识本身不依赖 Vue。 */
declare const FIELD_CONTAINER_CONTEXT_KEY: unique symbol;
interface FieldContainerRecord {
    key: string;
    value: Record<string, unknown>;
}
interface FieldContainerSlotProps {
    recordKey?: string;
    fieldId?: string;
    /** 父宿主已承接节点样式与选择高亮；仅用于无 FormItem 的直接子节点。 */
    hosted?: boolean;
    /** 省略字段的重复标签；布局与排序方向由宿主组件决定。 */
    cell?: boolean;
    /** 仅用于画布：包裹每个子字段的展示组件，接收 node 属性及承载字段内容的默认插槽。 */
    itemComponent?: unknown;
}
/** 容器结构的原子更新，不允许改变节点身份。 */
interface FieldContainerPatch {
    props?: Record<string, unknown>;
    children?: FieldNode[];
}
/** 仅由设计器提供；字段包不需要依赖设计器实现。 */
interface FieldContainerDesignContext {
    readonly selectedNodeId: string | null;
    /** 选择节点，可请求在操作栏挂载后聚焦其按钮。 */
    select(id: string | null, options?: {
        focusToolbar?: boolean;
    }): void;
    apply(patch: FieldContainerPatch): void;
    beginEdit(): void;
    preview(patch: FieldContainerPatch): void;
    commit(): void;
    cancel(): void;
    /** 删除当前容器，仍经过宿主的字段能力检查。 */
    remove(): void;
    /** 为当前容器的操作栏注册一个按钮。读取函数返回 undefined 时隐藏按钮。 */
    registerToolbarAction?(resolve: () => {
        label: string;
        icon: unknown;
        run: (options: {
            keyboard: boolean;
        }) => void;
    } | undefined): () => void;
}
interface FieldContainerContext {
    readonly surface: 'design' | 'runtime';
    /** 宿主当前的设备模式，未提供时按电脑端处理。 */
    readonly device?: FieldDevice;
    readonly node: FieldNode;
    readonly fields: readonly FieldNode[];
    /** 读取当前作用域内直接子节点的解析状态。未知 ID 返回 undefined。 */
    getChildState?(fieldId: string): {
        readonly hidden: boolean;
        readonly disabled: boolean;
    } | undefined;
    readonly records: readonly FieldContainerRecord[];
    readonly disabled: boolean;
    readonly generation: number;
    readonly design?: FieldContainerDesignContext;
    /** 宿主持有的当前编辑草稿；提供此属性时由宿主管理卸载清理，组件重建后可恢复编辑。 */
    readonly activeDraft?: {
        readonly key: string;
        readonly saving: boolean;
    };
    readonly canAdd: boolean;
    readonly canRemove: boolean;
    add(): string | undefined;
    copy(key: string): string | undefined;
    remove(key: string): void;
    move(key: string, index: number): void;
    beginDraft(key?: string): string | undefined;
    saveDraft(key: string): Promise<boolean>;
    cancelDraft(key: string): void;
    errorCount(key: string): number;
}
/** 字段能力约束与 Schema 结构校验分开，调用方提供实际注册的字段定义。 */
declare function validateFieldChildren(nodes: readonly FieldNode[], definitions: readonly FieldDefinition[]): string[];
type FieldChildCandidate = FieldNode | FieldNodeTemplate;
interface ContainerSummaryColumn {
    path: string[];
    title?: string;
}
/** 摘要只穿过对象或透明布局，不越过数组作用域。 */
declare function collectContainerSummaryFields(nodes: readonly FieldNode[], prefix?: string[]): {
    path: string[];
    field: FieldNode;
}[];

interface ValidatorDesignItem<K extends ValidatorRule['kind']> {
    label?: string;
    description?: string;
    visible?: boolean;
    defaultRule?: Extract<ValidatorRule, {
        kind: K;
    }>;
}
/** 字段允许在设计器中配置的校验能力。未声明的规则不展示。 */
type ValidatorsConfig = Partial<{
    [K in ValidatorRule['kind']]: boolean | ValidatorDesignItem<K>;
}>;
/**
 * Setter 组件: 属性面板里编辑单个 prop 的 Vue Component.
 * core 不 import vue 运行时, 只用宽松占位; 消费方 (designer / renderer) 在
 * 渲染前自行 `markRaw`, 避免 Vue 把 SFC 定义转成 reactive proxy.
 */
type SetterComponent = unknown;
/**
 * 字段在设计器物料、画布拖拽镜像与大纲中使用的图标。
 *
 * 组件使用宽松占位以保持 core 零 Vue 依赖；图片既可使用普通位图 URL，也可使用
 * SVG URL。SVG 组件归入 component，不接收图标名称或原始 SVG 字符串。
 */
type FieldIcon = {
    kind: 'component';
    component: unknown;
    props?: Record<string, unknown>;
} | {
    kind: 'image';
    src: string;
    alt?: string;
};
/** 字段最外层布局节点使用的布局属性。 */
interface FieldNodeLayout {
    class?: string;
    style?: Record<string, string | number | undefined>;
}
/** 运行时和设计器共用的字段布局上下文。 */
interface FieldNodeLayoutContext {
    node: FieldNode;
    parent?: FieldNode;
    index: number;
    /** 父控件根元素的实际宽度；挂载前或服务端渲染时为 undefined。 */
    parentWidth?: number;
    /** 当前展示设备；只用于布局解析，不写入 Schema。 */
    device?: FieldDevice;
    /** 设计画布编辑当前设备基准，运行时可继续按宽度应用响应式布局。 */
    surface?: 'design' | 'runtime';
}
/** disabled 和 invalid 由宿主控制，不允许作为字段私有 Schema prop。 */
type ConfigurableFieldProps<Props extends object> = Omit<Props, 'disabled' | 'invalid'>;
type FieldSchemaProps<Props extends object> = ConfigurableFieldProps<Props> & {
    disabled?: never;
    invalid?: never;
};
/** 当前展示设备，只存在于宿主上下文，不写入 Schema。 */
type FieldDevice = 'pc' | 'mobile';
/** 仅控制当前容器的直接子字段；false 表示完整渲染这一层。 */
type FieldChildrenVirtualization = 'list' | 'layout' | false;
/** 两端共用的虚拟渲染策略上下文，不进入 Schema。 */
interface FieldVirtualizationContext {
    node: FieldNode;
    /** 按当前设备过滤的控件属性，不回填 Vue 组件默认值。 */
    props: Readonly<Record<string, unknown>>;
    device: FieldDevice;
    surface: 'design' | 'runtime';
}
/** 配置属性适用的组件版本；未声明时两端共用。 */
type FieldPropScope = 'shared' | FieldDevice;
type FieldPropScopes<Props extends object = Record<string, unknown>> = Partial<Record<Exclude<Extract<keyof Props, string>, 'disabled' | 'invalid' | 'defaultValue' | 'optionsMode' | 'optionsSource'>, FieldPropScope>> & {
    invalid?: never;
};
/** 属性面板的内置分区锚点；名称与 Schema 域相同，但只用于面板布局。 */
type BuiltinSectionAnchorKey = 'meta' | 'props' | 'events' | 'validators' | 'styles' | 'containerStyles';
/** 属性面板项可引用的内置 section key。`opts` 由 designer 提供默认分区配置。 */
type BuiltinSectionKey = BuiltinSectionAnchorKey | 'opts';
/** 属性面板项可引用的 section key：内置区提供补全，同时允许字段声明自定义区。 */
type PanelSectionKey = BuiltinSectionKey | (string & {});
/** 可使用通用属性面板配置的字段 Schema 域；事件与校验使用独立配置。 */
type PanelConfigDomain = Exclude<BuiltinSectionAnchorKey, 'validators' | 'events'>;
/** 动态显示、禁用条件可读取的当前字段配置上下文。 */
interface PanelConfigContext {
    /** 当前设计设备；只用于面板解析，不进入 Schema。 */
    device?: FieldDevice;
    /** 当前正在编辑的字段节点。 */
    field: FieldNode;
    /** 当前面板项所属的 Schema 域。 */
    domain: PanelConfigDomain;
    /** 当前面板项在域内的属性名。 */
    name: string;
    /** 当前字段实例中的真实属性值，不使用 defaultSchema 回填。 */
    value: unknown;
    /** 子字段新增时提供；所属字段及其祖先的 props 规范化可据此更新关联属性。 */
    addedField?: FieldNode;
}
/** 根据当前字段配置动态返回面板配置值。 */
type PanelConfigResolver<T> = (context: PanelConfigContext) => T;
/** 面板配置既可直接声明静态值，也可通过当前字段上下文动态计算。 */
type PanelConfigResolvable<T> = T | PanelConfigResolver<T>;
/** setter prop 可直接声明的常见静态值；函数值保留给动态 resolver。 */
type PanelSetterPropStaticValue = string | number | boolean | bigint | symbol | null | undefined | readonly unknown[] | Record<string, unknown>;
/** setter 的单个 prop 可以是静态值，也可以按当前字段上下文动态计算。 */
type PanelSetterPropValue = PanelConfigResolvable<PanelSetterPropStaticValue>;
/** 透传给 setter 的 props；每个键独立解析静态值或动态值。 */
type PanelSetterProps = Record<string, PanelSetterPropValue>;
/** 例如 before-props、after-meta；可用锚点由 BuiltinSectionAnchorKey 决定。 */
type SectionPlacement = `before-${BuiltinSectionAnchorKey}` | `after-${BuiltinSectionAnchorKey}`;
/**
 * 单个面板项的展示配置. 六域 (meta/props/events/validators/styles/containerStyles)
 * 共用同一份配置形状.
 * 全字段可选; 未声明则走兜底区 + inferSetter.
 */
interface PanelConfigEntry<SectionKey extends string = PanelSectionKey> {
    /** FormItem label; 缺省用面板项原始 key. */
    label?: string;
    /** 属性行标签位置；缺省沿用设计器的左侧标签。 */
    labelAlign?: 'left' | 'right' | 'top';
    /** FormItem description；可由字段语言资源覆盖。 */
    description?: string;
    /** 覆盖默认推断的 setter 组件. 缺省走 inferSetter(name, value). */
    setter?: SetterComponent;
    /**
     * 归入哪个 section. 缺省归该域对应的内置区 (props→props, events→events, ...).
     * 可引用内置 key 或 userSections 声明的 key.
     * 引用未声明的 key → 开发态 warn + 降级到该域内置区.
     */
    section?: SectionKey;
    /**
     * section 内的显式顺序权重, 升序. 已配置项排在未配置项之前；相同权重及未配置项
     * 均保持 defaultSchema key → 实例新增 key 的稳定来源顺序.
     */
    order?: number;
    /** 透传给 setter 的额外 props；每个 prop 均可使用静态值或字段上下文函数。 */
    setterProps?: PanelSetterProps;
    /** 是否在面板显示；函数可根据当前字段配置动态计算，缺省 true。 */
    visible?: PanelConfigResolvable<boolean>;
    /** 是否禁用 setter；函数可根据当前字段配置动态计算，缺省 false。 */
    disabled?: PanelConfigResolvable<boolean>;
    /** 当前域面板值或子字段变化时执行；子字段变化执行祖先的 props 规范化，返回值写回对应属性。 */
    normalize?: PanelConfigResolver<unknown>;
}
/**
 * 字段级样式目录覆盖项。除通用面板配置外，可调整内置样式属性的分组和编辑器。
 *
 * `section` 显式指向 styles/containerStyles 以外分区时，设计器继续按普通面板行渲染，
 * 便于已有自定义 Setter 保持兼容。
 */
interface StylePanelConfigEntry<SectionKey extends string = PanelSectionKey> extends PanelConfigEntry<SectionKey> {
    group?: string;
    editor?: StylePropertyEditor;
    defaultVisible?: boolean;
}
/**
 * 面板项展示配置: key = 域内字段名.
 * 用泛型约束该域的类型; 调用方不传泛型时退回宽松 Record.
 */
type PanelConfig<T extends object = Record<string, unknown>, SectionKey extends string = PanelSectionKey> = Partial<Record<Extract<keyof T, string>, PanelConfigEntry<SectionKey>>>;
/** 字段级 styles/containerStyles 目录覆盖。 */
type StylePanelConfig<T extends object = Record<string, unknown>, SectionKey extends string = PanelSectionKey> = Partial<Record<Extract<keyof T, string>, StylePanelConfigEntry<SectionKey>>>;
interface PropSection {
    /** 分区标识，不能与六个内置锚点重复；opts 可用于覆盖设计器默认分区。 */
    key: string;
    title: string;
    icon?: string;
    /** collapsible 可折叠；display 不显示标题和折叠外壳，直接平铺内容。 */
    type?: 'collapsible' | 'display';
    /** 相对内置分区的位置，默认 after-meta。 */
    placement?: SectionPlacement;
    /** 同一位置内的排序权重。 */
    order?: number;
    /** collapsible 分区的初始折叠状态。 */
    defaultCollapsed?: boolean;
}
interface FieldDesign<Props extends object = Record<string, unknown>, _Events extends object = Record<string, unknown>, Styles extends object = Record<string, unknown>, SectionKey extends string = PanelSectionKey, ContainerStyles extends object = Record<string, unknown>> {
    /** 画布展示组件，接收与 component 相同的控件 props；省略时使用 component。容器通过默认插槽接入子字段编辑。 */
    canvasComponent?: unknown;
    /** 特殊布局的投放宿主；用 #id 或 .class 指定画布组件根或其直接子元素。 */
    sortableHost?: `#${string}` | `.${string}`;
    /** 画布字段跨容器时的展示策略；省略时保留字段外观，同容器排序始终保留外观。 */
    dragPreview?: {
        /** 字段进入此容器时的展示。 */
        enter?: 'preserve' | 'placeholder';
        /** 字段离开此容器时的展示。 */
        leave?: 'preserve' | 'placeholder';
    };
    /** 设计器可选的控件方法，运行时仍以组件实际公开的方法为准。 */
    methodsConfig?: Record<string, {
        label: string;
        description?: string;
        parameters?: readonly ExpressionParameterDefinition[];
    }>;
    /** 支持操作区的字段可提供新增按钮与编辑配置。 */
    actionAreaConfig?: ActionAreaConfig;
    /** 用户自定义属性分区; key 不可与六个布局锚点冲突。`opts` 与 designer 默认区同名时逐属性合并。 */
    userSections?: PropSection[];
    /** 实例操作需要保持同级唯一的字符串属性；属性名对应节点 props。 */
    uniqueProps?: readonly (keyof Props & string)[];
    /** 结构受管节点可关闭普通操作；省略时沿用现有行为。 */
    nodeActions?: {
        move?: boolean;
        copy?: boolean;
        remove?: boolean;
    };
    /** 删除前返回需确认的后代字段数量；零表示无需确认。 */
    removeConfirmCount?: (node: FieldNode) => number;
    /** 直接子字段新增或跨容器移入时覆盖写入的 meta 预设；同容器排序、载入及后续编辑不应用。 */
    childMetaDefaults?: FieldNode['meta'];
    /** meta 域展示配置；可覆盖内置项的标签、分区和顺序。 */
    metaConfig?: PanelConfig<NonNullable<FieldNode['meta']>, SectionKey>;
    /** props 域展示配置; section 可引用任一内置锚点或 userSections 声明的 key. 未列出的 prop 走 props 兜底区. */
    propsConfig?: PanelConfig<ConfigurableFieldProps<Props>, SectionKey> & {
        invalid?: never;
    };
    /** 字段允许配置的校验规则。常规规则可直接写 true，需要定制时再传对象。 */
    validatorsConfig?: ValidatorsConfig;
    /** styles 域展示配置; 未列出的 style 走 styles 兜底区，运行时应用到字段布局根. */
    stylesConfig?: StylePanelConfig<Styles, SectionKey>;
    /** containerStyles 域展示配置；只用于有 FormItem 的 children/items 容器，false 隐藏整个配置入口。 */
    containerStylesConfig?: StylePanelConfig<ContainerStyles, SectionKey> | false;
}
type UserSectionKey<Sections extends readonly PropSection[]> = Extract<Sections[number]['key'], string>;
/**
 * 以 userSections 字面量推导属性面板项可引用的 section key。
 *
 * 先绑定字段 Props，再传入分区数组与各域配置，确保属性名和 `section` 都有完整校验与补全。
 * 用法: `defineFieldDesign<MyProps>()(sections, config)`。
 */
declare function defineFieldDesign<Props extends object, Events extends object = Record<string, unknown>, Styles extends object = Record<string, unknown>, ContainerStyles extends object = Record<string, unknown>>(): <const Sections extends readonly PropSection[]>(userSections: Sections, config: Omit<FieldDesign<Props, Events, Styles, BuiltinSectionKey | UserSectionKey<Sections>, ContainerStyles>, 'userSections'>) => FieldDesign<Props, Events, Styles, BuiltinSectionKey | UserSectionKey<Sections>, ContainerStyles>;
/** 字段值的编辑类型；对象、数组等复杂值统一使用 object。 */
type FieldValueType = 'string' | 'boolean' | 'number' | 'object';
/** 打印组件接收独立的字段值、电脑端控件属性和可用选项。 */
interface FieldPrintProps {
    value: unknown;
    fieldProps: Readonly<Record<string, unknown>>;
    options: readonly unknown[];
}
/** 操作区编辑配置，默认属性只在新增按钮时写入实例。 */
interface ActionAreaConfig {
    /** 新增时先选择的属性；选项复用该属性 propsConfig 的 setterProps.options。 */
    createBy?: string;
    defaultProps?: Record<string, JsonValue>;
    propsConfig?: PanelConfig;
    /** 事件列表中的展示分组，不规定任何位置名称或取值。 */
    group?: (props: Readonly<Record<string, JsonValue>>) => string;
}
interface FieldDefinition<Props extends object = Record<string, unknown>, Comp = unknown, Events extends object = Record<string, unknown>, Styles extends object = Record<string, unknown>, ContainerStyles extends object = Record<string, unknown>> {
    type: string;
    /** 值类型由字段声明；动态函数只读取当前实例配置，省略时按 string 处理，不进入 Schema。 */
    valueType?: FieldValueType | ((field: FieldNode) => FieldValueType);
    /** 校验值的实际结构；同步返回 true 表示允许赋值，读取当前字段配置，不进入 Schema。 */
    validateValue?: (value: unknown, field: FieldNode) => boolean;
    /** 根据生效属性同步校正绑定值。无变化时返回 undefined，不修改入参。events 只列出额外的字段事件。 */
    normalizeValue?: (value: unknown, field: FieldNode) => {
        value: unknown;
        events?: Record<string, unknown>;
    } | undefined;
    /** 字段专用的结构检查；空数组表示合法，不修改传入节点。 */
    validateStructure?: (field: FieldNode) => string[];
    title: string;
    /** 可选的字段类型图标，纯渲染场景可省略。 */
    icon?: FieldIcon;
    /** 字段控件本体，不包含 FormItem；节点有 items 时宿主自动提供记录上下文与作用域插槽。存入响应式对象时应使用 markRaw 或 shallowRef。 */
    component: Comp;
    /** 移动端控件；缺省时复用基础组件及其 pc 属性。须遵守相同的值、事件和容器契约。 */
    mobileComponent?: unknown;
    /** 属性适用范围，设计器与运行时共用；所有值仍保存在同一份 props 中。 */
    propScopes?: FieldPropScopes<Props>;
    /** 自定义纸面值或 children 布局；false 跳过字段，省略使用默认展示。 */
    printComponent?: unknown;
    /** 独立画布浮层；只允许放在表单根级，不参与普通字段的布局与排序。 */
    surface?: 'dialog';
    /** 可添加的字段事件；key 在当前字段内唯一，componentEvent 是控件发出的 Vue 事件名。 */
    events?: Record<string, {
        label: string;
        componentEvent: string;
    }>;
    /** 支持 actionChildren 并接收 actionButtons、发出 actionClick。 */
    actionArea?: boolean;
    /** 直接子字段的布局能力，不进入 Schema。 */
    virtualization?: {
        /** list 合并列表占位；layout 保留布局壳；省略或 false 完整渲染这一层。 */
        children?: FieldChildrenVirtualization | ((context: FieldVirtualizationContext) => FieldChildrenVirtualization | undefined);
        estimateSize?: number;
        /** 首次挂载后保留控件实例，直到真实删除。 */
        keepMounted?: boolean;
    };
    childrenLayout?: 'absolute';
    /** 字段外层布局；填写页与设计器共用，回调不操作 DOM。 */
    resolveLayout?: (context: FieldNodeLayoutContext) => FieldNodeLayout | undefined;
    /** 是否允许设计器配置数据绑定；省略时按 true 处理。 */
    bindable?: boolean;
    /** 是否由 renderer / 设计器画布使用 FormItem 包装控件；省略时按 true 处理。 */
    formItem?: boolean;
    /** 允许的直接父字段类型；省略或空数组表示不限，适用于设计器操作及载入结构检查。 */
    allowedParents?: string[];
    /**
     * 直接子节点接收规则：数组限制字段类型，省略或空数组表示不限；函数同步检查节点并返回是否允许。
     * 物料检查补齐 type 的默认模板，移动及载入检查实际节点；需同时满足子字段的 allowedParents。
     */
    allowedChildren?: string[] | ((child: FieldChildCandidate) => boolean);
    /**
     * 拖入画布时深拷贝的无 id 模板。每个节点都会生成新 id；只有显式提供的非空 name
     * 才用于生成绑定名。实例化后，属性面板直接读取实例 Schema，不用模板回填。
     */
    defaultSchema?: Omit<FieldNodeTemplate, 'type' | 'meta' | 'props' | 'events' | 'validators' | 'styles' | 'containerStyles'> & {
        meta: FieldNode['meta'];
        props: FieldSchemaProps<Props>;
        events: Events;
        validators: NonNullable<FieldNode['validators']>;
        styles: Styles;
        containerStyles?: ContainerStyles;
    };
    /** 物料、画布和配置面板的可选设计信息，不影响运行时渲染。 */
    design?: FieldDesign<Props, Events, Styles, PanelSectionKey, ContainerStyles>;
}
type WithTemplate<T extends {
    defaultSchema?: unknown;
}> = T & Required<Pick<T, 'defaultSchema'>>;
/** 显式提供模板时保留其必填类型，便于字段间复用。 */
declare function defineField<Props extends object = Record<string, unknown>, Comp = unknown, Events extends object = Record<string, unknown>, Styles extends object = Record<string, unknown>, ContainerStyles extends object = Record<string, unknown>>(def: WithTemplate<FieldDefinition<Props, Comp, Events, Styles, ContainerStyles>>): WithTemplate<FieldDefinition<Props, Comp, Events, Styles, ContainerStyles>>;
declare function defineField<Props extends object = Record<string, unknown>, Comp = unknown, Events extends object = Record<string, unknown>, Styles extends object = Record<string, unknown>, ContainerStyles extends object = Record<string, unknown>>(def: FieldDefinition<Props, Comp, Events, Styles, ContainerStyles>): FieldDefinition<Props, Comp, Events, Styles, ContainerStyles>;

export { collectContainerSummaryFields as a5, defineField as a6, defineFieldDesign as a7, validateFieldChildren as a8, FIELD_CONTAINER_CONTEXT_KEY as q };
export type { StylePanelConfigEntry as $, ActionAreaConfig as A, BuiltinSectionAnchorKey as B, ContainerSummaryColumn as C, FieldNodeLayout as D, ExpressionFunctionDefinition as E, FieldDefinition as F, FieldNodeLayoutContext as G, FieldPrintProps as H, FieldPropScope as I, FieldPropScopes as J, FieldValueType as K, FieldVirtualizationContext as L, PanelConfigContext as M, PanelConfigDomain as N, PanelConfigEntry as O, PanelConfig as P, PanelConfigResolvable as Q, PanelConfigResolver as R, StyleSystemConfig as S, PanelSectionKey as T, PanelSetterPropValue as U, PanelSetterProps as V, PropSection as W, SectionPlacement as X, SetterComponent as Y, StyleGroupDefinition as Z, StylePanelConfig as _, FieldDevice as a, StylePropertyDefinition as a0, StylePropertyEditor as a1, StyleTarget as a2, ValidatorDesignItem as a3, ValidatorsConfig as a4, PanelSetterPropStaticValue as a9, ExpressionVariableDefinition as b, BuiltinSectionKey as c, CssProperties as d, ExpressionAnalysis as e, ExpressionContext as f, ExpressionDiagnostic as g, ExpressionDiagnosticCode as h, ExpressionEngine as i, ExpressionEvaluationOptions as j, ExpressionEvaluationResult as k, ExpressionFunctionContext as l, ExpressionParameterDefinition as m, ExpressionReference as n, ExpressionType as o, ExpressionValue as p, FieldChildCandidate as r, FieldChildrenVirtualization as s, FieldContainerContext as t, FieldContainerDesignContext as u, FieldContainerPatch as v, FieldContainerRecord as w, FieldContainerSlotProps as x, FieldDesign as y, FieldIcon as z };
