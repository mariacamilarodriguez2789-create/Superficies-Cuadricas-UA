import React from 'react';

const Header = () => {
  return (
    <header style={styles.header}>
      <div style={styles.logoContainer}>
        {/* Placeholder for Logo */}
        <img src="/logo.png" alt="Logo Universidad de América" style={styles.logo} />
        <div style={styles.textContainer}>
          <h1 style={styles.universityName}>Universidad de América</h1>
          <h2 style={styles.appName}>Calculadora de Superficies Cuádricas</h2>
        </div>
      </div>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-white)',
    padding: '1rem 2rem',
    display: 'flex',
    alignItems: 'center',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    zIndex: 10
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  },
  logo: {
    height: '80px',
    width: 'auto',
    objectFit: 'contain'
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'column'
  },
  universityName: {
    fontSize: '1.2rem',
    fontWeight: '700',
    lineHeight: '1.2',
    letterSpacing: '0.5px'
  },
  appName: {
    fontSize: '0.9rem',
    fontWeight: '400',
    opacity: 0.9
  }
};

export default Header;
