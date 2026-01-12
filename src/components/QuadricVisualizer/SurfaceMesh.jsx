import React, { useMemo } from 'react';
import * as THREE from 'three';
import { extend, useThree } from '@react-three/fiber';
import { ParametricGeometry } from 'three-stdlib';
import { DoubleSide } from 'three';

// Register ParametricGeometry
extend({ ParametricGeometry });

const SurfaceMesh = ({ generator, params, ranges, wireframe = false }) => {
    const { u, v } = ranges;
    const slices = 50;
    const stacks = 50;

    // Create the parametric function bound with current params
    const func = useMemo(() => {
        return (u_val, v_val, target) => {
            // Map u_val, v_val (0..1) to actual ranges
            const u_mapped = u[0] + u_val * (u[1] - u[0]);
            const v_mapped = v[0] + v_val * (v[1] - v[0]);
            generator(u_mapped, v_mapped, params, target);
        };
    }, [generator, params, ranges]);

    return (
        <group>
            {/* Base Solid Surface */}
            <mesh>
                <parametricGeometry args={[func, slices, stacks]} />
                <meshStandardMaterial
                    color="#C8FF01" // Verde Institucional
                    side={DoubleSide}
                    roughness={0.4}
                    metalness={0.1}
                    transparent={true}
                    opacity={0.85} // Slightly transparent to look premium
                    polygonOffset={true}
                    polygonOffsetFactor={1}
                    polygonOffsetUnits={1}
                />
            </mesh>

            {/* Aesthetic Wireframe Overlay */}
            {wireframe && (
                <mesh>
                    <parametricGeometry args={[func, slices, stacks]} />
                    <meshBasicMaterial
                        color="#1A2403" // Dark Green/Black contrast
                        wireframe={true}
                        transparent={true}
                        opacity={0.3} // Subtle wireframe
                    />
                </mesh>
            )}
        </group>
    );
};

export default SurfaceMesh;
