import React from 'react';
import { useTheme } from '../ThemeContext';

// The top of an open wishlist: whose list it is, and the tabs for this list.
export default function Header({ currentView, setCurrentView, wishlistItems, ownerName, isOwner }) {
  const theme = useTheme();
  const claimedCount = wishlistItems.filter(i => i.claimed).length;
  const tab = (id, label) => (
    <button key={id} onClick={() => setCurrentView(id)} className={`nav-link${currentView === id ? ' active' : ''}`} style={{ padding: '10px 2px 8px', margin: '0 10px 0 0' }}>{label}</button>
  );

  return (
    <header style={{ position: 'sticky', top: 'var(--accountbar-h, 0px)', zIndex: 50, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(6px)', borderBottom: '1px solid rgba(255,255,255,0.6)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '18px 24px 0', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px 24px' }}>
        <div style={{ paddingBottom: '8px' }}>
          <h1 style={{ fontSize: '1.7rem', lineHeight: 1.15, margin: 0 }}>{theme.headerTitle(ownerName)}</h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--muted)', margin: '3px 0 0' }}>
            {isOwner ? 'This is what people see when you share your link.' : 'Take the quiz to find a gift that fits your budget.'}
          </p>
        </div>
        <nav style={{ display: 'flex', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          {tab('quiz', 'Gift quiz')}
          {tab('gallery', `All gifts (${wishlistItems.length})`)}
          {isOwner && tab('admin', 'Edit wishlist')}
          <span style={{ fontSize: '0.85rem', color: 'var(--muted)', padding: '10px 0 10px 8px' }}>{claimedCount} claimed</span>
        </nav>
      </div>
    </header>
  );
}
