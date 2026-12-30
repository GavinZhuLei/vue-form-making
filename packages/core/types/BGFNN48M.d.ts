import { F as FieldDefinition, a as FieldDevice } from './DBDVfYJe.js';
import { t as FormStyleSheet, a as FormSchema } from './CJthvxHy.js';

declare function replaceNestingSelectors(cssText: string, replacement: string): string;
/** 将基础样式序列化为普通声明，保留 CSS 优先级及自定义属性。 */
declare function serializeStyleDeclarations(styles: Record<string, unknown>): string;
/** 业务样式由作用域样式表承载，内联只保留设备及布局强制约束。 */
declare function styleSheetInlineStyles(styles: Record<string, string | number> | undefined, device?: FieldDevice): {
    [k: string]: string | number;
};
/** 弹窗正文内边距和设备宽度由宿主分配，不写入外壳样式表。 */
declare function styleSheetFieldStyles(styles: Record<string, unknown> | undefined, dialog: boolean): Record<string, unknown> | undefined;
type StyleChunk = {
    key: string;
    css: string;
    selector?: string;
    declarations?: string;
    remainder?: string;
};
/**
 * 将表单样式表编译为限定在单个表单实例内的 CSS。
 *
 * 类样式中的 `&` 同时匹配作用域根和它的后代，因而表单、字段与子容器可以共用
 * 同一份样式表。作用域选择器由消费方生成，Core 不依赖 DOM。
 */
declare function compileFormStyleChunks(styleSheet: FormStyleSheet | undefined, scopeSelector: string, schema?: Pick<FormSchema, 'form' | 'fields'>, fields?: ReadonlyMap<string, FieldDefinition>, device?: FieldDevice): StyleChunk[];
declare function compileFormStyleSheet(styleSheet: FormStyleSheet | undefined, scopeSelector: string, schema?: Pick<FormSchema, 'form' | 'fields'>): string;
/** 为局部 CSS 生成稳定且不受字段 ID 特殊字符影响的类名。 */
declare function resolveLocalStyleClass(id: string, target?: 'field' | 'container'): string;

export { compileFormStyleSheet as a, styleSheetInlineStyles as b, compileFormStyleChunks as c, replaceNestingSelectors as d, styleSheetFieldStyles as e, resolveLocalStyleClass as r, serializeStyleDeclarations as s };
