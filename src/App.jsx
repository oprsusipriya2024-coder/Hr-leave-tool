import { useState } from 'react';
import Header from './components/Header.jsx';
import ApplyLeaveForm from './components/ApplyLeaveForm.jsx';
import Dashboard from './components/Dashboard.jsx';
import { seedRequests } from './data.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('apply');
  const [requests, setRequests] = useState(seedRequests);

  function handleNewRequest(newRequest) {
    setRequests((prev) => [newRequest, ...prev]);
  }

  function handleUpdateStatus(id, status) {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main style={{ padding: '36px 24px 64px' }}>
        {activeTab === 'apply' ? (
          <ApplyLeaveForm onSubmit={handleNewRequest} />
        ) : (
          <Dashboard requests={requests} onUpdateStatus={handleUpdateStatus} />
        )}
      </main>
    </div>
  );
}
