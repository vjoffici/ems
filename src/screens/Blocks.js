// src/screens/Blocks.js
// Shows the list of blocks inside a selected Powerhouse
// User taps a block → goes to live data screen

import React, { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

function Blocks({ powerhouseId, onSelectBlock, onBack }) {

  const [menuOpen, setMenuOpen] = useState(false);

  // ── BLOCKS LIST ──
  // These are the blocks inside each powerhouse
  // Key must EXACTLY match your Firebase database key!
  // Firebase: powerhouse1 → adminblock
  //                       → libraryblock
  //                       → foodcourt
  //                       → conventioncenter

  const blocks = [
    {
      key: 'adminblock',        // ← must match Firebase key exactly
      label: 'Admin block',     // ← what shows on screen
      icon: '🏛️'
    },
    {
      key: 'libraryblock',
      label: 'Library block',
      icon: '📚'
    },
    {
      key: 'foodcourt',
      label: 'Food court',
      icon: '🍽️'
    },
    {
      key: 'conventioncenter',
      label: 'Convention center',
      icon: '🎪'
    },
  ];

  // Logout function
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <div style={styles.container}>

      {/* ── TOP NAVIGATION BAR ── */}
      <div style={styles.navbar}>
        <div style={styles.navLeft}>
          <span style={styles.navIcon}>🌿</span>
          <span style={styles.navTitle}>SKCET</span>
        </div>
        <div
          style={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>

      {/* ── DROPDOWN MENU ── */}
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

      {/* ── BACK BUTTON + POWERHOUSE TITLE ── */}
      <div style={styles.headerRow}>
        <button style={styles.backButton} onClick={onBack}>
          ← Back
        </button>
        <h2 style={styles.pageTitle}>
          Power house - {powerhouseId}
        </h2>
      </div>

      {/* ── BLOCKS LIST ── */}
      <div style={styles.listContainer}>
        {blocks.map((block, index) => (
          <div key={block.key}>

            {/* Each block row — clickable */}
            <div
              style={styles.listItem}
              onClick={() => onSelectBlock(block.key)}
              onMouseEnter={e =>
                e.currentTarget.style.backgroundColor = '#e8eaf6'
              }
              onMouseLeave={e =>
                e.currentTarget.style.backgroundColor = '#ffffff'
              }
            >
              {/* Left icon */}
              <span style={styles.listIcon}>{block.icon}</span>

              {/* Block name */}
              <span style={styles.listLabel}>{block.label}</span>

              {/* Right arrow */}
              <span style={styles.listArrow}>›</span>
            </div>

            {/* Divider line between items */}
            {index < blocks.length - 1 && (
              <div style={styles.itemDivider} />
            )}

          </div>
        ))}
      </div>

      {/* ── POWERHOUSE INFO CARD ── */}
      <div style={styles.infoCard}>
        <p style={styles.infoText}>
          📍 Monitoring <strong>{blocks.length} blocks</strong> in
          Power house {powerhouseId}
        </p>
        <p style={styles.infoSubText}>
          Tap any block to view live Voltage, Current and Power
        </p>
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

  // ── Dropdown ──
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

  // ── Header Row (Back + Title) ──
  headerRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '15px 20px',
    gap: '15px',
  },

  backButton: {
    backgroundColor: '#3949ab',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    padding: '8px 15px',
    fontSize: '14px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },

  pageTitle: {
    margin: '0',
    fontSize: '18px',
    color: '#1a237e',
    fontWeight: 'bold',
  },

  // ── Blocks List ──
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
    fontSize: '22px',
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
    marginLeft: '57px',
  },

  // ── Info Card at bottom ──
  infoCard: {
    backgroundColor: '#e8eaf6',
    margin: '20px 15px',
    borderRadius: '10px',
    padding: '15px 20px',
    borderLeft: '4px solid #3949ab',
  },

  infoText: {
    margin: '0 0 5px 0',
    fontSize: '14px',
    color: '#1a237e',
  },

  infoSubText: {
    margin: '0',
    fontSize: '12px',
    color: '#3949ab',
  },

};

export default Blocks;