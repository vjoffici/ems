import React, { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

function Blocks({ powerhouseId, onSelectBlock, onBack, darkMode, setDarkMode }) {

  const [menuOpen, setMenuOpen]       = useState(false);
  const [screen, setScreen]           = useState('blocks');
  const [language, setLanguage]       = useState('English');
  const [newPassword, setNewPassword] = useState('');
  const [pwMessage, setPwMessage]     = useState('');

  const user = auth.currentUser;

  const blocks = [
    { key: 'adminblock',       label: 'Admin block',       icon: '🏛️' },
    { key: 'libraryblock',     label: 'Library block',     icon: '📚' },
    { key: 'foodcourt',        label: 'Food court',        icon: '🍽️' },
    { key: 'conventioncenter', label: 'Convention center', icon: '🎪' },
  ];

  const theme = {
    bg:      darkMode ? '#121212' : '#f0f4f8',
    card:    darkMode ? '#1e1e1e' : '#ffffff',
    text:    darkMode ? '#ffffff' : '#333333',
    subtext: darkMode ? '#aaaaaa' : '#666666',
    border:  darkMode ? '#333333' : '#eeeeee',
    navBg:   darkMode ? '#1a1a1a' : '#ffffff',
    accent:  '#3949ab',
  };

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

  // ── PROFILE SCREEN ──
  if (screen === 'profile') {
    return (
      <div style={{ ...styles.container, backgroundColor: theme.bg }}>
        <div style={{ ...styles.navbar, backgroundColor: theme.navBg }}>
          <div style={styles.navLeft}>
            <span
              style={{ fontSize: '22px', cursor: 'pointer', color: theme.accent }}
              onClick={() => setScreen('blocks')}
            >← </span>
            <span style={{ ...styles.navTitle, color: theme.accent }}>Profile</span>
          </div>
        </div>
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
        <div style={{ ...styles.navbar, backgroundColor: theme.navBg }}>
          <div style={styles.navLeft}>
            <span
              style={{ fontSize: '22px', cursor: 'pointer', color: theme.accent }}
              onClick={() => setScreen('blocks')}
            >← </span>
            <span style={{ ...styles.navTitle, color: theme.accent }}>Settings</span>
          </div>
        </div>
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

  // ── BLOCKS SCREEN ──
  return (
    <div style={{ ...styles.container, backgroundColor: theme.bg }}>
      <div style={{ ...styles.navbar, backgroundColor: theme.navBg }}>
        <div style={styles.navLeft}>
          <img
            src={require('../logo.png')}
            alt="SKCET Logo"
            style={{ width: '35px', height: '35px', objectFit: 'contain' }}
          />
          <span style={{ ...styles.navTitle, color: theme.accent }}>SKCET</span>
        </div>
        <div style={styles.menuButton} onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
      </div>

      {menuOpen && (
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

      <div style={styles.headerRow}>
        <button style={styles.backButton} onClick={onBack}>← Back</button>
        <h2 style={{ ...styles.pageTitle, color: theme.accent }}>
          Power house - {powerhouseId}
        </h2>
      </div>

      <div style={{ ...styles.listContainer, backgroundColor: theme.card }}>
        {blocks.map((block, index) => (
          <div key={block.key}>
            <div
              style={{ ...styles.listItem, backgroundColor: theme.card }}
              onClick={() => onSelectBlock(block.key)}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e8eaf6'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = theme.card}
            >
              <span style={styles.listIcon}>{block.icon}</span>
              <span style={{ ...styles.listLabel, color: theme.text }}>{block.label}</span>
              <span style={styles.listArrow}>›</span>
            </div>
            {index < blocks.length - 1 && (
              <div style={{ ...styles.itemDivider, backgroundColor: theme.border }} />
            )}
          </div>
        ))}
      </div>

      <div style={styles.infoCard}>
        <p style={styles.infoText}>
          📍 Monitoring <strong>{blocks.length} blocks</strong> in Power house {powerhouseId}
        </p>
        <p style={styles.infoSubText}>
          Tap any block to view live Voltage, Current and Power
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', fontFamily: 'Arial, sans-serif', position: 'relative' },
  navbar: { padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
  navLeft: { display: 'flex', alignItems: 'center', gap: '8px' },
  navTitle: { fontSize: '20px', fontWeight: 'bold', letterSpacing: '2px' },
  menuButton: { fontSize: '24px', cursor: 'pointer', color: '#3949ab', padding: '5px' },
  dropdown: { position: 'absolute', right: '15px', top: '60px', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.15)', zIndex: 100, minWidth: '150px', overflow: 'hidden' },
  dropdownItem: { padding: '12px 20px', margin: '0', cursor: 'pointer', fontSize: '14px', borderBottom: '1px solid #f0f0f0' },
  headerRow: { display: 'flex', alignItems: 'center', padding: '15px 20px', gap: '15px' },
  backButton: { backgroundColor: '#3949ab', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 15px', fontSize: '14px', cursor: 'pointer', fontWeight: 'bold' },
  pageTitle: { margin: '0', fontSize: '18px', fontWeight: 'bold' },
  listContainer: { margin: '0 15px', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  listItem: { display: 'flex', alignItems: 'center', padding: '18px 20px', cursor: 'pointer', transition: 'background-color 0.2s' },
  listIcon: { fontSize: '22px', marginRight: '15px' },
  listLabel: { fontSize: '16px', flex: 1, fontWeight: '500' },
  listArrow: { fontSize: '22px', color: '#aaa' },
  itemDivider: { height: '1px', marginLeft: '57px' },
  infoCard: { backgroundColor: '#e8eaf6', margin: '20px 15px', borderRadius: '10px', padding: '15px 20px', borderLeft: '4px solid #3949ab' },
  infoText: { margin: '0 0 5px 0', fontSize: '14px', color: '#1a237e' },
  infoSubText: { margin: '0', fontSize: '12px', color: '#3949ab' },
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

export default Blocks;