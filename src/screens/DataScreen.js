import React, { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { signOut } from 'firebase/auth';
import { auth, db } from '../firebase';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';

function DataScreen({ powerhouseId, blockName, onBack, darkMode, setDarkMode }) {

  const [menuOpen, setMenuOpen]       = useState(false);
  const [screen, setScreen]           = useState('data');
  const [language, setLanguage]       = useState('English');
  const [newPassword, setNewPassword] = useState('');
  const [pwMessage, setPwMessage]     = useState('');
  const [phases, setPhases] = useState({
    phase1: { voltage: 0, current: 0, power: 0 },
    phase2: { voltage: 0, current: 0, power: 0 },
    phase3: { voltage: 0, current: 0, power: 0 },
  });
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const user = auth.currentUser;

  const theme = {
    bg:      darkMode ? '#121212' : '#f0f4f8',
    card:    darkMode ? '#1e1e1e' : '#ffffff',
    text:    darkMode ? '#ffffff' : '#333333',
    subtext: darkMode ? '#aaaaaa' : '#666666',
    border:  darkMode ? '#333333' : '#eeeeee',
    navBg:   darkMode ? '#1a1a1a' : '#ffffff',
    accent:  '#3949ab',
    value:   darkMode ? '#90caf9' : '#1a237e',
    chartBg: darkMode ? '#1e1e1e' : '#ffffff',
    gridColor: darkMode ? '#333333' : '#f0f0f0',
  };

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
      () => {
        setError('Could not connect to database');
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [powerhouseId, blockName]);

  const handleLogout = async () => {
    try { await signOut(auth); }
    catch (err) { console.error('Logout error:', err); }
  };

  const handleChangePassword = async () => {
    if (!newPassword || newPassword.length < 6) {
      setPwMessage('Password must be at least 6 characters!');
      return;
    }
    try {
      const { updatePassword } = await import('firebase/auth');
      await updatePassword(user, newPassword);
      setPwMessage('✅ Password changed!');
      setNewPassword('');
    } catch (err) {
      setPwMessage('❌ Failed! Login again and retry.');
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

  // ── Chart Data ──
  const voltageData = [
    { phase: 'Phase 1', voltage: phases.phase1.voltage || 0 },
    { phase: 'Phase 2', voltage: phases.phase2.voltage || 0 },
    { phase: 'Phase 3', voltage: phases.phase3.voltage || 0 },
  ];

  const currentData = [
    { phase: 'Phase 1', current: phases.phase1.current || 0 },
    { phase: 'Phase 2', current: phases.phase2.current || 0 },
    { phase: 'Phase 3', current: phases.phase3.current || 0 },
  ];

  const powerData = [
    { phase: 'Phase 1', power: phases.phase1.power || 0 },
    { phase: 'Phase 2', power: phases.phase2.power || 0 },
    { phase: 'Phase 3', power: phases.phase3.power || 0 },
  ];

  // ── Total Summary ──
  const totalVoltage = (
    (phases.phase1.voltage + phases.phase2.voltage + phases.phase3.voltage) / 3
  ).toFixed(2);
  const totalCurrent = (
    phases.phase1.current + phases.phase2.current + phases.phase3.current
  ).toFixed(2);
  const totalPower = (
    phases.phase1.power + phases.phase2.power + phases.phase3.power
  ).toFixed(2);

  // ── Navbar ──
  const Navbar = ({ title, onBackPress }) => (
    <>
      <div style={{ ...styles.navbar, backgroundColor: theme.navBg }}>
        <div style={styles.navLeft}>
          {onBackPress ? (
            <>
              <span
                style={{ fontSize: '22px', cursor: 'pointer', color: theme.accent }}
                onClick={onBackPress}
              >← </span>
              <span style={{ ...styles.navTitle, color: theme.accent }}>{title}</span>
            </>
          ) : (
            <>
              <img
                src={require('../logo.png')}
                alt="SKCET Logo"
                style={{ width: '35px', height: '35px', objectFit: 'contain' }}
              />
              <span style={{ ...styles.navTitle, color: theme.accent }}>SKCET</span>
            </>
          )}
        </div>
        {!onBackPress && (
          <div style={styles.menuButton} onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </div>
        )}
      </div>
      {menuOpen && !onBackPress && (
        <div style={{ ...styles.dropdown, backgroundColor: theme.card }}>
          <p style={{ ...styles.dropdownItem, color: theme.text }}
            onClick={() => { setScreen('profile'); setMenuOpen(false); }}>
            👤 Profile
          </p>
          <p style={{ ...styles.dropdownItem, color: theme.text }}
            onClick={() => { setScreen('settings'); setMenuOpen(false); }}>
            ⚙️ Settings
          </p>
          <p style={{ ...styles.dropdownItem, color: '#e53935' }}
            onClick={handleLogout}>
            🚪 Logout
          </p>
        </div>
      )}
    </>
  );

  // ── Phase Card ──
  const PhaseCard = ({ title, data, color }) => (
    <div style={{ ...styles.phaseCard, backgroundColor: theme.card, borderTopColor: color }}>
      <p style={{ ...styles.phaseTitle, color: color }}>⚡ {title}</p>
      {[
        { icon: '⚡', label: 'Voltage', value: data.voltage, unit: 'V'  },
        { icon: '🔌', label: 'Current', value: data.current, unit: 'A'  },
        { icon: '💡', label: 'Power',   value: data.power,   unit: 'KW' },
      ].map(({ icon, label, value, unit }, i) => (
        <div key={label}>
          <div style={styles.dataRow}>
            <div style={styles.dataLeft}>
              <span style={styles.dataIcon}>{icon}</span>
              <span style={{ ...styles.dataLabel, color: theme.subtext }}>{label}</span>
            </div>
            <div style={styles.dataRight}>
              <span style={{ ...styles.dataValue, color: theme.value }}>
                {value !== null ? value : '--'}
              </span>
              <span style={{ ...styles.dataUnit, color: theme.subtext }}>{unit}</span>
            </div>
          </div>
          {i < 2 && <div style={{ ...styles.rowDivider, backgroundColor: theme.border }} />}
        </div>
      ))}
    </div>
  );

  // ── PROFILE SCREEN ──
  if (screen === 'profile') {
    return (
      <div style={{ ...styles.container, backgroundColor: theme.bg }}>
        <Navbar title="Profile" onBackPress={() => setScreen('data')} />
        <div style={{ padding: '20px' }}>
          <div style={{ ...styles.card, backgroundColor: theme.card }}>
            <div style={styles.avatarContainer}>
              {user?.photoURL ? (
                <img src={user.photoURL} alt="Profile" style={styles.avatarImage} />
              ) : (
                <div style={styles.avatarPlaceholder}>
                  <span style={styles.avatarLetter}>
                    {user?.email?.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            <p style={{ ...styles.profileName, color: theme.text }}>
              {user?.displayName || 'SKCET User'}
            </p>
            <p style={{ ...styles.profileEmail, color: theme.subtext }}>
              {user?.email}
            </p>
          </div>
          <div style={{ ...styles.card, backgroundColor: theme.card, marginTop: '15px' }}>
            <p style={{ ...styles.sectionTitle, color: theme.text }}>🔒 Change Password</p>
            <input
              style={{ ...styles.input, backgroundColor: theme.bg, color: theme.text }}
              type="password"
              placeholder="Enter new password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            {pwMessage && (
              <p style={{ fontSize: '13px', color: pwMessage.includes('✅') ? 'green' : 'red' }}>
                {pwMessage}
              </p>
            )}
            <button style={styles.actionButton} onClick={handleChangePassword}>
              Update Password
            </button>
          </div>
          <button style={styles.logoutButton} onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>
    );
  }

  // ── SETTINGS SCREEN ──
  if (screen === 'settings') {
    return (
      <div style={{ ...styles.container, backgroundColor: theme.bg }}>
        <Navbar title="Settings" onBackPress={() => setScreen('data')} />
        <div style={{ padding: '20px' }}>
          <div style={{ ...styles.card, backgroundColor: theme.card }}>
            <p style={{ ...styles.sectionTitle, color: theme.text }}>🎨 Appearance</p>
            <div style={styles.settingRow}>
              <span style={{ color: theme.text }}>
                {darkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
              </span>
              <div
                style={{ ...styles.toggle, backgroundColor: darkMode ? '#3949ab' : '#ccc' }}
                onClick={() => setDarkMode(!darkMode)}
              >
                <div style={{
                  ...styles.toggleThumb,
                  transform: darkMode ? 'translateX(22px)' : 'translateX(0px)',
                }} />
              </div>
            </div>
          </div>
          <div style={{ ...styles.card, backgroundColor: theme.card, marginTop: '15px' }}>
            <p style={{ ...styles.sectionTitle, color: theme.text }}>🌐 Language</p>
            {['English', 'Tamil', 'Hindi'].map((lang) => (
              <div
                key={lang}
                style={{
                  ...styles.settingRow,
                  borderBottom: `1px solid ${theme.border}`,
                  paddingBottom: '10px',
                  marginBottom: '10px',
                  cursor: 'pointer',
                }}
                onClick={() => setLanguage(lang)}
              >
                <span style={{ color: theme.text }}>{lang}</span>
                {language === lang && (
                  <span style={{ color: '#3949ab', fontWeight: 'bold' }}>✓</span>
                )}
              </div>
            ))}
          </div>
          <div style={{ ...styles.card, backgroundColor: theme.card, marginTop: '15px' }}>
            <p style={{ ...styles.sectionTitle, color: theme.text }}>ℹ️ About App</p>
            {[
              ['App Name',   'Smart Energy Monitor'],
              ['Version',    '1.0.0'],
              ['College',    'SKCET'],
              ['Department', 'EEE'],
              ['Developer',  'VIJAYABALAJI'],
            ].map(([label, value]) => (
              <div key={label} style={{
                ...styles.settingRow,
                borderBottom: `1px solid ${theme.border}`,
                paddingBottom: '8px',
                marginBottom: '8px',
              }}>
                <span style={{ color: theme.subtext, fontSize: '14px' }}>{label}</span>
                <span style={{ color: theme.text, fontSize: '14px' }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── DATA SCREEN ──
  return (
    <div style={{ ...styles.container, backgroundColor: theme.bg }}>

      <Navbar />

      {/* Header */}
      <div style={styles.headerRow}>
        <button style={styles.backButton} onClick={onBack}>← Back</button>
        <p style={{ ...styles.breadcrumb, color: theme.subtext }}>
          Powerhouse {powerhouseId}
        </p>
      </div>

      {/* Block Title */}
      <h2 style={{ ...styles.blockTitle, color: theme.value }}>
        {getBlockDisplayName(blockName)}
      </h2>

      {/* Live Indicator */}
      {!loading && !error && (
        <div style={styles.liveRow}>
          <span style={styles.liveDot}>●</span>
          <span style={styles.liveText}>Live Data</span>
          {lastUpdated && (
            <span style={{ ...styles.lastUpdated, color: theme.subtext }}>
              Updated: {lastUpdated}
            </span>
          )}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div style={styles.centerMessage}>
          <p style={{ ...styles.loadingText, color: theme.subtext }}>
            ⏳ Connecting to sensors...
          </p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div style={{ ...styles.errorCard, backgroundColor: darkMode ? '#2a0000' : '#fff3f3' }}>
          <p style={styles.errorIcon}>⚠️</p>
          <p style={styles.errorTitle}>No Data Found</p>
          <p style={styles.errorText}>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
          {/* ── TOTAL SUMMARY CARD ── */}
          <div style={{ padding: '0 15px 15px 15px' }}>
            <div style={{ ...styles.summaryCard, backgroundColor: theme.accent }}>
              <p style={styles.summaryTitle}>📊 Total Summary</p>
              <div style={styles.summaryRow}>
                <div style={styles.summaryItem}>
                  <p style={styles.summaryValue}>{totalVoltage}</p>
                  <p style={styles.summaryLabel}>Avg Voltage (V)</p>
                </div>
                <div style={styles.summaryDivider} />
                <div style={styles.summaryItem}>
                  <p style={styles.summaryValue}>{totalCurrent}</p>
                  <p style={styles.summaryLabel}>Total Current (A)</p>
                </div>
                <div style={styles.summaryDivider} />
                <div style={styles.summaryItem}>
                  <p style={styles.summaryValue}>{totalPower}</p>
                  <p style={styles.summaryLabel}>Total Power (KW)</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── PHASE CARDS ── */}
          <div style={styles.cardsContainer}>
            <PhaseCard title="Phase 1" data={phases.phase1} color="#e53935" />
            <PhaseCard title="Phase 2" data={phases.phase2} color="#1e88e5" />
            <PhaseCard title="Phase 3" data={phases.phase3} color="#43a047" />
          </div>

          {/* ── VOLTAGE CHART ── */}
          <div style={{ padding: '0 15px 15px 15px' }}>
            <div style={{ ...styles.chartCard, backgroundColor: theme.card }}>
              <p style={{ ...styles.chartTitle, color: theme.text }}>
                ⚡ Voltage by Phase (V)
              </p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={voltageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme.gridColor} />
                  <XAxis dataKey="phase" tick={{ fill: theme.subtext, fontSize: 12 }} />
                  <YAxis tick={{ fill: theme.subtext, fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: theme.card, border: 'none', borderRadius: '8px' }}
                    labelStyle={{ color: theme.text }}
                  />
                  <Bar dataKey="voltage" fill="#e53935" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ── CURRENT CHART ── */}
          <div style={{ padding: '0 15px 15px 15px' }}>
            <div style={{ ...styles.chartCard, backgroundColor: theme.card }}>
              <p style={{ ...styles.chartTitle, color: theme.text }}>
                🔌 Current by Phase (A)
              </p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={currentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme.gridColor} />
                  <XAxis dataKey="phase" tick={{ fill: theme.subtext, fontSize: 12 }} />
                  <YAxis tick={{ fill: theme.subtext, fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: theme.card, border: 'none', borderRadius: '8px' }}
                    labelStyle={{ color: theme.text }}
                  />
                  <Bar dataKey="current" fill="#1e88e5" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ── POWER CHART ── */}
          <div style={{ padding: '0 15px 30px 15px' }}>
            <div style={{ ...styles.chartCard, backgroundColor: theme.card }}>
              <p style={{ ...styles.chartTitle, color: theme.text }}>
                💡 Power by Phase (KW)
              </p>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={powerData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme.gridColor} />
                  <XAxis dataKey="phase" tick={{ fill: theme.subtext, fontSize: 12 }} />
                  <YAxis tick={{ fill: theme.subtext, fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: theme.card, border: 'none', borderRadius: '8px' }}
                    labelStyle={{ color: theme.text }}
                  />
                  <Bar dataKey="power" fill="#43a047" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </>
      )}
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', fontFamily: 'Arial, sans-serif', position: 'relative' },
  navbar: { padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
  navLeft: { display: 'flex', alignItems: 'center', gap: '8px' },
  navTitle: { fontSize: '20px', fontWeight: 'bold', letterSpacing: '2px' },
  menuButton: { fontSize: '24px', cursor: 'pointer', color: '#3949ab' },
  dropdown: { position: 'absolute', right: '15px', top: '60px', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.15)', zIndex: 100, minWidth: '150px', overflow: 'hidden' },
  dropdownItem: { padding: '12px 20px', margin: '0', cursor: 'pointer', fontSize: '14px', borderBottom: '1px solid #f0f0f0' },
  headerRow: { display: 'flex', alignItems: 'center', padding: '15px 20px 5px 20px', gap: '15px' },
  backButton: { backgroundColor: '#3949ab', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 15px', fontSize: '14px', cursor: 'pointer', fontWeight: 'bold' },
  breadcrumb: { margin: '0', fontSize: '13px' },
  blockTitle: { textAlign: 'center', fontSize: '22px', fontWeight: 'bold', margin: '5px 0 10px 0' },
  liveRow: { display: 'flex', alignItems: 'center', padding: '0 20px 10px 20px', gap: '6px' },
  liveDot: { color: '#43a047', fontSize: '14px' },
  liveText: { color: '#43a047', fontSize: '13px', fontWeight: 'bold', flex: 1 },
  lastUpdated: { fontSize: '12px' },
  centerMessage: { textAlign: 'center', padding: '60px 20px' },
  loadingText: { fontSize: '16px' },
  errorCard: { margin: '20px 15px', borderRadius: '10px', padding: '25px', textAlign: 'center', border: '1px solid #ffcdd2' },
  errorIcon: { fontSize: '40px', margin: '0 0 10px 0' },
  errorTitle: { fontSize: '18px', fontWeight: 'bold', color: '#c62828', margin: '0 0 8px 0' },
  errorText: { color: '#e53935', margin: '0' },

  // ── Summary Card ──
  summaryCard: {
    borderRadius: '12px',
    padding: '15px 20px',
    boxShadow: '0 4px 15px rgba(57,73,171,0.3)',
  },
  summaryTitle: {
    color: 'white',
    fontSize: '15px',
    fontWeight: 'bold',
    margin: '0 0 15px 0',
    textAlign: 'center',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  summaryItem: {
    textAlign: 'center',
    flex: 1,
  },
  summaryValue: {
    color: 'white',
    fontSize: '20px',
    fontWeight: 'bold',
    margin: '0 0 4px 0',
  },
  summaryLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: '11px',
    margin: '0',
  },
  summaryDivider: {
    width: '1px',
    height: '40px',
    backgroundColor: 'rgba(255,255,255,0.3)',
  },

  // ── Phase Cards ──
  cardsContainer: { padding: '0 15px 15px 15px', display: 'flex', flexDirection: 'column', gap: '12px' },
  phaseCard: { borderRadius: '10px', padding: '15px 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', borderTop: '4px solid #ccc' },
  phaseTitle: { fontSize: '16px', fontWeight: 'bold', margin: '0 0 12px 0' },
  dataRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' },
  dataLeft: { display: 'flex', alignItems: 'center', gap: '8px' },
  dataIcon: { fontSize: '18px' },
  dataLabel: { fontSize: '14px' },
  dataRight: { display: 'flex', alignItems: 'baseline', gap: '4px' },
  dataValue: { fontSize: '22px', fontWeight: 'bold' },
  dataUnit: { fontSize: '13px' },
  rowDivider: { height: '1px' },

  // ── Chart Card ──
  chartCard: {
    borderRadius: '12px',
    padding: '15px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  chartTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    margin: '0 0 15px 0',
  },

  // ── Profile/Settings ──
  card: { borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  avatarContainer: { display: 'flex', justifyContent: 'center', marginBottom: '15px' },
  avatarImage: { width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' },
  avatarPlaceholder: { width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#3949ab', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  avatarLetter: { fontSize: '32px', color: '#ffffff', fontWeight: 'bold' },
  profileName: { fontSize: '18px', fontWeight: 'bold', textAlign: 'center', margin: '0 0 5px 0' },
  profileEmail: { fontSize: '14px', textAlign: 'center', margin: '0' },
  sectionTitle: { fontSize: '15px', fontWeight: 'bold', margin: '0 0 15px 0' },
  input: { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', marginBottom: '10px', boxSizing: 'border-box' },
  actionButton: { width: '100%', padding: '12px', backgroundColor: '#3949ab', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer' },
  logoutButton: { width: '100%', padding: '14px', backgroundColor: '#e53935', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '15px' },
  settingRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' },
  toggle: { width: '48px', height: '26px', borderRadius: '13px', cursor: 'pointer', position: 'relative', transition: 'background-color 0.3s' },
  toggleThumb: { position: 'absolute', top: '3px', left: '3px', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'white', transition: 'transform 0.3s' },
};

export default DataScreen;