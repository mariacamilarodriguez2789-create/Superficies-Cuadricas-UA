import React from 'react';
import Equation from '../EquationDisplay/Equation';
import TracePanel from '../TraceViewer/TracePanel';
import { getTrace } from '../../utils/traceMath';

const Sidebar = ({
    quadrics,
    selectedId,
    onSelect,
    params,
    onUpdateParams,
    showWireframe,
    onToggleWireframe,
    showTrace,
    onToggleTrace,
    tracePlane,
    setTracePlane,
    traceValue,
    setTraceValue
}) => {
    const selectedQuadric = quadrics.find(q => q.id === selectedId);

    // Calculate trace data using props
    const traceData = showTrace && selectedQuadric
        ? getTrace(selectedId, params, tracePlane, traceValue)
        : null;

    return (
        <aside style={styles.sidebar}>
            <h3 style={styles.title}>Panel de Control</h3>

            {/* Selector */}
            <div style={styles.section}>
                <label style={styles.label}>Tipo de Superficie</label>
                <select
                    value={selectedId}
                    onChange={(e) => onSelect(e.target.value)}
                    style={styles.select}
                >
                    {quadrics.map(q => (
                        <option key={q.id} value={q.id}>{q.name}</option>
                    ))}
                </select>
            </div>

            {/* Info & Equation */}
            {selectedQuadric && (
                <div style={styles.section}>
                    <p style={styles.description}>{selectedQuadric.description}</p>
                    <div style={styles.equationContainer}>
                        <Equation latex={selectedQuadric.latex} />
                    </div>
                </div>
            )}

            {/* Parameters */}
            <div style={styles.section}>
                <h4 style={styles.subtitle}>Parámetros</h4>
                {['a', 'b', 'c'].map(param => (
                    <div key={param} style={styles.controlGroup}>
                        <label style={styles.paramLabel}>{param.toUpperCase()}: {params[param]}</label>
                        <input
                            type="range"
                            min="0.1"
                            max="5"
                            step="0.1"
                            value={params[param]}
                            onChange={(e) => onUpdateParams(param, parseFloat(e.target.value))}
                            style={styles.slider}
                        />
                    </div>
                ))}
            </div>

            {/* Visualization Options */}
            <div style={styles.section}>
                <h4 style={styles.subtitle}>Visualización</h4>
                <div style={styles.controlGroup}>
                    <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                        <input
                            type="checkbox"
                            checked={showWireframe}
                            onChange={(e) => onToggleWireframe(e.target.checked)}
                            style={{ marginRight: '10px' }}
                        />
                        Mostrar Malla (Wireframe)
                    </label>
                </div>
            </div>

            {/* Trace Controls */}
            <div style={styles.section}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <h4 style={{ ...styles.subtitle, marginBottom: 0 }}>Trazas</h4>
                    <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: '0.9rem' }}>
                        <input
                            type="checkbox"
                            checked={showTrace}
                            onChange={(e) => onToggleTrace(e.target.checked)}
                            style={{ marginRight: '5px' }}
                        />
                        Activar
                    </label>
                </div>

                {showTrace && (
                    <div style={{ background: '#eee', padding: '10px', borderRadius: '4px' }}>
                        <div style={styles.controlGroup}>
                            <label style={styles.paramLabel}>Plano de Corte</label>
                            <select
                                value={tracePlane}
                                onChange={(e) => setTracePlane(e.target.value)}
                                style={styles.select}
                            >
                                <option value="Z">Plano XY (Z = k)</option>
                                <option value="Y">Plano XZ (Y = k)</option>
                                <option value="X">Plano YZ (X = k)</option>
                            </select>
                        </div>

                        <div style={styles.controlGroup}>
                            <label style={styles.paramLabel}>Valor k = {traceValue}</label>
                            <input
                                type="range"
                                min="-5"
                                max="5"
                                step="0.1"
                                value={traceValue}
                                onChange={(e) => setTraceValue(parseFloat(e.target.value))}
                                style={styles.slider}
                            />
                        </div>

                        {traceData && traceData.latex && (
                            <div style={{ margin: '10px 0', padding: '5px', background: '#fff', borderRadius: '4px', textAlign: 'center' }}>
                                <Equation latex={traceData.latex} />
                            </div>
                        )}

                        <TracePanel
                            traceData={traceData}
                            axes={{
                                h: tracePlane === 'Z' ? 'x' : (tracePlane === 'Y' ? 'x' : 'y'),
                                v: tracePlane === 'Z' ? 'y' : 'z'
                            }}
                        />
                    </div>
                )}
            </div>

        </aside>
    );
};

const styles = {
    sidebar: {
        width: '450px',
        backgroundColor: 'var(--color-bg-alt)', // Using institutional secondary logic
        padding: '1.5rem',
        boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto'
    },
    title: {
        marginBottom: '1.5rem',
        color: 'var(--color-primary)',
        borderBottom: '2px solid var(--color-cta)',
        paddingBottom: '0.5rem'
    },
    section: {
        marginBottom: '2rem'
    },
    label: {
        display: 'block',
        marginBottom: '0.5rem',
        fontWeight: '600',
        color: 'var(--color-text-sec)'
    },
    select: {
        width: '100%',
        padding: '0.5rem',
        borderRadius: '4px',
        border: '1px solid #ccc',
        fontFamily: 'inherit',
        fontSize: '1rem'
    },
    description: {
        fontSize: '0.9rem',
        fontStyle: 'italic',
        marginBottom: '1rem',
        color: '#555'
    },
    equationContainer: {
        backgroundColor: '#fff',
        padding: '0.5rem',
        borderRadius: '8px',
        textAlign: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    },
    subtitle: {
        fontSize: '1rem',
        marginBottom: '1rem',
        color: 'var(--color-primary)'
    },
    controlGroup: {
        marginBottom: '1rem'
    },
    paramLabel: {
        display: 'block',
        marginBottom: '0.2rem',
        fontSize: '0.9rem'
    },
    slider: {
        width: '100%',
        accentColor: 'var(--color-accent)'
    }
};

export default Sidebar;
