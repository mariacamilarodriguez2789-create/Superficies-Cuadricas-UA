import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import SurfaceMesh from './SurfaceMesh';
import Trace3D from './Trace3D';
import AxesLabels from './AxesLabels';

const Scene = ({ currentQuadric, params, showWireframe = false, showTrace, tracePlane, traceValue }) => {
    return (
        <div style={{ width: '100%', height: '100%', background: '#F5F5F5' }}>
            <Canvas>
                <PerspectiveCamera makeDefault position={[5, 5, 5]} />
                <OrbitControls enableDamping />

                {/* Lights */}
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />

                {/* Helpers */}
                <gridHelper args={[20, 20, 0x1A2403, 0xcccccc]} />{/* Color primary for center line */}
                <axesHelper args={[5]} />
                <AxesLabels length={5} />

                {/* Surface */}
                {currentQuadric && (
                    <>
                        <SurfaceMesh
                            generator={currentQuadric.generator}
                            params={params}
                            ranges={currentQuadric.ranges}
                            wireframe={showWireframe}
                        />
                        {showTrace && (
                            <Trace3D
                                quadricId={currentQuadric.id}
                                params={params}
                                plane={tracePlane}
                                k={traceValue}
                            />
                        )}
                    </>
                )}
            </Canvas>
        </div>
    );
};

export default Scene;
