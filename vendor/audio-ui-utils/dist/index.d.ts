type Circle = Point & {
    r: number;
};
type Size = {
    width: number;
    height: number;
};
type Client = {
    clientX: number;
    clientY: number;
};
declare enum Axis {
    T = 0,
    R = 1,
    B = 2,
    L = 3
}
declare enum Corner {
    TL = 0,
    TR = 1,
    BR = 2,
    BL = 3
}
declare namespace Geom {
    const outerTangentPoints: (a: Circle, b: Circle) => [Point, Point];
}
type Point = {
    x: number;
    y: number;
};
declare namespace Point {
    const zero: () => Point;
    const create: (x: number, y: number) => Point;
    const clone: (point: Point) => Point;
    const floor: (point: Point) => Point;
    const length: (point: Point) => number;
    const distance: (a: Point, b: Point) => number;
    const add: (a: Point, b: Point) => Point;
    const subtract: (a: Point, b: Point) => Point;
    const scaleBy: (point: Point, scale: number) => Point;
    const scaleTo: (point: Point, scale: number) => Point;
    const fromClient: (object: {
        clientX: number;
        clientY: number;
    }) => Point;
}
type Rect = Point & Size;
declare namespace Rect {
    const Empty: Readonly<Rect>;
    const corners: (rectangle: Rect) => Array<Point>;
    const inflate: (rect: Rect, amount: number) => Rect;
    const contains: (outer: Rect, inner: Rect) => boolean;
    const isPointInside: (point: Point, rect: Rect) => boolean;
    const intersect: (a: Rect, b: Rect) => boolean;
    const axis: (rectangle: Rect, axisValue: Axis) => number;
    const corner: (rectangle: Rect, cornerValue: Corner) => Point;
    const center: (rectangle: Rect) => Point;
    const isEmpty: (rectangle: Rect) => boolean;
    const union: (a: Rect, b: Readonly<Rect>) => void;
}
interface AABB {
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
}
declare namespace AABB {
    const width: (aabb: AABB) => number;
    const height: (aabb: AABB) => number;
    const from: (aabb: AABB, that: AABB) => void;
    const extend: (aabb: AABB, offset: number) => void;
    const padding: (aabb: AABB, [top, right, bottom, left]: Readonly<Padding>) => AABB;
    const intersectPoint: (aabb: AABB, point: Point) => boolean;
    const intersectThat: (aabb: AABB, that: AABB) => boolean;
    const center: (aabb: AABB) => Point;
}
type Padding = [number, number, number, number];
declare namespace Padding {
    const Identity: Readonly<Padding>;
}
declare namespace CohenSutherland {
    const intersects: (xMin: number, xMax: number, yMin: number, yMax: number, x0: number, y0: number, x1: number, y1: number) => boolean;
}
interface ValueAxis {
    valueToAxis(value: number): number;
    axisToValue(axis: number): number;
}
declare namespace ValueAxis {
    const Identity: ValueAxis;
    const toClamped: (valueAxis: ValueAxis, min: number, max: number) => ValueAxis;
    const createClamped: (min: number, max: number) => ValueAxis;
}

type int = number;
type unitValue = number;
type Optional<T> = T | undefined;
type Nullable<T> = T | null;
type Maybe<T> = T | undefined | null;
type ValueOrProvider<T> = T | (() => T);
type Procedure<T> = (value: T) => void;
type BiProcedure<T, U> = (a: T, b: U) => void;
type Func<U, T> = (value: U) => T;
type AnyFunc = (...args: any[]) => any;
type AssertType<T> = (value: unknown) => value is T;
type Exec = () => void;
declare const isDefined: <T>(value: Maybe<T>) => value is T;
declare const isUndefined: (value: unknown) => value is undefined;
declare const isNotUndefined: <T>(value: Optional<T>) => value is T;
declare const asDefined: <T>(value: Maybe<T>, fail?: ValueOrProvider<string>) => T;
declare const Unhandled: <R>(empty: never) => R;
declare const panic: (issue?: string | Error | unknown) => never;
declare const getOrProvide: <T>(value: ValueOrProvider<T>) => T;
declare const EmptyExec: Exec;
declare const EmptyProcedure: Procedure<any>;
declare function assertType<T>(_value: unknown): asserts _value is T;

declare const TAU: number;
declare const PI_HALF: number;
declare const PI_QUART: number;
declare const INVERSE_SQRT_2: number;
declare const clamp: (value: number, min: number, max: number) => number;
declare const clampUnit: (value: number) => unitValue;
declare const squashUnit: (value: unitValue, margin: unitValue) => unitValue;
declare const quantizeFloor: (value: number, interval: number) => number;
declare const quantizeCeil: (value: number, interval: number) => number;
declare const quantizeRound: (value: number, interval: number) => number;
declare const linear: (y1: number, y2: number, mu: number) => number;
declare const exponential: (y1: number, y2: number, mu: number) => number;
declare const cosine: (y1: number, y2: number, mu: number) => number;
declare const mod: (value: number, range: number) => number;
declare const fract: (value: number) => number;
declare const nextPowOf2: (n: int) => int;
declare const radToDeg: (rad: number) => number;
declare const degToRad: (deg: number) => number;

export { AABB, type AnyFunc, type AssertType, Axis, type BiProcedure, type Circle, type Client, CohenSutherland, Corner, EmptyExec, EmptyProcedure, type Exec, type Func, Geom, INVERSE_SQRT_2, type Maybe, type Nullable, type Optional, PI_HALF, PI_QUART, Padding, Point, type Procedure, Rect, type Size, TAU, Unhandled, ValueAxis, type ValueOrProvider, asDefined, assertType, clamp, clampUnit, cosine, degToRad, exponential, fract, getOrProvide, type int, isDefined, isNotUndefined, isUndefined, linear, mod, nextPowOf2, panic, quantizeCeil, quantizeFloor, quantizeRound, radToDeg, squashUnit, type unitValue };
