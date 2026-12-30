import { UiLocale, DeepPartial } from '@form-making/ui/provider';
import { LocaleTranslate } from '@form-making/core/internal/locale';

declare const zhCN: {
    field: {
        unregistered: string;
    };
    print: {
        communityUnsupported: string;
        empty: string;
        unsupportedValue: string;
        pagination: string;
        paginationPages: string;
        paginationTotal: string;
        yes: string;
        no: string;
        unavailable: string;
        resourceTimeout: string;
    };
    dialog: {
        invalidTarget: string;
    };
    subForm: {
        recordTitle: string;
        selectAll: string;
        selectRecord: string;
        selected: string;
        copySelected: string;
        removeSelected: string;
        cancel: string;
        invalidStructure: string;
        add: string;
        empty: string;
        record: string;
        operations: string;
        edit: string;
        copy: string;
        remove: string;
        up: string;
        down: string;
        save: string;
        template: string;
        errors: string;
    };
    eventNames: {
        change: string;
        focus: string;
        blur: string;
        click: string;
        open: string;
        confirm: string;
        cancel: string;
        close: string;
    };
    event: {
        moreActions: string;
        executionFailed: string;
        form: string;
        formReady: string;
        formReset: string;
        formChange: string;
        formSubmit: string;
        formValidateFailed: string;
        button: string;
        buttonClick: string;
        actionLabel: string;
        actionId: string;
        invalidParams: string;
        requiredParam: string;
        invalidParam: string;
        unknownAction: string;
        cycle: string;
        targetMissing: string;
        targetUnbound: string;
        executorMissing: string;
        conditionBoolean: string;
        submitReentry: string;
    };
    validation: {
        failed: string;
        executionError: string;
        requiredConditionError: string;
    };
    dataSource: {
        invalidRegistration: string;
        missing: string;
        loading: string;
        loadError: string;
        retry: string;
        loadingValidation: string;
        invalidValue: string;
    };
};
type RendererMessages = typeof zhCN;

interface RendererLocale extends UiLocale {
    /** Renderer 固定界面文案；允许自定义语言只覆盖部分键。 */
    renderer?: DeepPartial<RendererMessages>;
    fallback?: RendererLocale;
}

type RendererMessageKey = Parameters<LocaleTranslate<RendererMessages>>[0];
type RendererTranslate = LocaleTranslate<RendererMessages>;

export type { RendererLocale as R, RendererMessageKey as a, RendererMessages as b, RendererTranslate as c };
