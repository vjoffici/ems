// src/App.js
// This is the MAIN file — controls which screen shows

import React, { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';

// Import all screens
import Login from './screens/Login';
import Home from './screens/Home';
import Blocks from './screens/Blocks';
import DataScreen from './screens/DataScreen';

function App() {

  // These track WHERE the user is in the app
  const [user, setUser] = useState(null);         // is user logged in?
  const [screen, setScreen] = useState('login');  // which screen to show?
  const [selectedPowerhouse, setSelectedPowerhouse] = useState(null);
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [loading, setLoading] = useState(true);   // checking login status

  // This runs when app starts
  // It checks if user is already logged in (remembered by Firebase)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        // User is logged in → go to Home screen
        setUser(currentUser);
        setScreen('home');
      } else {
        // No user logged in → show Login screen
        setUser(null);
        setScreen('login');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Show a loading message while checking login
  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px'
      }}>
        Loading...
      </div>
    );
  }

  // NAVIGATION LOGIC — decides which screen to show
  if (screen === 'login') {
    return (
      <Login onLoginSuccess={() => setScreen('home')} />
    );
  }

  if (screen === 'home') {
    return (
      <Home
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
        powerhouseId={selectedPowerhouse}
        blockName={selectedBlock}
        onBack={() => setScreen('blocks')}
      />
    );
  }
}

export default App;

