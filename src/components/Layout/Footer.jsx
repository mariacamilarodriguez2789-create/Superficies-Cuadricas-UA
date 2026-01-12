import React from 'react';

const Footer = () => {
    return (
        <footer style={styles.footer}>
            <p style={styles.text}>© {new Date().getFullYear()} Universidad de América - Departamento de Matemáticas</p>
        </footer>
    );
};

const styles = {
    footer: {
        backgroundColor: 'var(--color-primary)',
        color: 'rgba(255, 255, 255, 0.7)',
        padding: '1rem',
        textAlign: 'center',
        fontSize: '0.8rem',
        marginTop: 'auto'
    },
    text: {
        margin: 0
    }
};

export default Footer;
