/*! @form-making/core v4.0.0-beta.3 | Apache-2.0 License | https://form.making.link */
import { FieldDefinition } from '../index.js';
import '../types/1eLsH6l8.js';
import 'zod';
import 'csstype';
import '../types/BfCWZK7u.js';

interface LocaleMessageDictionary {
    readonly [key: string]: string | LocaleMessageDictionary;
}
type LocaleMessageParams = Record<string, string | number>;
type DeepPartialMessages<Messages> = {
    readonly [Key in keyof Messages]?: Messages[Key] extends string ? string : Messages[Key] extends object ? DeepPartialMessages<Messages[Key]> : never;
};
type PreviousDepth = [never, 0, 1, 2, 3, 4, 5, 6];
type MessagePath<Messages extends object, Depth extends number = 6> = {
    [Key in Extract<keyof Messages, string>]: Messages[Key] extends string ? Key : Messages[Key] extends object ? Depth extends 0 ? never : `${Key}.${MessagePath<Messages[Key], PreviousDepth[Depth]>}` : never;
}[Extract<keyof Messages, string>];
type PrefixPath<Messages extends object, Depth extends number = 6> = {
    [Key in Extract<keyof Messages, string>]: Messages[Key] extends object ? Key | (Depth extends 0 ? never : `${Key}.${PrefixPath<Messages[Key], PreviousDepth[Depth]>}`) : never;
}[Extract<keyof Messages, string>];
type MessagesAtPath<Messages, Path extends string> = Path extends `${infer Head}.${infer Tail}` ? Head extends keyof Messages ? MessagesAtPath<Messages[Head], Tail> : never : Path extends keyof Messages ? Messages[Path] : never;
type LocaleTranslate<Messages extends object> = (key: MessagePath<Messages>, params?: LocaleMessageParams) => string;
interface LocaleMessageSource<Messages extends object = LocaleMessageDictionary> {
    code: string;
    messages?: DeepPartialMessages<Messages>;
}
interface LocaleResolver {
    sourcesFor: (managerId: string) => LocaleMessageSource[];
}
declare function createLocales<Messages extends object>(config: {
    defaultLocale: string;
    messages: Record<string, DeepPartialMessages<Messages>>;
}): {
    id: string;
    translate: (sources: LocaleMessageSource<Messages>[], key: MessagePath<Messages>, params?: LocaleMessageParams) => string;
    scope: <Prefix extends PrefixPath<Messages>>(prefix: Prefix) => {
        t: (key: MessagesAtPath<Messages, Prefix> extends object ? MessagePath<MessagesAtPath<Messages, Prefix>, 6> : never, params?: LocaleMessageParams) => string;
    };
    t: LocaleTranslate<Messages>;
};
declare function resolveLocaleValue<Value>(value: Value, resolver: LocaleResolver): Value;
declare function resolveFieldDefinition(field: FieldDefinition, resolver: LocaleResolver): FieldDefinition;

export { createLocales, resolveFieldDefinition, resolveLocaleValue };
export type { DeepPartialMessages, LocaleMessageDictionary, LocaleMessageParams, LocaleMessageSource, LocaleResolver, LocaleTranslate };
