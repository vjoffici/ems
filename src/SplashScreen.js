import React, { useEffect } from 'react';

function SplashScreen({ onFinish }) {

  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000); // 3 seconds
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div style={styles.container}>

      {/* Logo */}
      <div style={styles.logoContainer}>
        <img
          src={require('./logo.png')}
          alt="SKCET Logo"
          style={styles.logo}
        />
      </div>

      {/* College Name */}
      <h1 style={styles.collegeName}>SRI KRISHNA</h1>
      <h1 style={styles.collegeName}>INSTITUTIONS</h1>
      <p style={styles.location}>COIMBATORE</p>

      {/* Divider */}
      <div style={styles.divider} />

      {/* App Name */}
      <h2 style={styles.appName}>Smart Energy Monitor</h2>
      <p style={styles.appSubtitle}>Real-time Power Monitoring System</p>

      {/* Loading Bar */}
      <div style={styles.loadingBarBg}>
        <div style={styles.loadingBar} />
      </div>

      {/* Footer */}
      <p style={styles.footer}>Department of EEE</p>

    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#1a237e',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
  },
  logoContainer: {
    backgroundColor: 'white',
    borderRadius: '50%',
    padding: '20px',
    marginBottom: '25px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
  },
  logo: {
    width: '80px',
    height: '80px',
    objectFit: 'contain',
  },
  collegeName: {
    color: '#ffffff',
    fontSize: '24px',
    fontWeight: 'bold',
    margin: '2px 0',
    letterSpacing: '3px',
    textAlign: 'center',
  },
  location: {
    color: '#90caf9',
    fontSize: '14px',
    letterSpacing: '4px',
    margin: '8px 0 20px 0',
  },
  divider: {
    width: '60px',
    height: '3px',
    backgroundColor: '#90caf9',
    margin: '10px 0 20px 0',
    borderRadius: '2px',
  },
  appName: {
    color: '#ffffff',
    fontSize: '20px',
    fontWeight: 'bold',
    margin: '0 0 8px 0',
    textAlign: 'center',
  },
  appSubtitle: {
    color: '#90caf9',
    fontSize: '13px',
    margin: '0 0 40px 0',
    textAlign: 'center',
  },
  loadingBarBg: {
    width: '200px',
    height: '4px',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: '2px',
    overflow: 'hidden',
    marginBottom: '40px',
  },
  loadingBar: {
    height: '100%',
    width: '100%',
    backgroundColor: '#90caf9',
    borderRadius: '2px',
    animation: 'loading 3s linear forwards',
  },
  footer: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: '12px',
    position: 'absolute',
    bottom: '30px',
  },
};

export default SplashScreen;