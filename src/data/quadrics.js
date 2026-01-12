export const QUADRIC_TYPES = {
    ELLIPSOID: 'ellipsoid',
    HYPERBOLOID_ONE: 'hyperboloid_one',
    HYPERBOLOID_TWO: 'hyperboloid_two',
    CONE: 'cone',
    PARABOLOID_ELLIPTIC: 'paraboloid_elliptic',
    PARABOLOID_HYPERBOLIC: 'paraboloid_hyperbolic',
};

export const quadrics = [
    {
        id: QUADRIC_TYPES.ELLIPSOID,
        name: 'Elipsoide',
        latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1',
        description: 'Una superficie curva cerrada tridimensional análoga a una elipse.',
        defaultParams: { a: 1, b: 1, c: 1 },
        generator: (u, v, { a, b, c }, target) => {
            // u: [0, 2PI], v: [0, PI]
            const x = a * Math.sin(v) * Math.cos(u);
            const y = b * Math.sin(v) * Math.sin(u);
            const z = c * Math.cos(v);
            target.set(x, y, z);
        },
        ranges: { u: [0, Math.PI * 2], v: [0, Math.PI] }
    },
    {
        id: QUADRIC_TYPES.HYPERBOLOID_ONE,
        name: 'Hiperboloide de una hoja',
        latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} - \\frac{z^2}{c^2} = 1',
        description: 'Superficie infinita con una sola "hoja" conectada.',
        defaultParams: { a: 1, b: 1, c: 1 },
        generator: (u, v, { a, b, c }, target) => {
            // u: [0, 2PI], v: [-2, 2] (Height factor)
            // Canonical: x = a*cosh(v)*cos(u), y = b*cosh(v)*sin(u), z = c*sinh(v)
            // v represents the "height" parameter here roughly (sinh(v))
            const x = a * Math.cosh(v) * Math.cos(u);
            const y = b * Math.cosh(v) * Math.sin(u);
            const z = c * Math.sinh(v);
            target.set(x, y, z);
        },
        ranges: { u: [0, Math.PI * 2], v: [-2, 2] } // v range limits height
    },
    {
        id: QUADRIC_TYPES.HYPERBOLOID_TWO,
        name: 'Hiperboloide de dos hojas',
        latex: '\\frac{z^2}{c^2} - \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1',
        description: 'Superficie con dos partes desconectadas.',
        defaultParams: { a: 1, b: 1, c: 1 },
        generator: (u, v, { a, b, c }, target) => {
            // u: [0, 2PI], v: [0, 2] (avoid 0? No, v determines z)
            // Top sheet: z = c*cosh(v), x = a*sinh(v)cos(u), y = b*sinh(v)sin(u)
            // We need to handle both sheets. Maybe just render one and mirror? 
            // Or map v differently. 
            // Let's use v from -2 to 2, excluding close to 0 if needed, or sign split.
            // Actually standard parametric:
            // z = c * cosh(v) * sign 

            // Let's create TWO meshes for this? Or strictly map v.
            // Let's do: v in [-2, 2]. if v<0 bottom sheet, v>0 top sheet?
            // but cosh is even. use separate parameter logic or split v.
            // Let's assume v is 'sinh(v_alt)' equivalent?

            // Better Parametrization: 
            // u in [0, 2PI], v in [0, 3] (radius)
            // x = a * sinh(v) * cos(u)
            // y = b * sinh(v) * sin(u)
            // z = c * cosh(v)   (Top half)

            // We'll handle visualizer to render two meshes if needed, or use a trick.
            // Trick: v in [-PI/2, PI/2]?? No.
            // Let's simply render the TOP half for now, or make the generator handle a 'sheet' prop?
            // ParametricGeom usually takes one domain.

            // Let's try to map v from [-2, 2].
            // If v < 0: Bottom sheet.
            // We can use a trick: sign = v < 0 ? -1 : 1
            // v_abs = abs(v) + SMALL_OFFSET to close hole? No hole at tip.
            // z = c * cosh(v) * (v < 0 ? -1 : 1) ??
            // BUT at v=0, z = c or -c. Discontinuity.
            // Parametric geometry hates discontinuities.
            // Let's stick to ONE sheet for the main visualization or use math.sign(v) and accept the jump line (strip).

            const sign = v < 0 ? -1 : 1;
            const v_abs = Math.abs(v);
            const x = a * Math.sinh(v_abs) * Math.cos(u);
            const y = b * Math.sinh(v_abs) * Math.sin(u);
            const z = c * Math.cosh(v_abs) * sign;
            target.set(x, y, z);
        },
        ranges: { u: [0, Math.PI * 2], v: [-2, 2] }
    },
    {
        id: QUADRIC_TYPES.CONE,
        name: 'Cono Elíptico',
        latex: '\\frac{z^2}{c^2} = \\frac{x^2}{a^2} + \\frac{y^2}{b^2}',
        description: 'Superficie cónica que se intersecta en el origen.',
        defaultParams: { a: 1, b: 1, c: 1 },
        generator: (u, v, { a, b, c }, target) => {
            // u: [0, 2PI], v: [-2, 2] (Height)
            // x = a * v * cos(u)
            // y = b * v * sin(u)
            // z = c * v
            // Wait, z/c = v. x/a = v cos u? 
            // (v cos u)^2 + (v sin u)^2 = v^2. z^2/c^2 = v^2. Correct.
            const x = a * v * Math.cos(u);
            const y = b * v * Math.sin(u);
            const z = c * v;
            target.set(x, y, z);
        },
        ranges: { u: [0, Math.PI * 2], v: [-2, 2] }
    },
    {
        id: QUADRIC_TYPES.PARABOLOID_ELLIPTIC,
        name: 'Paraboloide Elíptico',
        latex: '\\frac{z}{c} = \\frac{x^2}{a^2} + \\frac{y^2}{b^2}',
        description: 'Superficie en forma de copa abierta.',
        defaultParams: { a: 1, b: 1, c: 1 },
        generator: (u, v, { a, b, c }, target) => {
            // u: [0, 2PI] (angle), v: [0, 2] (radius)
            // x = a * v * cos(u)
            // y = b * v * sin(u)
            // z = c * v^2
            const x = a * v * Math.cos(u);
            const y = b * v * Math.sin(u);
            const z = c * v * v;
            target.set(x, y, z);
        },
        ranges: { u: [0, Math.PI * 2], v: [0, 3] }
    },
    {
        id: QUADRIC_TYPES.PARABOLOID_HYPERBOLIC,
        name: 'Paraboloide Hiperbólico',
        latex: '\\frac{z}{c} = \\frac{y^2}{b^2} - \\frac{x^2}{a^2}',
        description: 'Conocido como "silla de montar".',
        defaultParams: { a: 1, b: 1, c: 1 },
        generator: (u, v, { a, b, c }, target) => {
            // u: [-2, 2], v: [-2, 2] (We use cartesian grid basically)
            // x = a * u
            // y = b * v
            // z = c * (v^2 - u^2)
            const x = a * u;
            const y = b * v;
            const z = c * (v * v - u * u);
            target.set(x, y, z);
        },
        ranges: { u: [-2, 2], v: [-2, 2] }
    }
];
