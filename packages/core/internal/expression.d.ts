/*! @form-making/core v4.0.0-beta.5 | Apache-2.0 License | https://form.making.link */
import { ActionDefinition, ActionValidationContext } from '../index.js';
export { m as expressionValueType, n as matchesExpressionType } from '../types/BgcJ7TM0.js';
import { ExpressionValue, ExpressionVariableDefinition, ExpressionContext, ExpressionDiagnostic, ExpressionFunctionDefinition, FieldDefinition, FieldValueType } from '../index.js';
import { FieldEventAction, FormSchema, FieldState, FieldNode } from '../index.js';
import { FieldTargetInfo } from './fieldTargets.js';
import '../types/BfCWZK7u.js';
import 'zod';
import '../types/fTMPuMLs.js';
import 'csstype';

declare const expressionSizeLimit = 1000000;
/** 试算使用可编辑副本，保留 undefined、稀疏数组和共享引用。 */
declare function copyExpressionValue(value: unknown): ExpressionValue;

/** 通过动作声明收集名称，不在通用表达式层识别具体动作或参数。 */
declare function collectActionResultNames(actions: readonly FieldEventAction[], definitions?: readonly ActionDefinition[]): string[];
declare function formResultNames(schema: FormSchema, definitions?: readonly ActionDefinition[]): string[];
declare function createResultExpressionVariable(names: readonly string[]): ExpressionVariableDefinition;

type StateValue = FieldState['hidden'];
/** 布尔旧配置与可暂停的表达式配置使用同一读取语义，不回写 Schema。 */
declare function normalizeFieldState(value: StateValue): {
    enabled: boolean;
    mode: "expression" | "static";
    expression: string;
};
declare function staticFieldState(value: StateValue): boolean;
declare function fieldRequiredCondition(node: FieldNode): StateValue;
declare function createFieldStateExpressionContext(options: {
    expressionFunctions?: readonly ExpressionFunctionDefinition[];
    actions?: readonly ActionDefinition[];
    schema: FormSchema;
    fields: readonly FieldDefinition[];
    node: FieldNode;
    targets?: ReadonlyMap<string, FieldTargetInfo>;
}): ExpressionContext;
/** 读取最近数组祖先的真实记录，不能把数字名称误判为数组下标。 */
declare function fieldStateExpressionValues(schema: FormSchema, node: FieldNode, scopePath: readonly (string | null)[], values: Record<string, unknown>, results?: Record<string, ExpressionValue>, scopeTemplate?: (string | null)[] | undefined): {
    $row?: ExpressionValue;
    $values: Record<string, ExpressionValue>;
    $results: Record<string, ExpressionValue>;
};
/** 引擎只缓存源码分析，实时读取调用方数据；列头查询不执行依赖当前行的条件。 */
declare function createFieldStateEvaluator(context: ExpressionContext): (value: StateValue, values: Record<string, ExpressionValue>, column?: boolean) => {
    value: boolean;
    diagnostics: ExpressionDiagnostic[];
};

/** 编辑与执行共享变量结构，避免界面可选的变量在运行时失效。 */
declare function createActionExpressionContext(context: Pick<ActionValidationContext, 'schema' | 'fields' | 'node' | 'source' | 'resultVariables'> & {
    expressionFunctions?: readonly ExpressionFunctionDefinition[];
}): ExpressionContext;

/** 动态值与状态共享变量作用域，但允许返回字段值而非只返回布尔值。 */
declare function createDynamicValueContext(options: {
    expressionFunctions?: readonly ExpressionFunctionDefinition[];
    actions?: readonly ActionDefinition[];
    schema: FormSchema;
    fields: readonly FieldDefinition[];
    node: FieldNode;
}): {
    variables: readonly ExpressionVariableDefinition[];
    functions: readonly ExpressionFunctionDefinition[];
};
declare function fieldValueType(field: FieldNode, definition?: FieldDefinition): FieldValueType;
/** 赋值动作与动态值使用相同的基础类型及字段结构约束。 */
declare function isFieldValueValid(value: unknown, field: FieldNode, definition?: FieldDefinition): boolean;

/** 从同一份固定原因表解析翻译键，保留公共诊断结构。 */
declare function getExpressionSyntaxReason(message: ExpressionDiagnostic['message']): {
    key: "missing";
    token: string;
} | {
    key: "tooLong" | "tooComplex" | "unclosedComment" | "stringNewline" | "unicodeEscape" | "stringEscape" | "unclosedTemplate" | "unclosedString" | "unsupportedCharacter" | "tooDeep" | "invalidBinding" | "duplicateBinding" | "constBranch" | "unsupportedStatement" | "arrowLineBreak" | "duplicateParameter" | "invalidNumber" | "unsupportedSyntax" | "expressionRequired" | "objectKey" | "propertyName" | "exponentParentheses" | "mixedNullish" | "extraContent" | "forbiddenProperty" | "notCallable" | "allowedFunctions" | "unsupportedCall" | "allowedMethods" | "callbackUnsupported" | "callbackRequired" | "arrowMustCall" | "spreadUnsupported" | "lazySpread";
    token?: undefined;
} | undefined;

export { collectActionResultNames, copyExpressionValue, createActionExpressionContext, createDynamicValueContext, createFieldStateEvaluator, createFieldStateExpressionContext, createResultExpressionVariable, expressionSizeLimit, fieldRequiredCondition, fieldStateExpressionValues, fieldValueType, formResultNames, getExpressionSyntaxReason, isFieldValueValid, normalizeFieldState, staticFieldState };
