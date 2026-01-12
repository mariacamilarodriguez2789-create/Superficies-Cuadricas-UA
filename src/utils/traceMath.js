import { QUADRIC_TYPES } from '../data/quadrics';

// Helper to format float to string nicely
const f = (val) => {
    if (Math.abs(val - Math.round(val)) < 0.001) return Math.round(val).toString();
    return val.toFixed(2);
};

// Helper for latex fraction
const frac = (top, bottom) => `\\frac{${top}}{${bottom}}`;
const sq = (v) => v * v;

export const getTrace = (type, params, plane, k) => {
    const { a, b, c } = params;
    const k2 = k * k;
    const kStr = f(k);
    const k2Str = f(k2);
    const a2Str = f(a * a);
    const b2Str = f(b * b);
    const c2Str = f(c * c);

    let latex = '';
    // Generic axis labels for the cut
    // Z plane: x, y
    // Y plane: x, z
    // X plane: y, z
    const uLabel = plane === 'Z' ? 'x' : (plane === 'Y' ? 'x' : 'y');
    const vLabel = plane === 'Z' ? 'y' : 'z';

    // ELLIPSOID
    if (type === QUADRIC_TYPES.ELLIPSOID) {
        let rhs, divU, divV;
        if (plane === 'Z') {
            rhs = 1 - k2 / (c * c);
            divU = a; divV = b;
            latex = `\\frac{x^2}{${a2Str}} + \\frac{y^2}{${b2Str}} = 1 - \\frac{${k2Str}}{${c2Str}} \\approx ${f(rhs)}`;
        } else if (plane === 'Y') {
            rhs = 1 - k2 / (b * b);
            divU = a; divV = c;
            latex = `\\frac{x^2}{${a2Str}} + \\frac{z^2}{${c2Str}} = 1 - \\frac{${k2Str}}{${b2Str}} \\approx ${f(rhs)}`;
        } else { // X
            rhs = 1 - k2 / (a * a);
            divU = b; divV = c;
            latex = `\\frac{y^2}{${b2Str}} + \\frac{z^2}{${c2Str}} = 1 - \\frac{${k2Str}}{${a2Str}} \\approx ${f(rhs)}`;
        }

        if (rhs < -0.001) return { type: 'none', latex: latex + ' \\quad (Vacio)' };
        if (Math.abs(rhs) < 0.001) return { type: 'point', latex: latex + ' \\quad (Punto)' };
        const scale = Math.sqrt(rhs);
        return { type: 'ellipse', rx: divU * scale, ry: divV * scale, latex };
    }

    // HYPERBOLOID ONE SHEET
    if (type === QUADRIC_TYPES.HYPERBOLOID_ONE) {
        if (plane === 'Z') {
            const rhs = 1 + k2 / (c * c);
            const scale = Math.sqrt(rhs);
            latex = `\\frac{x^2}{${a2Str}} + \\frac{y^2}{${b2Str}} = 1 + \\frac{${k2Str}}{${c2Str}}`; // Ellipse
            return { type: 'ellipse', rx: a * scale, ry: b * scale, latex };
        } else if (plane === 'Y') {
            const rhs = 1 - k2 / (b * b);
            latex = `\\frac{x^2}{${a2Str}} - \\frac{z^2}{${c2Str}} = ${f(rhs)}`;
            if (Math.abs(rhs) < 0.001) return { type: 'lines', slope: c / a, latex: latex + ' (Rectas)' };
            const scale = Math.sqrt(Math.abs(rhs));
            return {
                type: 'hyperbola',
                rx: a * scale,
                ry: c * scale,
                direction: rhs > 0 ? 'horizontal' : 'vertical',
                latex
            };
        } else { // X
            const rhs = 1 - k2 / (a * a);
            latex = `\\frac{y^2}{${b2Str}} - \\frac{z^2}{${c2Str}} = ${f(rhs)}`;
            if (Math.abs(rhs) < 0.001) return { type: 'lines', slope: c / b, latex: latex + ' (Rectas)' };
            const scale = Math.sqrt(Math.abs(rhs));
            return {
                type: 'hyperbola',
                rx: b * scale,
                ry: c * scale,
                direction: rhs > 0 ? 'horizontal' : 'vertical',
                latex
            };
        }
    }

    // HYPERBOLOID TWO SHEETS
    if (type === QUADRIC_TYPES.HYPERBOLOID_TWO) {
        if (plane === 'Z') {
            const rhs = k2 / (c * c) - 1;
            latex = `\\frac{x^2}{${a2Str}} + \\frac{y^2}{${b2Str}} = \\frac{${k2Str}}{${c2Str}} - 1 = ${f(rhs)}`;
            if (rhs < 0) return { type: 'none', latex: latex + ' (Vacio)' };
            if (Math.abs(rhs) < 0.001) return { type: 'point', latex: latex + ' (Punto)' };
            const scale = Math.sqrt(rhs);
            return { type: 'ellipse', rx: a * scale, ry: b * scale, latex };
        } else if (plane === 'X') {
            const rhs = 1 + k2 / (a * a);
            latex = `\\frac{z^2}{${c2Str}} - \\frac{y^2}{${b2Str}} = ${f(rhs)}`;
            const scale = Math.sqrt(rhs);
            return { type: 'hyperbola', rx: b * scale, ry: c * scale, direction: 'vertical', latex };
        } else { // Y
            const rhs = 1 + k2 / (b * b);
            latex = `\\frac{z^2}{${c2Str}} - \\frac{x^2}{${a2Str}} = ${f(rhs)}`;
            const scale = Math.sqrt(rhs);
            return { type: 'hyperbola', rx: a * scale, ry: c * scale, direction: 'vertical', latex };
        }
    }

    // CONE
    if (type === QUADRIC_TYPES.CONE) {
        if (plane === 'Z') {
            latex = `\\frac{x^2}{${a2Str}} + \\frac{y^2}{${b2Str}} = \\frac{${k2Str}}{${c2Str}}`;
            if (Math.abs(k) < 0.001) return { type: 'point', latex: latex + ' (Punto)' };
            const scale = Math.abs(k / c);
            return { type: 'ellipse', rx: a * scale, ry: b * scale, latex };
        } else { // X or Y
            const rhs = k2 / (plane === 'X' ? a * a : b * b);
            const var1 = plane === 'X' ? 'y' : 'x'; // other var
            const param1 = plane === 'X' ? b2Str : a2Str;

            latex = `\\frac{z^2}{${c2Str}} - \\frac{${var1}^2}{${param1}} = ${f(rhs)}`;

            if (Math.abs(rhs) < 0.001) return { type: 'lines', slope: c / (plane === 'X' ? b : a), latex: latex + ' (Rectas)' };
            const scale = Math.sqrt(rhs);
            const otherParam = plane === 'X' ? b : a;
            return { type: 'hyperbola', rx: otherParam * scale, ry: c * scale, direction: 'vertical', latex };
        }
    }

    // PARABOLOID ELLIPTIC
    if (type === QUADRIC_TYPES.PARABOLOID_ELLIPTIC) {
        if (plane === 'Z') {
            const rhs = k / c;
            latex = `\\frac{x^2}{${a2Str}} + \\frac{y^2}{${b2Str}} = ${f(rhs)}`;
            if (rhs < 0) return { type: 'none', latex: latex + ' (Vacio)' };
            if (Math.abs(rhs) < 0.001) return { type: 'point', latex: latex + ' (Punto)' };
            const scale = Math.sqrt(rhs);
            return { type: 'ellipse', rx: a * scale, ry: b * scale, latex };
        } else {
            const otherParam = plane === 'X' ? b : a;
            const kParam = plane === 'X' ? a : b;
            latex = `z = \\frac{${c}}{${f(otherParam * otherParam)}} ${vLabel}^2 + ${f((k * k * c) / (kParam * kParam))}`.replace('x', 'u'); // Simplified
            // Better latex:
            const var1 = plane === 'X' ? 'y' : 'x';
            // z = c * ( ... )
            latex = `z = \\frac{${cStr(c)}}{${f(otherParam * otherParam)}} ${var1}^2 + C`;
            return {
                type: 'parabola',
                coeff: c / (otherParam * otherParam),
                offset: (k * k * c) / (kParam * kParam),
                latex: `z = ${f(c / (otherParam * otherParam))} ${var1}^2 + ${f((k * k * c) / (kParam * kParam))}`
            };
        }
    }

    // PARABOLOID HYPERBOLIC
    if (type === QUADRIC_TYPES.PARABOLOID_HYPERBOLIC) {
        if (plane === 'Z') {
            const rhs = k / c;
            latex = `\\frac{y^2}{${b2Str}} - \\frac{x^2}{${a2Str}} = ${f(rhs)}`;
            if (Math.abs(rhs) < 0.001) return { type: 'lines', slope: b / a, latex: latex + ' (Rectas)' };
            const scale = Math.sqrt(Math.abs(rhs));
            return {
                type: 'hyperbola',
                rx: a * scale,
                ry: b * scale,
                direction: rhs > 0 ? 'vertical' : 'horizontal',
                latex
            };
        } else if (plane === 'X') {
            latex = `z = \\frac{${c}}{${b2Str}} y^2 - ...`;
            return {
                type: 'parabola',
                coeff: c / (b * b),
                offset: -(c * k2) / (a * a),
                latex: `z = ${f(c / (b * b))} y^2 - ${f((c * k2) / (a * a))}`
            };
        } else { // Y
            return {
                type: 'parabola',
                coeff: -c / (a * a),
                offset: (c * k2) / (b * b),
                latex: `z = -${f(c / (a * a))} x^2 + ${f((c * k2) / (b * b))}`
            };
        }
    }

    return { type: 'none', latex: 'N/A' };
};

const cStr = (v) => v.toString();
