import React, { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { signOut } from 'firebase/auth';
import { auth, db } from '../firebase';

function DataScreen({ powerhouseId, blockName, onBack }) {

  const [menuOpen, setMenuOpen] = useState(false);
  const [phases, setPhases] = useState({
    phase1: { voltage: null, current: null, power: null },
    phase2: { voltage: null, current: null, power: null },
    phase3: { voltage: null, current: null, power: null },
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    const path = `powerhouse${powerhouseId}/${blockName}`;
    const dataRef = ref(db, path);

    const unsubscribe = onValue(
      dataRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          setPhases({
            phase1: data.phase1 || { voltage: 0, current: 0, power: 0 },
            phase2: data.phase2 || { voltage: 0, current: 0, power: 0 },
            phase3: data.phase3 || { voltage: 0, current: 0, power: 0 },
          });
          setLastUpdated(new Date().toLocaleTimeString());
          setLoading(false);
          setError(null);
        } else {
          setError('No data found for this block');
          setLoading(false);
        }
      },
      (err) => {
        setError('Could not connect to database');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [powerhouseId, blockName]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const getBlockDisplayName = (key) => {
    const names = {
      adminblock: 'Admin Block',
      libraryblock: 'Library Block',
      foodcourt: 'Food Court',
      conventioncenter: 'Convention Center',
    };
    return names[key] || key;
  };

  // ── Single Phase Card ──
  const PhaseCard = ({ title, data, color }) => (
    <div style={{ ...styles.phaseCard, borderTopColor: color }}>

      {/* Phase Title */}
      <p style={{ ...styles.phaseTitle, color: color }}>
        {title}
      </p>

      {/* Voltage Row */}
      <div style={styles.dataRow}>
        <div style={styles.dataLeft}>
          <span style={styles.dataIcon}>⚡</span>
          <span style={styles.dataLabel}>Voltage</span>
        </div>
        <div style={styles.dataRight}>
          <span style={styles.dataValue}>
            {data.voltage !== null ? data.voltage : '--'}
          </span>
          <span style={styles.dataUnit}>V</span>
        </div>
      </div>

      {/* Divider */}
      <div style={styles.rowDivider} />

      {/* Current Row */}
      <div style={styles.dataRow}>
        <div style={styles.dataLeft}>
          <span style={styles.dataIcon}>🔌</span>
          <span style={styles.dataLabel}>Current</span>
        </div>
        <div style={styles.dataRight}>
          <span style={styles.dataValue}>
            {data.current !== null ? data.current : '--'}
          </span>
          <span style={styles.dataUnit}>A</span>
        </div>
      </div>

      {/* Divider */}
      <div style={styles.rowDivider} />

      {/* Power Row */}
      <div style={styles.dataRow}>
        <div style={styles.dataLeft}>
          <span style={styles.dataIcon}>💡</span>
          <span style={styles.dataLabel}>Power</span>
        </div>
        <div style={styles.dataRight}>
          <span style={styles.dataValue}>
            {data.power !== null ? data.power : '--'}
          </span>
          <span style={styles.dataUnit}>KW</span>
        </div>
      </div>

    </div>
  );

  return (
    <div style={styles.container}>

      {/* ── NAVBAR ── */}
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

      {/* ── DROPDOWN ── */}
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

      {/* ── BACK BUTTON ── */}
      <div style={styles.headerRow}>
        <button style={styles.backButton} onClick={onBack}>
          ← Back
        </button>
        <p style={styles.breadcrumb}>
          Powerhouse {powerhouseId}
        </p>
      </div>

      {/* ── BLOCK TITLE ── */}
      <h2 style={styles.blockTitle}>
        {getBlockDisplayName(blockName)}
      </h2>

      {/* ── LIVE INDICATOR ── */}
      {!loading && !error && (
        <div style={styles.liveRow}>
          <span style={styles.liveDot}>●</span>
          <span style={styles.liveText}>Live Data</span>
          {lastUpdated && (
            <span style={styles.lastUpdated}>
              Updated: {lastUpdated}
            </span>
          )}
        </div>
      )}

      {/* ── LOADING ── */}
      {loading && (
        <div style={styles.centerMessage}>
          <p style={styles.loadingText}>
            ⏳ Connecting to sensors...
          </p>
        </div>
      )}

      {/* ── ERROR ── */}
      {!loading && error && (
        <div style={styles.errorCard}>
          <p style={styles.errorIcon}>⚠️</p>
          <p style={styles.errorTitle}>No Data Found</p>
          <p style={styles.errorText}>{error}</p>
        </div>
      )}

      {/* ── 3 PHASE CARDS ── */}
      {!loading && !error && (
        <div style={styles.cardsContainer}>

          <PhaseCard
            title="⚡ Phase 1"
            data={phases.phase1}
            color="#e53935"
          />

          <PhaseCard
            title="⚡ Phase 2"
            data={phases.phase2}
            color="#1e88e5"
          />

          <PhaseCard
            title="⚡ Phase 3"
            data={phases.phase3}
            color="#43a047"
          />

        </div>
      )}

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

  navIcon: { fontSize: '24px' },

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

  // ── Header ──
  headerRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '15px 20px 5px 20px',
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

  breadcrumb: {
    margin: '0',
    fontSize: '13px',
    color: '#888',
  },

  blockTitle: {
    textAlign: 'center',
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#1a237e',
    margin: '5px 0 10px 0',
  },

  // ── Live indicator ──
  liveRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '0 20px 10px 20px',
    gap: '6px',
  },

  liveDot: {
    color: '#43a047',
    fontSize: '14px',
  },

  liveText: {
    color: '#43a047',
    fontSize: '13px',
    fontWeight: 'bold',
    flex: 1,
  },

  lastUpdated: {
    color: '#aaa',
    fontSize: '12px',
  },

  // ── Loading ──
  centerMessage: {
    textAlign: 'center',
    padding: '60px 20px',
  },

  loadingText: {
    fontSize: '16px',
    color: '#666',
  },

  // ── Error ──
  errorCard: {
    backgroundColor: '#fff3f3',
    margin: '20px 15px',
    borderRadius: '10px',
    padding: '25px',
    textAlign: 'center',
    border: '1px solid #ffcdd2',
  },

  errorIcon: { fontSize: '40px', margin: '0 0 10px 0' },

  errorTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#c62828',
    margin: '0 0 8px 0',
  },

  errorText: {
    color: '#e53935',
    margin: '0',
  },

  // ── Phase Cards ──
  cardsContainer: {
    padding: '0 15px 30px 15px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },

  phaseCard: {
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    padding: '15px 20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    borderTop: '4px solid #ccc',
  },

  phaseTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    margin: '0 0 12px 0',
  },

  // ── Data Rows ──
  dataRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 0',
  },

  dataLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },

  dataIcon: { fontSize: '18px' },

  dataLabel: {
    fontSize: '14px',
    color: '#666',
  },

  dataRight: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '4px',
  },

  dataValue: {
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#1a237e',
  },

  dataUnit: {
    fontSize: '13px',
    color: '#888',
  },

  rowDivider: {
    height: '1px',
    backgroundColor: '#f0f0f0',
  },

};

export default DataScreen;