export default function Header({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'apply', label: 'Apply for Leave' },
    { id: 'dashboard', label: 'Leave Dashboard' },
  ];

  return (
    <header
      style={{
        background: 'var(--color-slate)',
        color: '#fff',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      <div
        style={{
          maxWidth: '1080px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '8px',
              background: 'var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '15px',
              flexShrink: 0,
            }}
          >
            L
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '15.5px', lineHeight: 1.1 }}>LeaveTrack</div>
            <div style={{ fontSize: '11px', color: '#94A3B8', lineHeight: 1.1 }}>HR Leave Management</div>
          </div>
        </div>

        <nav style={{ display: 'flex', gap: '4px' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: activeTab === tab.id ? 'rgba(255,255,255,0.12)' : 'transparent',
                color: activeTab === tab.id ? '#fff' : '#CBD5E1',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                padding: '9px 16px',
                fontSize: '13.5px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'background 0.15s ease, color 0.15s ease',
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
