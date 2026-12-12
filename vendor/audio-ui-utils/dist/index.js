// src/math.ts
var TAU = Math.PI * 2;
var PI_HALF = Math.PI / 2;
var PI_QUART = Math.PI / 4;
var INVERSE_SQRT_2 = 1 / Math.sqrt(2);
var clamp = (value, min, max) => Math.max(min, Math.min(value, max));
var clampUnit = (value) => Math.max(0, Math.min(value, 1));
var squashUnit = (value, margin) => margin + (1 - 2 * margin) * Math.max(0, Math.min(value, 1));
var quantizeFloor = (value, interval) => Math.floor(value / interval) * interval;
var quantizeCeil = (value, interval) => Math.ceil(value / interval) * interval;
var quantizeRound = (value, interval) => Math.round(value / interval) * interval;
var linear = (y1, y2, mu) => y1 + (y2 - y1) * mu;
var exponential = (y1, y2, mu) => y1 * (y2 / y1) ** mu;
var cosine = (y1, y2, mu) => {
  const mu2 = (1 - Math.cos(mu * Math.PI)) * 0.5;
  return y1 * (1 - mu2) + y2 * mu2;
};
var mod = (value, range) => fract(value / range) * range;
var fract = (value) => value - Math.floor(value);
var nextPowOf2 = (n) => 2 ** Math.ceil(Math.log(n) / Math.log(2));
var radToDeg = (rad) => rad * 180 / Math.PI;
var degToRad = (deg) => deg / 180 * Math.PI;

// src/std.ts
var isDefined = (value) => value !== void 0 && value !== null;
var isUndefined = (value) => value === void 0;
var isNotUndefined = (value) => value !== void 0;
var asDefined = (value, fail = "asDefined failed") => value === null || value === void 0 ? panic(getOrProvide(fail)) : value;
var Unhandled = (empty) => {
  throw new Error(`Unhandled ${empty}`);
};
var panic = (issue) => {
  throw typeof issue === "string" ? new Error(issue) : issue;
};
var getOrProvide = (value) => value instanceof Function ? value() : value;
var EmptyExec = () => {
};
var EmptyProcedure = (_) => {
};
function assertType(_value) {
}

