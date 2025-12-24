import React, { useState } from 'react';
import { Menu, X, Settings, Palette, Eye, EyeOff, BarChart3, FileText, Users, Phone, Map, Target, Megaphone } from 'lucide-react';

const AccountManagementApp = () => {
  const [accounts] = useState([
    { id: '111110000001', type: 'Reseller | Postpaid', company: 'VOIPCC Solutions', contact: 'John Doe', email: 'john@voipcc.com', balance: -1250.50, status: true, activity: '2025-12-16' },
    { id: '111110000002', type: 'Reseller | Prepaid', company: 'HEXA Telephony', contact: 'Mary Smith', email: 'mary@hexa.com', balance: 50.00, status: false, activity: '2025-11-20' },
    { id: '111110000003', type: 'Reseller | Prepaid', company: 'Alpha Communications', contact: 'Test User', email: 'test@client.com', balance: 0.00, status: 'blocked', activity: '2025-12-16' },
    { id: '111110000004', type: 'Reseller | Prepaid', company: 'Page 1 Co', contact: 'P1 Contact', email: 'p1@test.com', balance: 10.00, status: true, activity: '2025-12-16' },
    { id: '111110000005', type: 'Reseller | Prepaid', company: 'Page 2 Co', contact: 'P2 Contact', email: 'p2@test.com', balance: 20.00, status: true, activity: '2025-12-16' },
    { id: '111110000006', type: 'Reseller | Prepaid', company: 'Page 3 Co', contact: 'P3 Contact', email: 'p3@test.com', balance: 30.00, status: true, activity: '2025-12-16' },
    { id: '111110000007', type: 'Reseller | Prepaid', company: 'Page 4 Co', contact: 'P4 Contact', email: 'p4@test.com', balance: 40.00, status: false, activity: '2025-12-16' },
    { id: '111110000008', type: 'Reseller | Prepaid', company: 'Page 5 Co', contact: 'P5 Contact', email: 'p5@test.com', balance: 50.00, status: true, activity: '2025-12-16' },
  ]);

  const allNavItems = [
    { id: 'dashboard', label: 'Dashboard / CDR Chart', icon: BarChart3, section: 'reports' },
    { id: 'cdr_report', label: 'CDR Report (Total)', icon: FileText, section: 'reports' },
    { id: 'client_summary', label: 'Client Summary', icon: Users, section: 'reports' },
    { id: 'live_calls', label: 'Live Calls', icon: Phone, section: 'reports' },
    { id: 'did_number', label: 'DID/Number', icon: Phone, section: 'management' },
    { id: 'trunk_route', label: 'Trunk/LCR Route', icon: Map, section: 'management' },
    { id: 'manage_campaign', label: 'Manage Campaign', icon: Megaphone, section: 'management' },
    { id: 'manage_target', label: 'Manage Target', icon: Target, section: 'management' },
  ];

  const [visibleNavItems, setVisibleNavItems] = useState(allNavItems.map(item => item.id));
  const [showNavConfig, setShowNavConfig] = useState(false);
  const [showThemeConfig, setShowThemeConfig] = useState(false);
  const [selectedNav, setSelectedNav] = useState('account_management');
  
  const [theme, setTheme] = useState({
    primary: '#4F46E5',
    secondary: '#E8E6F3',
    background: '#F9FAFB',
    sidebarBg: '#E8E6F3',
    text: '#1F2937',
    textLight: '#6B7280',
    border: '#E5E7EB',
    success: '#10B981',
    danger: '#EF4444',
    warning: '#F59E0B'
  });

  const presetThemes = [
    { name: 'Default Purple', colors: { primary: '#4F46E5', secondary: '#E8E6F3', background: '#F9FAFB', sidebarBg: '#E8E6F3', text: '#1F2937', textLight: '#6B7280', border: '#E5E7EB', success: '#10B981', danger: '#EF4444', warning: '#F59E0B' } },
    { name: 'Ocean Blue', colors: { primary: '#0EA5E9', secondary: '#E0F2FE', background: '#F0F9FF', sidebarBg: '#E0F2FE', text: '#0C4A6E', textLight: '#475569', border: '#BAE6FD', success: '#10B981', danger: '#EF4444', warning: '#F59E0B' } },
    { name: 'Forest Green', colors: { primary: '#059669', secondary: '#D1FAE5', background: '#ECFDF5', sidebarBg: '#D1FAE5', text: '#064E3B', textLight: '#4B5563', border: '#A7F3D0', success: '#10B981', danger: '#EF4444', warning: '#F59E0B' } },
    { name: 'Sunset Orange', colors: { primary: '#EA580C', secondary: '#FFEDD5', background: '#FFF7ED', sidebarBg: '#FFEDD5', text: '#7C2D12', textLight: '#78716C', border: '#FED7AA', success: '#10B981', danger: '#EF4444', warning: '#F59E0B' } },
    { name: 'Dark Mode', colors: { primary: '#8B5CF6', secondary: '#1F2937', background: '#111827', sidebarBg: '#1F2937', text: '#F9FAFB', textLight: '#D1D5DB', border: '#374151', success: '#10B981', danger: '#EF4444', warning: '#F59E0B' } },
  ];

  const toggleNavItem = (itemId) => {
    setVisibleNavItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const applyPresetTheme = (preset) => {
    setTheme(preset.colors);
  };

  const getTextColor = (bgColor) => {
    const hex = bgColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? '#1F2937' : '#F9FAFB';
  };

  const visibleItems = allNavItems.filter(item => visibleNavItems.includes(item.id));

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: theme.background, color: theme.text }}>
      {/* Sidebar */}
      <div style={{ width: '240px', backgroundColor: theme.sidebarBg, padding: '20px', overflowY: 'auto', borderRight: `1px solid ${theme.border}` }}>
        <div style={{ marginBottom: '30px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: theme.primary }}>dialcs</h2>
          <p style={{ fontSize: '12px', color: theme.textLight }}>Block Prankster</p>
        </div>

        {/* Settings Buttons */}
        <div style={{ marginBottom: '30px', display: 'flex', gap: '8px' }}>
          <button
            onClick={() => { setShowNavConfig(!showNavConfig); setShowThemeConfig(false); }}
            style={{ flex: 1, padding: '8px', backgroundColor: showNavConfig ? theme.primary : 'white', color: showNavConfig ? 'white' : theme.text, border: `1px solid ${theme.border}`, borderRadius: '6px', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
            title="Configure Navigation"
          >
            <Eye size={14} />
          </button>
          <button
            onClick={() => { setShowThemeConfig(!showThemeConfig); setShowNavConfig(false); }}
            style={{ flex: 1, padding: '8px', backgroundColor: showThemeConfig ? theme.primary : 'white', color: showThemeConfig ? 'white' : theme.text, border: `1px solid ${theme.border}`, borderRadius: '6px', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
            title="Theme Settings"
          >
            <Palette size={14} />
          </button>
        </div>

        {/* Navigation Config Panel */}
        {showNavConfig && (
          <div style={{ marginBottom: '20px', padding: '12px', backgroundColor: 'white', borderRadius: '8px', border: `1px solid ${theme.border}` }}>
            <h4 style={{ fontSize: '12px', fontWeight: '600', marginBottom: '10px', color: theme.text }}>Show/Hide Panels</h4>
            {allNavItems.map(item => (
              <label key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', cursor: 'pointer', fontSize: '11px' }}>
                <input
                  type="checkbox"
                  checked={visibleNavItems.includes(item.id)}
                  onChange={() => toggleNavItem(item.id)}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ color: theme.text }}>{item.label}</span>
              </label>
            ))}
          </div>
        )}

        {/* Theme Config Panel */}
        {showThemeConfig && (
          <div style={{ marginBottom: '20px', padding: '12px', backgroundColor: 'white', borderRadius: '8px', border: `1px solid ${theme.border}`, maxHeight: '400px', overflowY: 'auto' }}>
            <h4 style={{ fontSize: '12px', fontWeight: '600', marginBottom: '10px', color: theme.text }}>Theme Presets</h4>
            {presetThemes.map(preset => (
              <button
                key={preset.name}
                onClick={() => applyPresetTheme(preset)}
                style={{ width: '100%', padding: '8px', marginBottom: '6px', backgroundColor: preset.colors.primary, color: getTextColor(preset.colors.primary), border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '11px', fontWeight: '500' }}
              >
                {preset.name}
              </button>
            ))}
            <h4 style={{ fontSize: '12px', fontWeight: '600', margin: '15px 0 10px', color: theme.text }}>Custom Colors</h4>
            {Object.entries(theme).map(([key, value]) => (
              <div key={key} style={{ marginBottom: '8px' }}>
                <label style={{ fontSize: '10px', color: theme.textLight, display: 'block', marginBottom: '4px', textTransform: 'capitalize' }}>
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </label>
                <input
                  type="color"
                  value={value}
                  onChange={(e) => setTheme({ ...theme, [key]: e.target.value })}
                  style={{ width: '100%', height: '30px', cursor: 'pointer', border: `1px solid ${theme.border}`, borderRadius: '4px' }}
                />
              </div>
            ))}
          </div>
        )}

        {/* Reports Section */}
        {visibleItems.some(item => item.section === 'reports') && (
          <>
            <h3 style={{ fontSize: '11px', fontWeight: '600', color: theme.textLight, marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Reports</h3>
            {visibleItems.filter(item => item.section === 'reports').map(item => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedNav(item.id)}
                  style={{ padding: '10px 12px', marginBottom: '4px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: selectedNav === item.id ? theme.primary : 'transparent', color: selectedNav === item.id ? 'white' : theme.text, fontSize: '13px' }}
                >
                  <Icon size={16} />
                  {item.label}
                </div>
              );
            })}
          </>
        )}

        {/* Management Section */}
        {visibleItems.some(item => item.section === 'management') && (
          <>
            <h3 style={{ fontSize: '11px', fontWeight: '600', color: theme.textLight, marginTop: '20px', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Management</h3>
            {visibleItems.filter(item => item.section === 'management').map(item => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedNav(item.id)}
                  style={{ padding: '10px 12px', marginBottom: '4px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: selectedNav === item.id ? theme.primary : 'transparent', color: selectedNav === item.id ? 'white' : theme.text, fontSize: '13px' }}
                >
                  <Icon size={16} />
                  {item.label}
                </div>
              );
            })}
          </>
        )}

        {/* Accounts Section */}
        <h3 style={{ fontSize: '11px', fontWeight: '600', color: theme.textLight, marginTop: '20px', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Accounts</h3>
        <div
          onClick={() => setSelectedNav('account_management')}
          style={{ padding: '10px 12px', marginBottom: '4px', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: selectedNav === 'account_management' ? theme.primary : 'transparent', color: selectedNav === 'account_management' ? 'white' : theme.text, fontSize: '13px' }}
        >
          <Users size={16} />
          Account Management
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ padding: '20px 30px', borderBottom: `1px solid ${theme.border}`, backgroundColor: 'white' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '600', color: theme.text }}>Reseller / Buyer Account Management</h1>
        </div>

        {/* Toolbar */}
        <div style={{ padding: '20px 30px', display: 'flex', gap: '10px', alignItems: 'center', backgroundColor: 'white', borderBottom: `1px solid ${theme.border}` }}>
          <button style={{ padding: '10px 20px', backgroundColor: theme.primary, color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500', fontSize: '14px' }}>
            + Create New Account
          </button>
          <button style={{ padding: '10px 20px', backgroundColor: theme.danger, color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500', fontSize: '14px' }}>
            Delete Selected Accounts
          </button>
          <select style={{ padding: '10px 15px', border: `1px solid ${theme.border}`, borderRadius: '6px', marginLeft: 'auto', backgroundColor: 'white', color: theme.text }}>
            <option>Resellers / Buyers</option>
          </select>
          <input
            type="text"
            placeholder="Search ID, Company, or Contact"
            style={{ padding: '10px 15px', border: `1px solid ${theme.border}`, borderRadius: '6px', width: '300px', backgroundColor: 'white', color: theme.text }}
          />
        </div>

        {/* Table */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0 30px 30px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden' }}>
            <thead>
              <tr style={{ backgroundColor: theme.secondary, color: theme.text }}>
                <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600', width: '40px' }}>
                  <input type="checkbox" />
                </th>
                <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600' }}>ACCOUNT ID</th>
                <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600' }}>COMPANY NAME / ACTIVITY</th>
                <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: '600' }}>CONTACT NAME / EMAIL</th>
                <th style={{ padding: '12px', textAlign: 'right', fontSize: '12px', fontWeight: '600' }}>BALANCE (USD)</th>
                <th style={{ padding: '12px', textAlign: 'center', fontSize: '12px', fontWeight: '600' }}>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((account, idx) => (
                <tr key={account.id} style={{ borderTop: `1px solid ${theme.border}` }}>
                  <td style={{ padding: '12px' }}>
                    <input type="checkbox" />
                  </td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ fontSize: '14px', fontWeight: '500', color: theme.primary }}>{account.id} ▶</div>
                    <div style={{ fontSize: '11px', color: theme.textLight }}>{account.type}</div>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ fontSize: '14px', fontWeight: '500', color: theme.text }}>{account.company}</div>
                    <div style={{ fontSize: '11px', color: theme.textLight }}>Last Activity: {account.activity}</div>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ fontSize: '14px', color: theme.text }}>{account.contact}</div>
                    <div style={{ fontSize: '11px', color: theme.textLight }}>{account.email}</div>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'right', fontSize: '14px', fontWeight: '600', color: account.balance < 0 ? theme.danger : theme.text }}>
                    ${account.balance.toFixed(2)}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    {account.status === 'blocked' ? (
                      <span style={{ padding: '4px 12px', backgroundColor: theme.danger, color: 'white', borderRadius: '12px', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>
                        BLOCKED
                      </span>
                    ) : (
                      <div style={{ display: 'inline-block', width: '40px', height: '20px', backgroundColor: account.status ? theme.success : '#D1D5DB', borderRadius: '10px', position: 'relative', cursor: 'pointer' }}>
                        <div style={{ position: 'absolute', top: '2px', left: account.status ? '22px' : '2px', width: '16px', height: '16px', backgroundColor: 'white', borderRadius: '50%', transition: 'left 0.2s' }}></div>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AccountManagementApp;