import React, { useState } from 'react';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Sidebar from './components/Controls/Sidebar';
import Scene from './components/QuadricVisualizer/Scene';
import { quadrics, QUADRIC_TYPES } from './data/quadrics';

function App() {
  const [selectedId, setSelectedId] = useState(QUADRIC_TYPES.ELLIPSOID);
  const [params, setParams] = useState({ a: 1, b: 1, c: 1 });
  const [showWireframe, setShowWireframe] = useState(false);
  const [showTrace, setShowTrace] = useState(false);
  const [tracePlane, setTracePlane] = useState('Z');
  const [traceValue, setTraceValue] = useState(0);

  const handleUpdateParams = (param, value) => {
    setParams(prev => ({ ...prev, [param]: value }));
  };

  const currentQuadric = quadrics.find(q => q.id === selectedId);

  return (
    <div className="layout-container">
      <Header />
      <div className="main-content" style={{ display: 'flex', flexDirection: 'row', flex: 1 }}>
        <Sidebar
          quadrics={quadrics}
          selectedId={selectedId}
          onSelect={setSelectedId}
          params={params}
          onUpdateParams={handleUpdateParams}
          showWireframe={showWireframe}
          onToggleWireframe={setShowWireframe}
          showTrace={showTrace}
          onToggleTrace={setShowTrace}
          tracePlane={tracePlane}
          setTracePlane={setTracePlane}
          traceValue={traceValue}
          setTraceValue={setTraceValue}
        />
        <div style={{ flex: 1, position: 'relative' }}>
          <Scene
            currentQuadric={currentQuadric}
            params={params}
            showWireframe={showWireframe}
            showTrace={showTrace}
            tracePlane={tracePlane}
            traceValue={traceValue}
            traceData={null /* Computed inside Scene or separate component? We can compute in Scene */}
          />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
