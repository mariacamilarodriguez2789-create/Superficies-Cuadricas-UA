import React from 'react';
import { Text } from '@react-three/drei';

const AxesLabels = ({ length = 5 }) => {
    const color = '#333';
    return (
        <group>
            <Text position={[length + 0.5, 0, 0]} color={color} fontSize={0.5} anchorX="center" anchorY="middle">X</Text>
            <Text position={[0, length + 0.5, 0]} color={color} fontSize={0.5} anchorX="center" anchorY="middle">Y</Text>
            <Text position={[0, 0, length + 0.5]} color={color} fontSize={0.5} anchorX="center" anchorY="middle">Z</Text>
        </group>
    );
};

export default AxesLabels;
