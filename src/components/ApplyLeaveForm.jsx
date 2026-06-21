import { useState } from 'react';
import { employees, leaveTypes } from '../data.js';

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--color-border-strong)',
  background: '#fff',
  color: 'var(--color-ink)',
  fontSize: '14px',
};

const labelStyle = {
  display: 'block',
  fontSize: '13px',
  fontWeight: 600,
  color: 'var(--color-slate-light)',
  marginBottom: '6px',
};

const fieldWrapStyle = { marginBottom: '18px' };

function calcDays(from, to) {
  if (!from || !to) return 0;
  const f = new Date(from);
  const t = new Date(to);
  const diff = Math.round((t - f) / (1000 * 60 * 60 * 24)) + 1;
  return diff > 0 ? diff : 0;
}

export default function ApplyLeaveForm({ onSubmit }) {
  const [form, setForm] = useState({
    employeeId: '',
    leaveType: '',
    fromDate: '',
    toDate: '',
    reason: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  const days = calcDays(form.fromDate, form.toDate);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.employeeId) next.employeeId = 'Select your name.';
    if (!form.leaveType) next.leaveType = 'Select a leave type.';
    if (!form.fromDate) next.fromDate = 'Pick a start date.';
    if (!form.toDate) next.toDate = 'Pick an end date.';
    if (form.fromDate && form.toDate && form.toDate < form.fromDate) {
      next.toDate = 'End date cannot be before the start date.';
    }
    if (!form.reason.trim()) next.reason = 'Add a short reason.';
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const employee = employees.find((emp) => emp.id === form.employeeId);
    const newRequest = {
      id: `LR-${Math.floor(1000 + Math.random() * 9000)}`,
      employeeId: employee.id,
      employeeName: employee.name,
      department: employee.department,
      leaveType: form.leaveType,
      fromDate: form.fromDate,
      toDate: form.toDate,
      days,
      reason: form.reason.trim(),
      status: 'Pending',
      appliedOn: new Date().toISOString().slice(0, 10),
    };

    onSubmit(newRequest);
    setConfirmation(newRequest);
    setForm({ employeeId: '', leaveType: '', fromDate: '', toDate: '', reason: '' });
  }

  return (
    <div style={{ maxWidth: '620px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 800, margin: '0 0 6px', color: 'var(--color-ink)' }}>
          Apply for leave
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--color-muted)', margin: 0 }}>
          Fill in the details below. Your request goes to HR as <strong>Pending</strong> until reviewed.
        </p>
      </div>

      {confirmation && (
        <div
          style={{
            background: 'var(--color-approved-tint)',
            border: '1px solid #BBF7D0',
            borderRadius: 'var(--radius-md)',
            padding: '14px 16px',
            marginBottom: '20px',
            fontSize: '13.5px',
            color: '#166534',
          }}
        >
          Request <strong>{confirmation.id}</strong> submitted for {confirmation.employeeName} ({confirmation.days} day
          {confirmation.days !== 1 ? 's' : ''}). Check the Leave Dashboard tab to track its status.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '28px',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div style={fieldWrapStyle}>
          <label style={labelStyle} htmlFor="employeeId">Employee name</label>
          <select
            id="employeeId"
            style={{ ...inputStyle, borderColor: errors.employeeId ? 'var(--color-rejected)' : 'var(--color-border-strong)' }}
            value={form.employeeId}
            onChange={(e) => update('employeeId', e.target.value)}
          >
            <option value="">Select your name</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.name} — {emp.department}
              </option>
            ))}
          </select>
          {errors.employeeId && <ErrorText text={errors.employeeId} />}
        </div>

        <div style={fieldWrapStyle}>
          <label style={labelStyle} htmlFor="leaveType">Leave type</label>
          <select
            id="leaveType"
            style={{ ...inputStyle, borderColor: errors.leaveType ? 'var(--color-rejected)' : 'var(--color-border-strong)' }}
            value={form.leaveType}
            onChange={(e) => update('leaveType', e.target.value)}
          >
            <option value="">Select leave type</option>
            {leaveTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          {errors.leaveType && <ErrorText text={errors.leaveType} />}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '18px' }}>
          <div>
            <label style={labelStyle} htmlFor="fromDate">From date</label>
            <input
              id="fromDate"
              type="date"
              style={{ ...inputStyle, borderColor: errors.fromDate ? 'var(--color-rejected)' : 'var(--color-border-strong)' }}
              value={form.fromDate}
              onChange={(e) => update('fromDate', e.target.value)}
            />
            {errors.fromDate && <ErrorText text={errors.fromDate} />}
          </div>
          <div>
            <label style={labelStyle} htmlFor="toDate">To date</label>
            <input
              id="toDate"
              type="date"
              style={{ ...inputStyle, borderColor: errors.toDate ? 'var(--color-rejected)' : 'var(--color-border-strong)' }}
              value={form.toDate}
              onChange={(e) => update('toDate', e.target.value)}
            />
            {errors.toDate && <ErrorText text={errors.toDate} />}
          </div>
        </div>

        {days > 0 && (
          <div
            style={{
              fontSize: '13px',
              color: 'var(--color-primary-dark)',
              background: 'var(--color-primary-tint)',
              borderRadius: 'var(--radius-sm)',
              padding: '8px 12px',
              marginBottom: '18px',
              fontWeight: 600,
            }}
          >
            Total: {days} day{days !== 1 ? 's' : ''}
          </div>
        )}

        <div style={{ marginBottom: '24px' }}>
          <label style={labelStyle} htmlFor="reason">Reason</label>
          <textarea
            id="reason"
            rows={4}
            placeholder="Briefly describe the reason for this leave"
            style={{
              ...inputStyle,
              resize: 'vertical',
              fontFamily: 'inherit',
              borderColor: errors.reason ? 'var(--color-rejected)' : 'var(--color-border-strong)',
            }}
            value={form.reason}
            onChange={(e) => update('reason', e.target.value)}
          />
          {errors.reason && <ErrorText text={errors.reason} />}
        </div>

        <button
          type="submit"
          style={{
            background: 'var(--color-primary)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--radius-sm)',
            padding: '12px 22px',
            fontSize: '14.5px',
            fontWeight: 700,
            cursor: 'pointer',
            width: '100%',
          }}
        >
          Submit leave request
        </button>
      </form>
    </div>
  );
}

function ErrorText({ text }) {
  return (
    <div style={{ color: 'var(--color-rejected)', fontSize: '12.5px', marginTop: '5px', fontWeight: 500 }}>
      {text}
    </div>
  );
}
