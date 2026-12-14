import React from 'react';

export const inputStyle = {
  width: '100%', padding: '12px 14px', borderRadius: '10px', background: 'var(--tint)',
  border: '1px solid var(--line)', color: 'var(--ink)', fontSize: '0.95rem', outline: 'none'
};

export function Field({ label, children, hint }) {
  return (
    <label style={{ display: 'block', marginBottom: '14px', textAlign: 'left' }}>
      <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--ink-soft)', marginBottom: '6px', fontWeight: 600 }}>{label}</span>
      {children}
      {hint && <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--muted)', marginTop: '4px' }}>{hint}</span>}
    </label>
  );
}

export function Notice({ children, tone = 'info', onClose }) {
  const colors = tone === 'error' ? ['color-mix(in srgb, var(--bad) 16%, transparent)', 'color-mix(in srgb, var(--bad) 50%, transparent)', 'var(--bad)'] : ['color-mix(in srgb, var(--accent) 14%, transparent)', 'color-mix(in srgb, var(--accent) 45%, transparent)', 'var(--ink-soft)'];
  return (
    <div role="status" style={{ background: colors[0], border: `1px solid ${colors[1]}`, color: colors[2], padding: '10px 14px', borderRadius: '12px', fontSize: '0.88rem', display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center' }}>
      <span>{children}</span>
      {onClose && <button onClick={onClose} aria-label="Dismiss" style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: '1.1rem' }}>×</button>}
    </div>
  );
}

export function Spinner({ label = 'Loading…' }) {
  return <div style={{ textAlign: 'center', color: 'var(--muted)', padding: '80px 20px' }}>{label}</div>;
}
