import React, { useState } from 'react';
import { Undo2 } from 'lucide-react';

// Unclaim controls inside the "who claimed this" pop-up: owner or the person who claimed it.
export default function ClaimActions({ canUnclaim, onUnclaim, onDone }) {
  const [confirming, setConfirming] = useState(false);
  if (!canUnclaim) {
    return (
      <p style={{ color: 'var(--muted)', fontSize: '0.78rem', textAlign: 'center', margin: '4px 0 0' }}>
        Only the wishlist owner, or the person who claimed this while signed in, can unclaim it.
      </p>
    );
  }
  if (!confirming) {
    return (
      <div style={{ textAlign: 'center' }}>
        <button onClick={() => setConfirming(true)} style={{ padding: '10px 18px', borderRadius: '10px', background: 'color-mix(in srgb, var(--bad) 12%, transparent)', border: '1px solid color-mix(in srgb, var(--bad) 40%, transparent)', color: '#fb7185', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Undo2 style={{ width: '14px', height: '14px' }} /> Unclaim This Item
        </button>
      </div>
    );
  }
  return (
    <div style={{ background: 'color-mix(in srgb, var(--bad) 8%, transparent)', border: '1px solid color-mix(in srgb, var(--bad) 25%, transparent)', borderRadius: '12px', padding: '14px', textAlign: 'center' }}>
      <div style={{ color: 'var(--bad)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '10px' }}>Make this gift available again?</div>
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
        <button onClick={() => setConfirming(false)} className="festive-btn-secondary" style={{ padding: '8px 16px' }}>Cancel</button>
        <button onClick={async () => { await onUnclaim(); onDone?.(); }} style={{ padding: '8px 16px', borderRadius: '10px', background: 'var(--bad)', border: 'none', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Yes, unclaim</button>
      </div>
    </div>
  );
}
