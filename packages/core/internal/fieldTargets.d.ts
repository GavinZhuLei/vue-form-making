/*! @form-making/core v4.0.0-beta.5 | Apache-2.0 License | https://form.making.link */
import { FieldDefinition } from '../index.js';
import { ScriptValuePath, FieldTarget } from '../index.js';
import { FieldNode } from '../index.js';
export { z as zFieldMeta, v as zValidatorRule } from '../types/CJthvxHy.js';
import 'csstype';
import '../types/BfCWZK7u.js';
import 'zod';

/** 数组作用域中的 null 表示所有行；名称片段始终保留原值。 */
interface FieldTargetInfo {
    node: FieldNode;
    label: string;
    arrayAncestors: string[];
    scopePath: Array<string | null>;
}
/** 配置端与运行时共享字段层级，避免把名称相同的不同子表单视为同一作用域。 */
declare function collectFieldTargets(nodes: FieldNode[]): FieldTargetInfo[];
declare function sharedArrayDepth(source: FieldTargetInfo | undefined, target: FieldTargetInfo): number;
declare function fieldTargetScope(source: FieldTargetInfo | undefined, target: FieldTargetInfo): "root" | "currentRow" | "nestedRows" | "allRows";
/** 共享的数组祖先取事件当前行，其余目标数组保留所有行规则，包含后续新增行。 */
declare function resolveFieldStateTarget(nodes: FieldNode[], targetId: string, sourceId: string, sourceScopePath: string[]): {
    node: FieldNode;
    scopePath: Array<string | null>;
} | undefined;
/** 运行时只检查节点结构与表单项能力。 */
declare function supportsContainerStyles(node: FieldNode, definition?: FieldDefinition): boolean;
declare const META_INHERIT_NAMES: ReadonlySet<string>;

type BoundTarget = {
    node: FieldNode;
    scopePath: Array<string | null>;
    name: string;
};
type ValueInput = string | ScriptValuePath | BoundTarget;
/** 数据路径保持原义。ID 先定位节点，保留通配层级与同名字段的事件身份。 */
declare function resolveValueInput(nodes: FieldNode[], target: FieldTarget, sourceId?: string, sourceScope?: string[]): ValueInput | undefined;
declare function readTargetValue(model: Record<string, unknown>, input: ValueInput | undefined): unknown;
declare function targetValuePaths(model: Record<string, unknown>, input: ValueInput): {
    paths: ScriptValuePath[];
    node: undefined;
} | {
    paths: ScriptValuePath[];
    node: FieldNode;
};

export { META_INHERIT_NAMES, collectFieldTargets, fieldTargetScope, readTargetValue, resolveFieldStateTarget, resolveValueInput, sharedArrayDepth, supportsContainerStyles, targetValuePaths };
export type { FieldTargetInfo, ValueInput };
