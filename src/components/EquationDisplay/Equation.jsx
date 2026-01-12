import React, { useEffect, useRef } from 'react';
import katex from 'katex';

const Equation = ({ latex }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        if (containerRef.current) {
            katex.render(latex, containerRef.current, {
                throwOnError: false,
                displayMode: true
            });
        }
    }, [latex]);

    return <div ref={containerRef} style={{ fontSize: '1.2rem', margin: '1rem 0', color: 'var(--color-primary)' }} />;
};

export default Equation;
