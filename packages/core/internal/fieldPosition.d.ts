/*! @form-making/core v4.0.0-beta.3 | Apache-2.0 License | https://form.making.link */
import { FieldPositionAnchor, FieldPosition } from '../index.js';
import 'zod';

declare const POSITION_MIN_WIDTH = 50;
declare const POSITION_MIN_HEIGHT = 30;
declare const POSITION_ANCHORS: FieldPositionAnchor[];
interface PositionRect {
    left: number;
    top: number;
    width: number;
    height: number;
}
interface PositionSize {
    width: number;
    height: number;
}
declare function anchorFactors(anchor?: FieldPositionAnchor): [number, number];
declare function resolvePosition(position?: FieldPosition): Required<Omit<FieldPosition, 'height' | 'locked'>> & Pick<FieldPosition, 'height' | 'locked'>;
/** 基点偏移统一在逻辑坐标中计算，不依赖 DOM、缩放或滚动。 */
declare function positionToRect(position: FieldPosition | undefined, parent: PositionSize, naturalHeight: number): PositionRect;
declare function rectToPosition(rect: PositionRect, parent: PositionSize, position?: FieldPosition): FieldPosition;
declare function positionStyle(position?: FieldPosition): Record<string, string | number | undefined>;

export { POSITION_ANCHORS, POSITION_MIN_HEIGHT, POSITION_MIN_WIDTH, anchorFactors, positionStyle, positionToRect, rectToPosition, resolvePosition };
export type { PositionRect, PositionSize };
