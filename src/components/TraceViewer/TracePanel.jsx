import React from 'react';

const TracePanel = ({ traceData, axes }) => {
    const width = 400;
    const height = 300;
    const centerX = width / 2;
    const centerY = height / 2;
    const scalePixels = 30; // 30px per unit

    const { type } = traceData || { type: 'none' };
    let svgContent = null;

    // Grid Lines
    const gridLines = [];
    const step = scalePixels;

    // Vertical lines (expanding from center X)
    for (let x = 0; x <= width / 2; x += step) {
        // Right side
        gridLines.push(<line x1={centerX + x} y1={0} x2={centerX + x} y2={height} stroke="#333" strokeWidth="1" key={`vr${x}`} />);
        // Left side
        if (x !== 0) gridLines.push(<line x1={centerX - x} y1={0} x2={centerX - x} y2={height} stroke="#333" strokeWidth="1" key={`vl${x}`} />);
    }

    // Horizontal lines (expanding from center Y)
    for (let y = 0; y <= height / 2; y += step) {
        // Down
        gridLines.push(<line x1={0} y1={centerY + y} x2={width} y2={centerY + y} stroke="#333" strokeWidth="1" key={`hd${y}`} />);
        // Up
        if (y !== 0) gridLines.push(<line x1={0} y1={centerY - y} x2={width} y2={centerY - y} stroke="#333" strokeWidth="1" key={`hu${y}`} />);
    }

    if (type === 'point') {
        svgContent = <circle cx={centerX} cy={centerY} r={5} fill="var(--color-accent)" stroke="#fff" strokeWidth="2" />;
    } else if (type === 'ellipse') {
        svgContent = (
            <ellipse
                cx={centerX}
                cy={centerY}
                rx={traceData.rx * scalePixels}
                ry={traceData.ry * scalePixels}
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="3"
            />
        );
    } else if (type === 'lines') {
        const slope = traceData.slope;
        const d = 1000;
        svgContent = (
            <>
                <line
                    x1={centerX - d} y1={centerY + d * slope}
                    x2={centerX + d} y2={centerY - d * slope}
                    stroke="var(--color-accent)" strokeWidth="3"
                />
                <line
                    x1={centerX - d} y1={centerY - d * slope}
                    x2={centerX + d} y2={centerY + d * slope}
                    stroke="var(--color-accent)" strokeWidth="3"
                />
            </>
        );
    } else if (type === 'parabola') {
        const points = [];
        const xLimit = (width / 2) / scalePixels + 1;
        for (let x = -xLimit; x <= xLimit; x += 0.1) {
            const y = traceData.coeff * x * x + traceData.offset;
            points.push([x, y]);
        }
        const pathD = points.map((p, i) => {
            const sx = centerX + p[0] * scalePixels;
            const sy = centerY - p[1] * scalePixels;
            return `${i === 0 ? 'M' : 'L'} ${sx} ${sy}`;
        }).join(' ');

        svgContent = <path d={pathD} fill="none" stroke="var(--color-accent)" strokeWidth="3" />;
    } else if (type === 'hyperbola') {
        const { rx, ry, direction } = traceData;
        const generateBranch = (sign) => {
            const pts = [];
            for (let t = -3.5; t <= 3.5; t += 0.1) {
                let x, y;
                if (direction === 'horizontal') {
                    x = sign * rx * Math.cosh(t);
                    y = ry * Math.sinh(t);
                } else {
                    x = rx * Math.sinh(t);
                    y = sign * ry * Math.cosh(t);
                }
                pts.push([x, y]);
            }
            return pts.map((p, i) => {
                const sx = centerX + p[0] * scalePixels;
                const sy = centerY - p[1] * scalePixels;
                return `${i === 0 ? 'M' : 'L'} ${sx} ${sy}`;
            }).join(' ');
        };

        svgContent = (
            <>
                <path d={generateBranch(1)} fill="none" stroke="var(--color-accent)" strokeWidth="3" />
                <path d={generateBranch(-1)} fill="none" stroke="var(--color-accent)" strokeWidth="3" />
            </>
        );
    }

    const hLabel = axes ? axes.h : 'u';
    const vLabel = axes ? axes.v : 'v';

    return (
        <div style={styles.container}>
            <svg width={width} height={height} style={{ background: '#111', borderRadius: '8px', border: '1px solid #333' }}>
                {gridLines}
                <line x1={0} y1={centerY} x2={width} y2={centerY} stroke="#666" strokeWidth="2" />
                <line x1={centerX} y1={0} x2={centerX} y2={height} stroke="#666" strokeWidth="2" />
                {svgContent}

                {/* Axis Labels - Simple Text with Times New Roman Italic */}
                <text
                    x={width - 20}
                    y={centerY - 10}
                    fill="#fff"
                    fontSize="18"
                    fontFamily="Times New Roman, serif"
                    fontStyle="italic"
                    fontWeight="bold"
                >
                    {hLabel}
                </text>
                <text
                    x={centerX + 10}
                    y={20}
                    fill="#fff"
                    fontSize="18"
                    fontFamily="Times New Roman, serif"
                    fontStyle="italic"
                    fontWeight="bold"
                >
                    {vLabel}
                </text>
            </svg>
        </div>
    );
};

const styles = {
    container: {
        marginTop: '1rem',
        display: 'flex',
        justifyContent: 'center'
    }
};

export default TracePanel;
