import React, { useState } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithCredential
} from 'firebase/auth';
import { auth } from '../firebase';
import { GoogleAuth } from '@codetrix-studio/capacitor-google-auth';
import { Capacitor } from '@capacitor/core';

function Login({ onLogin }) {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  // ── Email/Password Login ──
  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onLogin();
    } catch (err) {
      if (err.code === 'auth/wrong-password') {
        setError('Wrong password!');
      } else if (err.code === 'auth/user-not-found') {
        setError('Email not found!');
      } else if (err.code === 'auth/invalid-email') {
        setError('Invalid email!');
      } else {
        setError('Login failed. Try again!');
      }
    }
    setLoading(false);
  };

  // ── New User Sign Up ──
  const handleSignUp = async () => {
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters!');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      onLogin();
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('Email already registered! Try Login.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Invalid email!');
      } else if (err.code === 'auth/weak-password') {
        setError('Password too weak!');
      } else {
        setError('Sign up failed. Try again!');
      }
    }
    setLoading(false);
  };

  // ── Google Login ──
  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {

      // ── Android APK → Use Capacitor Google Auth ──
      if (Capacitor.isNativePlatform()) {
        await GoogleAuth.initialize({
          clientId: '775343787073-cl4hgeiv8qfurjctd9i8i9va6j0j8tor.apps.googleusercontent.com',
          scopes: ['profile', 'email'],
          grantOfflineAccess: true,
        });
        const googleUser = await GoogleAuth.signIn();
        const credential = GoogleAuthProvider.credential(
          googleUser.authentication.idToken
        );
        await signInWithCredential(auth, credential);

      // ── Web Browser → Use signInWithPopup ──
      } else {
        const { signInWithPopup } = await import('firebase/auth');
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
      }

      onLogin();

    } catch (err) {
      console.error('Google Sign In Error:', err);
      setError('Google Sign In failed: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>

      {/* ── Header ── */}
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <img
            src={require('../logo.png')}
            alt="SKCET Logo"
            style={styles.logoImage}
          />
          <div style={styles.headerText}>
            <h2 style={styles.collegeName}>
              SRI KRISHNA INSTITUTIONS
            </h2>
            <p style={styles.collegeLocation}>COIMBATORE</p>
            <p style={styles.appName}>Smart Energy Monitor</p>
          </div>
        </div>
      </div>

      {/* ── Form Box ── */}
      <div style={styles.formBox}>

        {/* Toggle Login/SignUp */}
        <div style={styles.toggleRow}>
          <button
            style={!isSignUp ? styles.toggleActive : styles.toggleInactive}
            onClick={() => { setIsSignUp(false); setError(''); }}
          >
            Login
          </button>
          <button
            style={isSignUp ? styles.toggleActive : styles.toggleInactive}
            onClick={() => { setIsSignUp(true); setError(''); }}
          >
            Sign Up
          </button>
        </div>

        {/* Email Input */}
        <input
          style={styles.input}
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password Input */}
        <input
          style={styles.input}
          type="password"
          placeholder={isSignUp ? "Password (min 6 characters)" : "Password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && (isSignUp ? handleSignUp() : handleLogin())}
        />

        {/* Error Message */}
        {error && (
          <p style={styles.errorText}>⚠️ {error}</p>
        )}

        {/* Login or Sign Up Button */}
        <button
          style={styles.loginButton}
          onClick={isSignUp ? handleSignUp : handleLogin}
          disabled={loading}
        >
          {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Login'}
        </button>

        {/* Divider */}
        <div style={styles.dividerRow}>
          <div style={styles.dividerLine} />
          <span style={styles.dividerText}>OR</span>
          <div style={styles.dividerLine} />
        </div>

        {/* Google Sign In Button */}
        <button
          style={styles.googleButton}
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          <img
            src="https://www.google.com/favicon.ico"
            alt="Google"
            style={styles.googleIcon}
          />
          Sign in with Google
        </button>

        {/* Switch between Login/SignUp */}
        <p style={styles.switchText}>
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
          <span
            style={styles.switchLink}
            onClick={() => { setIsSignUp(!isSignUp); setError(''); }}
          >
            {isSignUp ? 'Login' : 'Sign Up'}
          </span>
        </p>

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f0f4f8',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
  },
  header: {
    textAlign: 'left',
    marginBottom: '30px',
    width: '100%',
    maxWidth: '380px',
  },
  headerTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  headerText: {
    display: 'flex',
    flexDirection: 'column',
  },
  logoImage: {
    width: '70px',
    height: '70px',
    objectFit: 'contain',
  },
  collegeName: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#1a237e',
    margin: '0',
    letterSpacing: '1px',
  },
  collegeLocation: {
    fontSize: '13px',
    color: '#3949ab',
    margin: '3px 0',
  },
  appName: {
    fontSize: '13px',
    color: '#666',
    margin: '0',
  },
  formBox: {
    backgroundColor: '#ffffff',
    borderRadius: '15px',
    padding: '30px 25px',
    width: '100%',
    maxWidth: '380px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  toggleRow: {
    display: 'flex',
    marginBottom: '20px',
    borderRadius: '8px',
    overflow: 'hidden',
    border: '1px solid #3949ab',
  },
  toggleActive: {
    flex: 1,
    padding: '10px',
    backgroundColor: '#3949ab',
    color: 'white',
    border: 'none',
    fontSize: '15px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  toggleInactive: {
    flex: 1,
    padding: '10px',
    backgroundColor: 'white',
    color: '#3949ab',
    border: 'none',
    fontSize: '15px',
    cursor: 'pointer',
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    marginBottom: '15px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '14px',
    boxSizing: 'border-box',
    outline: 'none',
  },
  errorText: {
    color: '#e53935',
    fontSize: '13px',
    margin: '0 0 12px 0',
    textAlign: 'center',
  },
  loginButton: {
    width: '100%',
    padding: '13px',
    backgroundColor: '#3949ab',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginBottom: '15px',
  },
  dividerRow: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '15px',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    backgroundColor: '#ddd',
  },
  dividerText: {
    margin: '0 10px',
    color: '#999',
    fontSize: '13px',
  },
  googleButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#ffffff',
    color: '#333',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '15px',
    fontWeight: 'bold',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
    marginBottom: '15px',
  },
  googleIcon: {
    width: '20px',
    height: '20px',
  },
  switchText: {
    textAlign: 'center',
    fontSize: '13px',
    color: '#666',
    margin: '0',
  },
  switchLink: {
    color: '#3949ab',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default Login;