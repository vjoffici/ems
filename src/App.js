// src/App.js
import React, { useState, useEffect } from 'react';
import SplashScreen from './SplashScreen';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';

import Login from './screens/Login';
import Home from './screens/Home';
import Blocks from './screens/Blocks';
import DataScreen from './screens/DataScreen';

function App() {

  const [user, setUser]                           = useState(null);
  const [screen, setScreen]                       = useState('login');
  const [selectedPowerhouse, setSelectedPowerhouse] = useState(null);
  const [selectedBlock, setSelectedBlock]         = useState(null);
  const [loading, setLoading]                     = useState(true);
  const [showSplash, setShowSplash] = useState(true);
  const [darkMode, setDarkMode]                   = useState(false); // ← GLOBAL!

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setScreen('home');
      } else {
        setUser(null);
        setScreen('login');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

 if (showSplash) {
  return <SplashScreen onFinish={() => setShowSplash(false)} />;
}

if (loading) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontSize: '18px',
      backgroundColor: darkMode ? '#121212' : '#f0f4f8',
      color: darkMode ? '#ffffff' : '#333333',
    }}>
      Loading...
    </div>
  );
}

  if (screen === 'login') {
    return <Login onLoginSuccess={() => setScreen('home')} />;
  }

  if (screen === 'home') {
    return (
      <Home
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onSelectPowerhouse={(id) => {
          setSelectedPowerhouse(id);
          setScreen('blocks');
        }}
      />
    );
  }

  if (screen === 'blocks') {
    return (
      <Blocks
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        powerhouseId={selectedPowerhouse}
        onSelectBlock={(block) => {
          setSelectedBlock(block);
          setScreen('data');
        }}
        onBack={() => setScreen('home')}
      />
    );
  }

  if (screen === 'data') {
    return (
      <DataScreen
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        powerhouseId={selectedPowerhouse}
        blockName={selectedBlock}
        onBack={() => setScreen('blocks')}
      />
    );
  }
}

export default App;