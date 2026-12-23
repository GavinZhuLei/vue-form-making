/*! @form-making/core v4.0.0-beta.3 | Apache-2.0 License | https://form.making.link */
import { FieldDefinition, FieldChildCandidate, FieldVirtualizationContext, FieldChildrenVirtualization } from '../index.js';
import { FieldNode } from '../index.js';
export { d as styleSheetFieldStyles } from '../types/uBQTDzMN.js';
import 'csstype';
import '../types/BfCWZK7u.js';
import 'zod';

/** 根级弹窗由独立正文承载，不参与主表单的裁剪判断。 */
declare function containsAbsoluteLayout(nodes: readonly FieldNode[], definitions: ReadonlyMap<string, FieldDefinition>): boolean;
/** 两端统一解析当前层策略；不推断祖先策略，也不补写节点配置。 */
declare function resolveFieldChildrenVirtualization(definition: FieldDefinition | undefined, node: FieldNode, context: Pick<FieldVirtualizationContext, 'device' | 'surface'>): FieldChildrenVirtualization;
type IndexedChild = {
    node: FieldNode;
    index: number;
    nodes: FieldNode[];
    indices: number[];
};
/** 一次建立索引；按节点与位置复用小数组，避免未变化分支收到新的递归 props。 */
declare function indexFieldChildren(nodes: readonly FieldNode[]): Map<string, IndexedChild>;
/** 数组与函数约束共用判断，供设计器操作及 Schema 载入检查使用。 */
declare function isAllowedFieldChild(allowedChildren: FieldDefinition['allowedChildren'], child: FieldChildCandidate): boolean;

export { containsAbsoluteLayout, indexFieldChildren, isAllowedFieldChild, resolveFieldChildrenVirtualization };
