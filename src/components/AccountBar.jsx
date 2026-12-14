import React from 'react';
import { useTheme } from '../ThemeContext';

// Top bar on every screen: signed out = Log in / Sign up on the right; signed in = tabs + account.
export default function AccountBar({ user, tab, sharedCount, authMode, onTab, onSignOut, onLogIn, onSignUp }) {
  const theme = useTheme();
  const link = (id, label, short) => (
    <button key={id} onClick={() => onTab(id)} className={`nav-link${tab === id ? ' active' : ''}`}>
      <span className="lbl-long">{label}</span>
      <span className="lbl-short">{short || label}</span>
    </button>
  );
  const quiet = { background: 'none', border: 'none', padding: '6px 4px', cursor: 'pointer', fontSize: '0.9rem', color: 'var(--muted)' };

  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 60, height: 'var(--accountbar-h)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '0 24px', background: 'rgba(255,255,255,0.78)', WebkitBackdropFilter: 'blur(16px)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.7)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '22px', minWidth: 0, height: '100%' }}>
        <button onClick={() => onTab('home')} aria-label="GiftBloom home" className="accountbar-home" style={{ display: 'flex', alignItems: 'center', gap: '9px', background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: 'var(--accent)' }}>
          <theme.Logo size={22} />
          <span className="font-heading accountbar-brand" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--ink)' }}>GiftBloom</span>
        </button>
        {user && (
          <nav className="accountbar-tabs" style={{ display: 'flex', height: '100%', alignItems: 'stretch' }}>
            {link('mine', 'My wishlist', 'Mine')}
            {link('catalog', 'Catalog')}
            {link('santa', 'Secret Santa', 'Santa')}
            {link('shared', `Shared with me${sharedCount ? ` (${sharedCount})` : ''}`, `Shared${sharedCount ? ` (${sharedCount})` : ''}`)}
          </nav>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}>
        {user ? (
          <>
            <button onClick={() => onTab('account')} style={{ ...quiet, color: tab === 'account' ? 'var(--ink)' : 'var(--muted)', fontWeight: tab === 'account' ? 600 : 400 }}>
              <span className="lbl-long" style={{ maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'inline-block', verticalAlign: 'bottom' }}>{user.name}</span>
            </button>
            <button onClick={onSignOut} style={quiet}>Sign out</button>
          </>
        ) : (
          <>
            <button onClick={onLogIn} style={{ ...quiet, color: authMode === 'login' ? 'var(--ink)' : 'var(--ink-soft)', fontWeight: 500 }}>Log in</button>
            <button onClick={onSignUp} className="festive-btn-primary" style={{ padding: '7px 14px', fontSize: '0.88rem' }}>Sign up</button>
          </>
        )}
      </div>
    </div>
  );
}
