import { z } from 'zod';

/** 任意可序列化 JSON；不接受 undefined、非有限数字或运行时对象。 */
declare const zJsonValue: z.ZodJSONSchema;
type JsonValue = z.infer<typeof zJsonValue>;

export type { JsonValue as J };
