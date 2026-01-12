import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Line } from '@react-three/drei';
import { getTrace } from '../../utils/traceMath';

const mapTo3D = (u, v, plane, k) => {
    if (plane === 'Z') return new THREE.Vector3(u, v, k);
    if (plane === 'Y') return new THREE.Vector3(u, k, v);
    return new THREE.Vector3(k, u, v); // X plane
};

const TracePlane = ({ plane, k }) => {
    let rot = [0, 0, 0];
    if (plane === 'Y') rot = [-Math.PI / 2, 0, 0];
    if (plane === 'X') rot = [0, Math.PI / 2, 0];

    return (
        <group position={[
            plane === 'X' ? k : 0,
            plane === 'Y' ? k : 0,
            plane === 'Z' ? k : 0
        ]} rotation={rot}>
            <mesh>
                <planeGeometry args={[10, 10]} />
                <meshBasicMaterial
                    color="#00A4B5"
                    transparent
                    opacity={0.1}
                    side={THREE.DoubleSide}
                    depthWrite={false}
                />
            </mesh>
            <lineSegments>
                <edgesGeometry args={[new THREE.PlaneGeometry(10, 10)]} />
                <lineBasicMaterial color="#00A4B5" opacity={0.3} transparent />
            </lineSegments>
        </group>
    );
};

const Trace3D = ({ quadricId, params, plane, k }) => {
    const segments = useMemo(() => {
        const data = getTrace(quadricId, params, plane, k);
        if (!data || data.type === 'none') return [];
        if (data.type === 'point') return [];

        const segs = [];
        const createSeg = () => []; // Array of Vectors

        if (data.type === 'ellipse') {
            const pts = createSeg();
            const { rx, ry } = data;
            for (let i = 0; i <= 64; i++) {
                const theta = (i / 64) * Math.PI * 2;
                const u = rx * Math.cos(theta);
                const v = ry * Math.sin(theta);
                pts.push(mapTo3D(u, v, plane, k));
            }
            segs.push(pts);
        } else if (data.type === 'hyperbola') {
            const { rx, ry, direction } = data;
            const limit = 2.5;
            // Branch 1 (+)
            let pts = createSeg();
            for (let t = -limit; t <= limit; t += 0.1) {
                let u, v;
                if (direction === 'horizontal') { u = rx * Math.cosh(t); v = ry * Math.sinh(t); }
                else { u = rx * Math.sinh(t); v = ry * Math.cosh(t); }
                pts.push(mapTo3D(u, v, plane, k));
            }
            segs.push(pts);

            // Branch 2 (-)
            pts = createSeg();
            for (let t = -limit; t <= limit; t += 0.1) {
                let u, v;
                if (direction === 'horizontal') { u = -rx * Math.cosh(t); v = ry * Math.sinh(t); }
                else { u = rx * Math.sinh(t); v = -ry * Math.cosh(t); }
                pts.push(mapTo3D(u, v, plane, k));
            }
            segs.push(pts);

        } else if (data.type === 'parabola') {
            const { coeff, offset } = data;
            const pts = createSeg();
            for (let u = -5; u <= 5; u += 0.2) {
                const v = coeff * u * u + offset;
                pts.push(mapTo3D(u, v, plane, k));
            }
            segs.push(pts);
        } else if (data.type === 'lines') {
            const { slope } = data;
            const d = 10;
            // Line 1
            const pts1 = [mapTo3D(-d, -slope * d, plane, k), mapTo3D(d, slope * d, plane, k)];
            segs.push(pts1);
            // Line 2
            const pts2 = [mapTo3D(-d, slope * d, plane, k), mapTo3D(d, -slope * d, plane, k)];
            segs.push(pts2);
        }

        return segs;
    }, [quadricId, params, plane, k]);

    return (
        <group>
            {segments.map((pts, i) => (
                <Line
                    key={i}
                    points={pts}
                    color="#FFCE00"
                    lineWidth={3}
                />
            ))}
            <TracePlane plane={plane} k={k} />
        </group>
    );
};

export default Trace3D;
