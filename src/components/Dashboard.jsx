import { useMemo, useState } from 'react';
import { employees } from '../data.js';
import StatusPill from './StatusPill.jsx';

const selectStyle = {
  padding: '9px 12px',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--color-border-strong)',
  background: '#fff',
  fontSize: '13.5px',
  color: 'var(--color-ink)',
  minWidth: '180px',
};

function SummaryCard({ label, value, accent }) {
  return (
    <div
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        padding: '16px 18px',
        flex: 1,
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div style={{ fontSize: '12.5px', color: 'var(--color-muted)', fontWeight: 600, marginBottom: '8px' }}>
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
        <span style={{ fontSize: '26px', fontWeight: 800, color: accent || 'var(--color-ink)', fontFamily: 'var(--font-mono)' }}>
          {value}
        </span>
      </div>
    </div>
  );
}

export default function Dashboard({ requests, onUpdateStatus }) {
  const [employeeFilter, setEmployeeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = useMemo(() => {
    return requests
      .filter((r) => employeeFilter === 'all' || r.employeeId === employeeFilter)
      .filter((r) => statusFilter === 'all' || r.status === statusFilter)
      .sort((a, b) => (a.appliedOn < b.appliedOn ? 1 : -1));
  }, [requests, employeeFilter, statusFilter]);

  const counts = useMemo(() => {
    return {
      total: requests.length,
      approved: requests.filter((r) => r.status === 'Approved').length,
      pending: requests.filter((r) => r.status === 'Pending').length,
      rejected: requests.filter((r) => r.status === 'Rejected').length,
    };
  }, [requests]);

  return (
    <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
      <div style={{ marginBottom: '22px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 800, margin: '0 0 6px', color: 'var(--color-ink)' }}>
          Leave dashboard
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--color-muted)', margin: 0 }}>
          Review requests, filter by employee, and update status.
        </p>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'flex', gap: '14px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <SummaryCard label="Total requests" value={counts.total} />
        <SummaryCard label="Approved" value={counts.approved} accent="var(--color-approved)" />
        <SummaryCard label="Pending" value={counts.pending} accent="var(--color-pending)" />
        <SummaryCard label="Rejected" value={counts.rejected} accent="var(--color-rejected)" />
      </div>

      {/* Filters */}
      <div
        style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '16px',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--color-muted)', marginBottom: '5px' }}>
            Filter by employee
          </label>
          <select style={selectStyle} value={employeeFilter} onChange={(e) => setEmployeeFilter(e.target.value)}>
            <option value="all">All employees</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>{emp.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--color-muted)', marginBottom: '5px' }}>
            Filter by status
          </label>
          <select style={selectStyle} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All statuses</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {(employeeFilter !== 'all' || statusFilter !== 'all') && (
          <button
            onClick={() => { setEmployeeFilter('all'); setStatusFilter('all'); }}
            style={{
              alignSelf: 'flex-end',
              background: 'transparent',
              border: '1px solid var(--color-border-strong)',
              borderRadius: 'var(--radius-sm)',
              padding: '9px 14px',
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--color-slate-light)',
              cursor: 'pointer',
            }}
          >
            Clear filters
          </button>
        )}

        <div style={{ marginLeft: 'auto', fontSize: '13px', color: 'var(--color-muted)', alignSelf: 'flex-end' }}>
          {filtered.length} of {requests.length} request{requests.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Leave history table */}
      <div
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {filtered.length === 0 ? (
          <div style={{ padding: '48px 24px', textAlign: 'center', color: 'var(--color-muted)', fontSize: '14px' }}>
            No leave requests match these filters.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
              <thead>
                <tr style={{ background: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}>
                  {['Employee', 'Department', 'Type', 'Dates', 'Days', 'Reason', 'Applied', 'Status', ''].map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: 'left',
                        padding: '12px 16px',
                        fontWeight: 700,
                        color: 'var(--color-slate-light)',
                        fontSize: '12px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '14px 16px', fontWeight: 600, whiteSpace: 'nowrap' }}>{r.employeeName}</td>
                    <td style={{ padding: '14px 16px', color: 'var(--color-muted)', whiteSpace: 'nowrap' }}>{r.department}</td>
                    <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>{r.leaveType}</td>
                    <td style={{ padding: '14px 16px', whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)', fontSize: '12.5px' }}>
                      {r.fromDate} → {r.toDate}
                    </td>
                    <td style={{ padding: '14px 16px', textAlign: 'center' }}>{r.days}</td>
                    <td style={{ padding: '14px 16px', maxWidth: '220px', color: 'var(--color-slate-light)' }}>
                      {r.reason}
                    </td>
                    <td style={{ padding: '14px 16px', whiteSpace: 'nowrap', color: 'var(--color-muted)', fontFamily: 'var(--font-mono)', fontSize: '12.5px' }}>
                      {r.appliedOn}
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <StatusPill status={r.status} />
                    </td>
                    <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                      {r.status === 'Pending' && (
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            onClick={() => onUpdateStatus(r.id, 'Approved')}
                            style={{
                              background: 'var(--color-approved-tint)',
                              color: 'var(--color-approved)',
                              border: 'none',
                              borderRadius: '6px',
                              padding: '6px 10px',
                              fontSize: '12px',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => onUpdateStatus(r.id, 'Rejected')}
                            style={{
                              background: 'var(--color-rejected-tint)',
                              color: 'var(--color-rejected)',
                              border: 'none',
                              borderRadius: '6px',
                              padding: '6px 10px',
                              fontSize: '12px',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
