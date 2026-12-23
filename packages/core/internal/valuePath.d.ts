/*! @form-making/core v4.0.0-beta.3 | Apache-2.0 License | https://form.making.link */
import { ScriptValuePath } from '../index.js';
import '../types/1eLsH6l8.js';
import 'zod';
import '../types/BfCWZK7u.js';

/** 字符串路径的整数段转为下标，数组路径保留调用方指定的键类型。 */
declare function normalizeValuePath(path: ScriptValuePath | string): ScriptValuePath;
/** 数组遇到非下标路径段时逐项读取，保留数组层级与缺失项的位置。 */
declare function readValueAtPath(root: unknown, inputPath: ScriptValuePath | string): unknown;
/** 按现有数组展开具体写入路径；空数组与稀疏数组的空位不会新增项。 */
declare function resolveValuePaths(root: unknown, inputPath: ScriptValuePath | string): ScriptValuePath[];
/** 控件自动校验和路径写入共用值变化判定。 */
declare function sameFieldValue(previousValue: unknown, value: unknown): boolean;
/** 写入已展开的单个路径，补齐中间对象或数组，并返回实际变化前的值。 */
declare function writeValueAtPath(root: Record<string, unknown>, path: ScriptValuePath, value: unknown): {
    previousValue: unknown;
} | undefined;

export { normalizeValuePath, readValueAtPath, resolveValuePaths, sameFieldValue, writeValueAtPath };
