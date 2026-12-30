import { z } from 'zod';

/** 动作只保存标识和 JSON 参数，定义由宿主提供。 */
declare const zFieldEventAction: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodString;
    params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
    condition: z.ZodOptional<z.ZodString>;
    onError: z.ZodOptional<z.ZodEnum<{
        stop: "stop";
        continue: "continue";
    }>>;
}, z.core.$strict>;
declare const zFieldEventConfig: z.ZodObject<{
    actions: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodString;
        params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
        condition: z.ZodOptional<z.ZodString>;
        onError: z.ZodOptional<z.ZodEnum<{
            stop: "stop";
            continue: "continue";
        }>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
type FieldEventAction = z.infer<typeof zFieldEventAction>;
type FieldEventConfig = z.infer<typeof zFieldEventConfig>;
declare const FORM_EVENT_NAMES: readonly ["ready", "reset", "change", "submit", "validateFailed"];
type FormEventName = (typeof FORM_EVENT_NAMES)[number];
declare const zFormEvents: z.ZodObject<{
    ready: z.ZodOptional<z.ZodObject<{
        actions: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            type: z.ZodString;
            params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
            condition: z.ZodOptional<z.ZodString>;
            onError: z.ZodOptional<z.ZodEnum<{
                stop: "stop";
                continue: "continue";
            }>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    reset: z.ZodOptional<z.ZodObject<{
        actions: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            type: z.ZodString;
            params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
            condition: z.ZodOptional<z.ZodString>;
            onError: z.ZodOptional<z.ZodEnum<{
                stop: "stop";
                continue: "continue";
            }>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    change: z.ZodOptional<z.ZodObject<{
        actions: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            type: z.ZodString;
            params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
            condition: z.ZodOptional<z.ZodString>;
            onError: z.ZodOptional<z.ZodEnum<{
                stop: "stop";
                continue: "continue";
            }>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    submit: z.ZodOptional<z.ZodObject<{
        actions: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            type: z.ZodString;
            params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
            condition: z.ZodOptional<z.ZodString>;
            onError: z.ZodOptional<z.ZodEnum<{
                stop: "stop";
                continue: "continue";
            }>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    validateFailed: z.ZodOptional<z.ZodObject<{
        actions: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            type: z.ZodString;
            params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
            condition: z.ZodOptional<z.ZodString>;
            onError: z.ZodOptional<z.ZodEnum<{
                stop: "stop";
                continue: "continue";
            }>>;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
}, z.core.$strict>;
type FormEvents = z.infer<typeof zFormEvents>;
type EventSource = {
    kind: 'form';
} | {
    kind: 'field';
    fieldId: string;
};
declare function isFieldEventConfig(value: unknown): value is FieldEventConfig;

/**
 * 校验规则；`custom.expr` 保存由宿主脚本执行器运行的函数体。
 */
declare const zValidatorRule: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"required">;
    message: z.ZodOptional<z.ZodString>;
    condition: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        mode: z.ZodEnum<{
            expression: "expression";
            static: "static";
        }>;
        expression: z.ZodString;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"min">;
    value: z.ZodNumber;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"max">;
    value: z.ZodNumber;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"minLength">;
    value: z.ZodNumber;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"maxLength">;
    value: z.ZodNumber;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"minItems">;
    value: z.ZodNumber;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"maxItems">;
    value: z.ZodNumber;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"pattern">;
    regex: z.ZodString;
    flags: z.ZodOptional<z.ZodString>;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    kind: z.ZodLiteral<"custom">;
    expr: z.ZodString;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strict>], "kind">;
type ValidatorRule = z.infer<typeof zValidatorRule>;
/** top 为上下布局；left/right 为水平布局，并决定标签文字的对齐方向。 */
declare const zLabelAlign: z.ZodEnum<{
    left: "left";
    right: "right";
    top: "top";
}>;
declare const zContentJustify: z.ZodEnum<{
    start: "start";
    end: "end";
}>;
declare const zContentAlign: z.ZodEnum<{
    top: "top";
    center: "center";
    bottom: "bottom";
}>;
declare const zCssWidth: z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>;
declare const zSize: z.ZodEnum<{
    sm: "sm";
    md: "md";
    lg: "lg";
}>;
type FormLabelAlign = z.infer<typeof zLabelAlign>;
type FormContentJustify = z.infer<typeof zContentJustify>;
type FormContentAlign = z.infer<typeof zContentAlign>;
type FormLabelWidth = z.infer<typeof zCssWidth>;
type FormSize = z.infer<typeof zSize>;
declare const zFieldMeta: z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    hideLabel: z.ZodOptional<z.ZodBoolean>;
    description: z.ZodOptional<z.ZodString>;
    helpText: z.ZodOptional<z.ZodString>;
    labelAlign: z.ZodOptional<z.ZodEnum<{
        left: "left";
        right: "right";
        top: "top";
    }>>;
    contentJustify: z.ZodOptional<z.ZodEnum<{
        start: "start";
        end: "end";
    }>>;
    contentAlign: z.ZodOptional<z.ZodEnum<{
        top: "top";
        center: "center";
        bottom: "bottom";
    }>>;
    labelWidth: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
    size: z.ZodOptional<z.ZodEnum<{
        sm: "sm";
        md: "md";
        lg: "lg";
    }>>;
    customForm: z.ZodOptional<z.ZodBoolean>;
}, z.core.$loose>;
type FieldMeta = z.infer<typeof zFieldMeta> & {
    required?: never;
};
declare const zFieldState: z.ZodObject<{
    hidden: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodObject<{
        enabled: z.ZodBoolean;
        mode: z.ZodEnum<{
            expression: "expression";
            static: "static";
        }>;
        expression: z.ZodString;
    }, z.core.$strict>]>>;
    disabled: z.ZodOptional<z.ZodUnion<readonly [z.ZodBoolean, z.ZodObject<{
        enabled: z.ZodBoolean;
        mode: z.ZodEnum<{
            expression: "expression";
            static: "static";
        }>;
        expression: z.ZodString;
    }, z.core.$strict>]>>;
}, z.core.$strict>;
type FieldState = z.infer<typeof zFieldState>;
declare const zFieldDynamicValue: z.ZodObject<{
    enabled: z.ZodBoolean;
    expression: z.ZodString;
}, z.core.$strict>;
type FieldDynamicValue = z.infer<typeof zFieldDynamicValue>;
declare const zFieldPositionAnchor: z.ZodEnum<{
    center: "center";
    "top-left": "top-left";
    "top-center": "top-center";
    "top-right": "top-right";
    "center-left": "center-left";
    "center-right": "center-right";
    "bottom-left": "bottom-left";
    "bottom-center": "bottom-center";
    "bottom-right": "bottom-right";
}>;
type FieldPositionAnchor = z.infer<typeof zFieldPositionAnchor>;
declare const zFieldPosition: z.ZodObject<{
    anchor: z.ZodOptional<z.ZodEnum<{
        center: "center";
        "top-left": "top-left";
        "top-center": "top-center";
        "top-right": "top-right";
        "center-left": "center-left";
        "center-right": "center-right";
        "bottom-left": "bottom-left";
        "bottom-center": "bottom-center";
        "bottom-right": "bottom-right";
    }>>;
    offsetX: z.ZodOptional<z.ZodNumber>;
    offsetY: z.ZodOptional<z.ZodNumber>;
    width: z.ZodNumber;
    height: z.ZodOptional<z.ZodNumber>;
    zIndex: z.ZodOptional<z.ZodNumber>;
    locked: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
type FieldPosition = z.infer<typeof zFieldPosition>;
declare const zActionButton: z.ZodObject<{
    id: z.ZodString;
    props: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodJSONSchema>>;
    actions: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodString;
        params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
        condition: z.ZodOptional<z.ZodString>;
        onError: z.ZodOptional<z.ZodEnum<{
            stop: "stop";
            continue: "continue";
        }>>;
    }, z.core.$strict>>>;
}, z.core.$strict>;
type ActionButton = z.infer<typeof zActionButton>;
type FieldNode = {
    id: string;
    type: string;
    name?: string;
    /** 是否启用数据绑定；省略时有有效 name 即视为启用。 */
    bind?: boolean;
    /** 是否纳入提交数据；省略时按 true 处理。 */
    submit?: boolean;
    /** 公共运行状态；disabled 只能放在 state 中，不能放在 props 中。 */
    state?: FieldState;
    /** 首次加载及依赖变化时赋值，允许人工与事件覆盖。 */
    dynamicValue?: FieldDynamicValue;
    /** FormItem 展示配置，不会传给字段控件。 */
    meta?: FieldMeta;
    /** 仅在绝对布局父容器中应用于独立定位层。 */
    position?: FieldPosition;
    /** defaultValue 只用于初始化表单值，不代表当前填写值。 */
    props?: Record<string, unknown>;
    /** 字段实例中已添加的事件配置；旧格式仍可保留。 */
    events?: Record<string, unknown>;
    validators?: ValidatorRule[];
    /** 应用到字段样式根的表单样式表类名数组。 */
    css?: string;
    styleClass?: string[];
    /** 有 FormItem 时作用于其根节点，否则作用于字段控件根节点。 */
    styles?: Record<string, unknown>;
    /** 应用到独立 children/items 容器根的表单样式表类名数组。 */
    containerCss?: string;
    containerStyleClass?: string[];
    /** 独立子容器的根样式；只在容器字段有 FormItem 时生效。 */
    containerStyles?: Record<string, unknown>;
    /** 对象容器的子字段；即使为空数组也表示容器。有有效 name 时建立对象作用域。 */
    children?: FieldNode[];
    /** 对象数组的单项模板；必须提供有效 name，空数组仍表示容器。 */
    items?: FieldNode[];
    /** 独立于表单值与正文投放区的操作按钮。 */
    actionChildren?: ActionButton[];
} & {
    [key: string]: unknown;
};
/**
 * `defineField.defaultSchema` 内可递归复用的无 id 节点模板.
 * 实例化进入 FormSchema 时由设计器为整棵子树生成全新 id.
 */
type FieldNodeTemplate = {
    type: string;
    name?: string;
    bind?: boolean;
    submit?: boolean;
    state?: FieldState;
    /** 首次加载及依赖变化时赋值，允许人工与事件覆盖。 */
    dynamicValue?: FieldDynamicValue;
    meta?: FieldMeta;
    /** 仅在绝对布局父容器中应用于独立定位层。 */
    position?: FieldPosition;
    props?: Record<string, unknown>;
    events?: Record<string, unknown>;
    validators?: ValidatorRule[];
    css?: string;
    styleClass?: string[];
    styles?: Record<string, unknown>;
    containerCss?: string;
    containerStyleClass?: string[];
    containerStyles?: Record<string, unknown>;
    /** 操作按钮模板；实例化时由设计器生成独立 ID。 */
    actionChildren?: Omit<ActionButton, 'id'>[];
    children?: FieldNodeTemplate[];
    items?: FieldNodeTemplate[];
};
type FormConfig = {
    /** 是否开启虚拟渲染；省略时开启，不影响完整模型初始化。 */
    virtualRender?: boolean;
    /** 普通纵向列表中相邻表单项的间距，单位 px，缺省为 16。 */
    itemGap?: number;
    /** 仅追加到可见的非空表单项标签。 */
    labelSuffix?: string;
    /** 自动校验默认在失焦时执行，手动校验和提交不受限制。 */
    validateTrigger?: 'blur' | 'change' | 'submit';
    /** 错误文字默认占用布局高度，关闭后悬于控件下方。 */
    expandOnError?: boolean;
    /** 整表或弹窗校验失败后默认滚动到首个错误字段。 */
    scrollToError?: boolean;
    events?: FormEvents;
    labelAlign?: FormLabelAlign;
    contentJustify?: FormContentJustify;
    contentAlign?: FormContentAlign;
    labelWidth?: FormLabelWidth;
    width?: number | string;
    padding?: number | string;
    styles?: Record<string, unknown>;
    css?: string;
    styleClass?: string[];
    size?: FormSize;
    [key: string]: unknown;
};
/**
 * 表单内置的单个类样式。
 *
 * `cssText` 保存以 `&` 表示当前类的 CSS 片段；CSS 语法与作用域校验由设计器执行，
 * Core 只负责稳定的数据形状与类名唯一性。
 */
declare const zFormStyleClass: z.ZodObject<{
    className: z.ZodString;
    cssText: z.ZodString;
}, z.core.$strict>;
type FormStyleClass = z.infer<typeof zFormStyleClass>;
/** 表单内置样式表；数组顺序保留未来生成 CSS 时的级联顺序。 */
declare const zFormStyleSheet: z.ZodObject<{
    classes: z.ZodArray<z.ZodObject<{
        className: z.ZodString;
        cssText: z.ZodString;
    }, z.core.$strict>>;
}, z.core.$strict>;
type FormStyleSheet = z.infer<typeof zFormStyleSheet>;
/**
 * 顶层 FormSchema. 顶层严格, 字段节点自身允许未知属性 (passthrough) 以便未来扩展.
 */
declare const zFormSchema: z.ZodObject<{
    version: z.ZodString;
    styleSheet: z.ZodOptional<z.ZodObject<{
        classes: z.ZodArray<z.ZodObject<{
            className: z.ZodString;
            cssText: z.ZodString;
        }, z.core.$strict>>;
    }, z.core.$strict>>;
    dataSources: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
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
    }, z.core.$strict>], "type">>>;
    form: z.ZodObject<{
        events: z.ZodOptional<z.ZodObject<{
            ready: z.ZodOptional<z.ZodObject<{
                actions: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    type: z.ZodString;
                    params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
                    condition: z.ZodOptional<z.ZodString>;
                    onError: z.ZodOptional<z.ZodEnum<{
                        stop: "stop";
                        continue: "continue";
                    }>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
            reset: z.ZodOptional<z.ZodObject<{
                actions: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    type: z.ZodString;
                    params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
                    condition: z.ZodOptional<z.ZodString>;
                    onError: z.ZodOptional<z.ZodEnum<{
                        stop: "stop";
                        continue: "continue";
                    }>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
            change: z.ZodOptional<z.ZodObject<{
                actions: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    type: z.ZodString;
                    params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
                    condition: z.ZodOptional<z.ZodString>;
                    onError: z.ZodOptional<z.ZodEnum<{
                        stop: "stop";
                        continue: "continue";
                    }>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
            submit: z.ZodOptional<z.ZodObject<{
                actions: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    type: z.ZodString;
                    params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
                    condition: z.ZodOptional<z.ZodString>;
                    onError: z.ZodOptional<z.ZodEnum<{
                        stop: "stop";
                        continue: "continue";
                    }>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
            validateFailed: z.ZodOptional<z.ZodObject<{
                actions: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    type: z.ZodString;
                    params: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
                    condition: z.ZodOptional<z.ZodString>;
                    onError: z.ZodOptional<z.ZodEnum<{
                        stop: "stop";
                        continue: "continue";
                    }>>;
                }, z.core.$strict>>;
            }, z.core.$strict>>;
        }, z.core.$strict>>;
        virtualRender: z.ZodOptional<z.ZodBoolean>;
        itemGap: z.ZodOptional<z.ZodNumber>;
        labelSuffix: z.ZodOptional<z.ZodString>;
        validateTrigger: z.ZodOptional<z.ZodEnum<{
            change: "change";
            submit: "submit";
            blur: "blur";
        }>>;
        expandOnError: z.ZodOptional<z.ZodBoolean>;
        scrollToError: z.ZodOptional<z.ZodBoolean>;
        labelAlign: z.ZodOptional<z.ZodEnum<{
            left: "left";
            right: "right";
            top: "top";
        }>>;
        contentJustify: z.ZodOptional<z.ZodEnum<{
            start: "start";
            end: "end";
        }>>;
        contentAlign: z.ZodOptional<z.ZodEnum<{
            top: "top";
            center: "center";
            bottom: "bottom";
        }>>;
        labelWidth: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
        width: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
        padding: z.ZodOptional<z.ZodUnion<readonly [z.ZodNumber, z.ZodString]>>;
        styles: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        css: z.ZodOptional<z.ZodString>;
        styleClass: z.ZodOptional<z.ZodArray<z.ZodString>>;
        size: z.ZodOptional<z.ZodEnum<{
            sm: "sm";
            md: "md";
            lg: "lg";
        }>>;
    }, z.core.$loose>;
    fields: z.ZodArray<z.ZodType<FieldNode, unknown, z.core.$ZodTypeInternals<FieldNode, unknown>>>;
}, z.core.$strict>;
type FormSchema = Omit<z.infer<typeof zFormSchema>, 'form'> & {
    form: FormConfig;
};

export { FORM_EVENT_NAMES as e, isFieldEventConfig as u, zValidatorRule as v, zFieldMeta as z };
export type { ActionButton as A, EventSource as E, FieldEventConfig as F, ValidatorRule as V, FormSchema as a, FieldNode as b, FormConfig as c, FieldEventAction as d, FieldDynamicValue as f, FieldMeta as g, FieldNodeTemplate as h, FieldPosition as i, FieldPositionAnchor as j, FieldState as k, FormContentAlign as l, FormContentJustify as m, FormEventName as n, FormEvents as o, FormLabelAlign as p, FormLabelWidth as q, FormSize as r, FormStyleClass as s, FormStyleSheet as t };
