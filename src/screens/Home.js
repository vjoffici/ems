// src/screens/Home.js
// This is the screen after login
// Shows list of Powerhouses to choose from

import React, { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

function Home({ onSelectPowerhouse }) {

  const [menuOpen, setMenuOpen] = useState(false); // controls ☰ menu

  // List of powerhouses — matches your Firebase database
  const powerhouses = [
    { id: 1, label: 'Power house - 1', icon: '🏠' },
    { id: 2, label: 'Power house - 2', icon: '🏢' },
    { id: 3, label: 'Power house - 3', icon: '🏛️' },
  ];

  // Logout function
  const handleLogout = async () => {
    try {
      await signOut(auth);
      // App.js detects logout and shows Login screen automatically
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <div style={styles.container}>

      {/* ── TOP NAVIGATION BAR ── */}
      <div style={styles.navbar}>

        {/* Left side — Logo + Name */}
        <div style={styles.navLeft}>
          <span style={styles.navIcon}>🌿</span>
          <span style={styles.navTitle}>SKCET</span>
        </div>

        {/* Right side — Hamburger menu ☰ */}
        <div
          style={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>

      {/* ── DROPDOWN MENU (shows when ☰ clicked) ── */}
      {menuOpen && (
        <div style={styles.dropdown}>
          <p style={styles.dropdownItem}>👤 Profile</p>
          <p style={styles.dropdownItem}>⚙️ Settings</p>
          <p
            style={{ ...styles.dropdownItem, color: '#e53935' }}
            onClick={handleLogout}
          >
            🚪 Logout
          </p>
        </div>
      )}

      {/* ── COLLEGE IMAGE ── */}
      <div style={styles.imageContainer}>
        <div style={styles.imagePlaceholder}>
          <span style={styles.imageText}>🏫 Sri Krishna College of Engineering</span>
        </div>
      </div>

      {/* ── DIVIDER LINE ── */}
      <div style={styles.divider} />

      {/* ── POWERHOUSE LIST ── */}
      <div style={styles.listContainer}>
        {powerhouses.map((ph) => (
          <div key={ph.id}>

            {/* Each powerhouse row — clickable */}
            <div
              style={styles.listItem}
              onClick={() => onSelectPowerhouse(ph.id)}

              // Hover effect
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e8eaf6'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#ffffff'}
            >
              <span style={styles.listIcon}>{ph.icon}</span>
              <span style={styles.listLabel}>{ph.label}</span>
              <span style={styles.listArrow}>›</span>
            </div>

            {/* Line between each item */}
            <div style={styles.itemDivider} />

          </div>
        ))}
      </div>

    </div>
  );
}

// ============================================
// STYLES
// ============================================
const styles = {

  container: {
    minHeight: '100vh',
    backgroundColor: '#f0f4f8',
    fontFamily: 'Arial, sans-serif',
    position: 'relative',
  },

  // ── Navbar ──
  navbar: {
    backgroundColor: '#ffffff',
    padding: '15px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },

  navLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },

  navIcon: {
    fontSize: '24px',
  },

  navTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1a237e',
    letterSpacing: '2px',
  },

  menuButton: {
    fontSize: '24px',
    cursor: 'pointer',
    color: '#3949ab',
    padding: '5px',
  },

  // ── Dropdown Menu ──
  dropdown: {
    position: 'absolute',
    right: '15px',
    top: '60px',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
    zIndex: 100,
    minWidth: '150px',
    overflow: 'hidden',
  },

  dropdownItem: {
    padding: '12px 20px',
    margin: '0',
    cursor: 'pointer',
    fontSize: '14px',
    color: '#333',
    borderBottom: '1px solid #f0f0f0',
  },

  // ── College Image ──
  imageContainer: {
    padding: '15px',
  },

  imagePlaceholder: {
    backgroundColor: '#c5cae9',
    borderRadius: '10px',
    height: '160px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },

  imageText: {
    color: '#1a237e',
    fontWeight: 'bold',
    fontSize: '14px',
    textAlign: 'center',
    padding: '10px',
  },

  // ── Divider ──
  divider: {
    height: '1px',
    backgroundColor: '#ddd',
    margin: '0 15px 10px 15px',
  },

  // ── Powerhouse List ──
  listContainer: {
    backgroundColor: '#ffffff',
    margin: '0 15px',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },

  listItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '18px 20px',
    cursor: 'pointer',
    backgroundColor: '#ffffff',
    transition: 'background-color 0.2s',
  },

  listIcon: {
    fontSize: '20px',
    marginRight: '15px',
  },

  listLabel: {
    fontSize: '16px',
    color: '#333',
    flex: 1,
    fontWeight: '500',
  },

  listArrow: {
    fontSize: '22px',
    color: '#aaa',
  },

  itemDivider: {
    height: '1px',
    backgroundColor: '#f0f0f0',
    marginLeft: '55px',
  },

};

export default Home;