// src/geom.ts
var Axis = /* @__PURE__ */ ((Axis2) => {
  Axis2[Axis2["T"] = 0] = "T";
  Axis2[Axis2["R"] = 1] = "R";
  Axis2[Axis2["B"] = 2] = "B";
  Axis2[Axis2["L"] = 3] = "L";
  return Axis2;
})(Axis || {});
var Corner = /* @__PURE__ */ ((Corner2) => {
  Corner2[Corner2["TL"] = 0] = "TL";
  Corner2[Corner2["TR"] = 1] = "TR";
  Corner2[Corner2["BR"] = 2] = "BR";
  Corner2[Corner2["BL"] = 3] = "BL";
  return Corner2;
})(Corner || {});
var Geom;
((Geom2) => {
  Geom2.outerTangentPoints = (a, b) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const angle = Math.atan2(dy, dx) + Math.acos((a.r - b.r) / Math.sqrt(dx * dx + dy * dy));
    const cs = Math.cos(angle);
    const sn = Math.sin(angle);
    return [
      { x: a.x + a.r * cs, y: a.y + a.r * sn },
      { x: b.x + b.r * cs, y: b.y + b.r * sn }
    ];
  };
})(Geom || (Geom = {}));
var Point;
((Point2) => {
  Point2.zero = () => ({ x: 0, y: 0 });
  Point2.create = (x, y) => ({ x, y });
  Point2.clone = (point) => ({ ...point });
  Point2.floor = (point) => ({
    x: Math.floor(point.x),
    y: Math.floor(point.y)
  });
  Point2.length = (point) => Math.sqrt(point.x * point.x + point.y * point.y);
  Point2.distance = (a, b) => Math.sqrt((b.x - a.x) ** 2 + (b.y - a.y) ** 2);
  Point2.add = (a, b) => ({
    x: a.x + b.x,
    y: a.y + b.y
  });
  Point2.subtract = (a, b) => ({
    x: a.x - b.x,
    y: a.y - b.y
  });
  Point2.scaleBy = (point, scale) => ({
    x: point.x * scale,
    y: point.y * scale
  });
  Point2.scaleTo = (point, scale) => {
    const multiplier = scale / (0, Point2.length)(point);
    return { x: point.x * multiplier, y: point.y * multiplier };
  };
  Point2.fromClient = (object) => ({
    x: object.clientX,
    y: object.clientY
  });
})(Point || (Point = {}));
var Rect;
((Rect2) => {
  Rect2.Empty = Object.freeze({
    x: 0,
    y: 0,
    width: 0,
    height: 0
  });
  Rect2.corners = (rectangle) => {
    const x0 = rectangle.x;
    const y0 = rectangle.y;
    const x1 = x0 + rectangle.width;
    const y1 = y0 + rectangle.height;
    return [
      { x: x0, y: y0 },
      { x: x1, y: y0 },
      { x: x1, y: y1 },
      { x: x0, y: y1 }
    ];
  };
  Rect2.inflate = (rect, amount) => ({
    x: rect.x - amount,
    y: rect.y - amount,
    width: rect.width + amount * 2,
    height: rect.height + amount * 2
  });
  Rect2.contains = (outer, inner) => {
    const topLeftInside = inner.x >= outer.x && inner.y >= outer.y;
    const bottomRightInside = inner.x + inner.width <= outer.x + outer.width && inner.y + inner.height <= outer.y + outer.height;
    return topLeftInside && bottomRightInside;
  };
  Rect2.isPointInside = (point, rect) => point.x >= rect.x && point.x <= rect.x + rect.width && point.y >= rect.y && point.y <= rect.y + rect.height;
  Rect2.intersect = (a, b) => {
    const xMin = Math.max(a.x, b.x);
    const xMax = Math.min(a.x + a.width, b.x + b.width);
    const yMax = Math.min(a.y + a.height, b.y + b.height);
    const yMin = Math.max(a.y, b.y);
    return xMax > xMin && yMax > yMin;
  };
  Rect2.axis = (rectangle, axisValue) => {
    switch (axisValue) {
      case 0 /* T */:
        return rectangle.y;
      case 1 /* R */:
        return rectangle.x + rectangle.width;
      case 2 /* B */:
        return rectangle.y + rectangle.height;
      case 3 /* L */:
        return rectangle.x;
      default:
        return Unhandled(axisValue);
    }
  };
  Rect2.corner = (rectangle, cornerValue) => {
    switch (cornerValue) {
      case 0 /* TL */:
        return { x: rectangle.x, y: rectangle.y };
      case 1 /* TR */:
        return { x: rectangle.x + rectangle.width, y: rectangle.y };
      case 2 /* BR */:
        return {
          x: rectangle.x + rectangle.width,
          y: rectangle.y + rectangle.height
        };
      case 3 /* BL */:
        return { x: rectangle.x, y: rectangle.y + rectangle.height };
      default:
        return Unhandled(cornerValue);
    }
  };
  Rect2.center = (rectangle) => ({
    x: rectangle.x + rectangle.width * 0.5,
    y: rectangle.y + rectangle.height * 0.5
  });
  Rect2.isEmpty = (rectangle) => rectangle.width === 0 || rectangle.height === 0;
  Rect2.union = (a, b) => {
    if (Rect2.isEmpty(a)) {
      if (!Rect2.isEmpty(b)) {
        a.x = b.x;
        a.y = b.y;
        a.width = b.width;
        a.height = b.height;
      }
    } else if (!Rect2.isEmpty(b)) {
      const bx = b.x;
      const by = b.y;
      const ux = Math.min(a.x, bx);
      const uy = Math.min(a.y, by);
      a.width = Math.max(a.x + a.width, bx + b.width) - ux;
      a.height = Math.max(a.y + a.height, by + b.height) - uy;
      a.x = ux;
      a.y = uy;
    }
  };
})(Rect || (Rect = {}));
var AABB;
((AABB2) => {
  AABB2.width = (aabb) => aabb.xMax - aabb.xMin;
  AABB2.height = (aabb) => aabb.yMax - aabb.yMin;
  AABB2.from = (aabb, that) => {
    aabb.xMin = that.xMin;
    aabb.xMax = that.xMax;
    aabb.yMin = that.yMin;
    aabb.yMax = that.yMax;
  };
  AABB2.extend = (aabb, offset) => {
    aabb.xMin -= offset;
    aabb.yMin -= offset;
    aabb.xMax += offset;
    aabb.yMax += offset;
  };
  AABB2.padding = (aabb, [top, right, bottom, left]) => {
    aabb.xMin += left;
    aabb.yMin += top;
    aabb.xMax -= right;
    aabb.yMax -= bottom;
    return aabb;
  };
  AABB2.intersectPoint = (aabb, point) => aabb.xMin <= point.x && point.x < aabb.xMax && aabb.yMin <= point.y && point.y < aabb.yMax;
  AABB2.intersectThat = (aabb, that) => that.xMin < aabb.xMax && that.xMax > aabb.xMin && that.yMin < aabb.yMax && that.yMax > aabb.yMin;
  AABB2.center = (aabb) => ({
    x: (aabb.xMin + aabb.xMax) * 0.5,
    y: (aabb.yMin + aabb.yMax) * 0.5
  });
})(AABB || (AABB = {}));
var Padding;
((Padding2) => {
  Padding2.Identity = Object.freeze([
    0,
    0,
    0,
    0
  ]);
})(Padding || (Padding = {}));
var CohenSutherland;
((CohenSutherland2) => {
  CohenSutherland2.intersects = (xMin, xMax, yMin, yMax, x0, y0, x1, y1) => {
    const c0 = code(xMin, xMax, yMin, yMax, x0, y0);
    const c1 = code(xMin, xMax, yMin, yMax, x1, y1);
    if ((c0 | c1) === 0) {
      return false;
    }
    if ((c0 & c1) !== 0) {
      return false;
    }
    const s = sign(x0, y0, x1, y1, xMin, yMin);
    return s !== sign(x0, y0, x1, y1, xMax, yMin) || s !== sign(x0, y0, x1, y1, xMax, yMax) || s !== sign(x0, y0, x1, y1, xMin, yMax);
  };
  const code = (xMin, xMax, yMin, yMax, x, y) => {
    let codeValue = 0;
    if (x <= xMin) {
      codeValue |= 1;
    } else if (x >= xMax) {
      codeValue |= 2;
    }
    if (y <= yMin) {
      codeValue |= 8;
    } else if (y >= yMax) {
      codeValue |= 4;
    }
    return codeValue;
  };
  const sign = (x0, y0, x1, y1, x2, y2) => (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0) >= 0;
})(CohenSutherland || (CohenSutherland = {}));
var ValueAxis;
((ValueAxis2) => {
  ValueAxis2.Identity = {
    valueToAxis: (value) => value,
    axisToValue: (axis) => axis
  };
  ValueAxis2.toClamped = (valueAxis, min, max) => ({
    valueToAxis: (value) => valueAxis.valueToAxis(clamp(value, min, max)),
    axisToValue: (axis) => clamp(valueAxis.axisToValue(axis), min, max)
  });
  ValueAxis2.createClamped = (min, max) => ({
    valueToAxis: (value) => clamp(value, min, max),
    axisToValue: (axis) => clamp(axis, min, max)
  });
})(ValueAxis || (ValueAxis = {}));
export {
  AABB,
  Axis,
  CohenSutherland,
  Corner,
  EmptyExec,
  EmptyProcedure,
  Geom,
  INVERSE_SQRT_2,
  PI_HALF,
  PI_QUART,
  Padding,
  Point,
  Rect,
  TAU,
  Unhandled,
  ValueAxis,
  asDefined,
  assertType,
  clamp,
  clampUnit,
  cosine,
  degToRad,
  exponential,
  fract,
  getOrProvide,
  isDefined,
  isNotUndefined,
  isUndefined,
  linear,
  mod,
  nextPowOf2,
  panic,
  quantizeCeil,
  quantizeFloor,
  quantizeRound,
  radToDeg,
  squashUnit
};
//# sourceMappingURL=index.js.map