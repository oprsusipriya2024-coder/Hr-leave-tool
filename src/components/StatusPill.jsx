const statusConfig = {
  Approved: { dot: 'var(--color-approved)', text: 'var(--color-approved)', bg: 'var(--color-approved-tint)' },
  Pending: { dot: 'var(--color-pending)', text: 'var(--color-pending)', bg: 'var(--color-pending-tint)' },
  Rejected: { dot: 'var(--color-rejected)', text: 'var(--color-rejected)', bg: 'var(--color-rejected-tint)' },
};

export default function StatusPill({ status }) {
  const cfg = statusConfig[status] || statusConfig.Pending;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 10px',
        borderRadius: '999px',
        background: cfg.bg,
        color: cfg.text,
        fontSize: '12.5px',
        fontWeight: 600,
        letterSpacing: '0.01em',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: cfg.dot,
          flexShrink: 0,
        }}
      />
      {status}
    </span>
  );
}
