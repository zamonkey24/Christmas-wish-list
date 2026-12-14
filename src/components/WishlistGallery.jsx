import React, { useState } from 'react';
import { Search, Filter, ExternalLink, Gift, CheckCircle2, Sparkles, Lock, KeyRound, X, Undo2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import ProductLink from './ProductLink';
import { useTheme } from '../ThemeContext';
import ClaimActions from './ClaimActions';

export default function WishlistGallery({ wishlistItems, onClaimItem, onUnclaimItem, ownerName, canUnclaim }) {
  const theme = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [claimFilter, setClaimFilter] = useState('all'); // all, available, claimed
  const [sortBy, setSortBy] = useState('priority'); // priority, price-asc, price-desc

  // Claim Modal states
  const [claimingItem, setClaimingItem] = useState(null);
  const [claimerName, setClaimerName] = useState('');
  const [claimNote, setClaimNote] = useState('');
  const [showClaimModal, setShowClaimModal] = useState(false);

  // Claim Details / Unclaim Modal states
  const [showClaimDetailsModal, setShowClaimDetailsModal] = useState(false);
  const [claimDetailsItem, setClaimDetailsItem] = useState(null);

  const categories = ['All', 'Family', 'Tech & Gadgets', 'Cozy & Home', 'Fun & Games', 'Experiences & Activities', 'Creative & Books', 'Everyday Essentials'];

  const filteredItems = wishlistItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesClaim = claimFilter === 'all' 
      ? true 
      : claimFilter === 'available' ? !item.claimed : item.claimed;

    return matchesSearch && matchesCategory && matchesClaim;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    // Priority order fallback
    return a.id.localeCompare(b.id);
  });

  const handleOpenClaimModal = (item) => {
    setClaimingItem(item);
    setShowClaimModal(true);
  };

  const handleConfirmClaim = () => {
    if (!claimerName.trim()) return;

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    onClaimItem(claimingItem.id, claimerName.trim(), claimNote.trim());
    setShowClaimModal(false);
    setClaimerName('');
    setClaimNote('');
  };

  const handleOpenClaimDetails = (item) => {
    setClaimDetailsItem(item);
    setShowClaimDetailsModal(true);
  };


  return (
    <div style={{ maxWidth: '1140px', margin: '30px auto', padding: '0 20px' }}>
      
      {/* Title & Stats */}
      <div className="glass-card" style={{ marginBottom: '28px', padding: '22px 26px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '6px' }} className="gold-gradient-text">
            {theme.galleryTitle(ownerName)}
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.95rem', marginBottom: '8px' }}>
            Browse all requested items, filter by budget or category, or claim a gift directly!
          </p>
          <div className="glass-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', fontSize: '0.8rem', color: 'var(--accent)', background: 'color-mix(in srgb, var(--accent) 10%, transparent)', borderColor: 'color-mix(in srgb, var(--accent) 25%, transparent)' }}>
            <strong>Photo Disclaimer:</strong> Website photos are illustrative previews. Click 'View Product Link' to view exact Amazon listing photos!
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="glass-card" style={{ padding: '20px', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {/* Top Controls: Search & Selects */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
          
          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <Search style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: 'var(--muted)' }} />
            <input 
              type="text"
              placeholder="Search gifts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '10px 14px 10px 42px', borderRadius: '12px', background: 'var(--tint)', border: '1px solid var(--line)', color: 'var(--ink)', fontSize: '0.9rem', outline: 'none' }}
            />
          </div>

          {/* Sort Select */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ padding: '10px 14px', borderRadius: '12px', background: 'var(--surface)', border: '1px solid var(--line)', color: 'var(--ink)', fontSize: '0.9rem', outline: 'none', cursor: 'pointer' }}
          >
            <option value="priority">Sort by Priority</option>
            <option value="price-asc">Price: Low to High ($)</option>
            <option value="price-desc">Price: High to Low ($$$)</option>
          </select>

          {/* Status Filter */}
          <div style={{ display: 'flex', borderRadius: '12px', background: 'var(--tint)', padding: '3px', border: '1px solid var(--line)' }}>
            {[
              { id: 'all', label: 'All' },
              { id: 'available', label: 'Available' },
              { id: 'claimed', label: 'Claimed' }
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setClaimFilter(f.id)}
                style={{
                  flex: 1,
                  padding: '6px 12px',
                  borderRadius: '10px',
                  border: 'none',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: claimFilter === f.id ? 'var(--accent)' : 'transparent',
                  color: claimFilter === f.id ? 'var(--accent-ink)' : 'var(--muted)'
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="glass-pill"
              style={{
                padding: '6px 14px',
                fontSize: '0.8rem',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                background: selectedCategory === cat ? 'color-mix(in srgb, var(--accent) 20%, transparent)' : undefined,
                color: selectedCategory === cat ? 'var(--accent)' : 'var(--ink-soft)',
                borderColor: selectedCategory === cat ? 'var(--accent)' : undefined
              }}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Wishlist Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="glass-card" style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--muted)' }}>
          <Gift style={{ width: '48px', height: '48px', color: 'var(--muted)', margin: '0 auto 12px' }} />
          <h3 style={{ color: 'var(--ink-soft)', marginBottom: '4px' }}>No gifts match your current filter</h3>
          <p style={{ fontSize: '0.9rem' }}>Try searching another term or resetting your category filter!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '22px' }}>
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="glass-card animate-fade-in" 
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                overflow: 'hidden',
                opacity: item.claimed ? 0.75 : 1
              }}
            >
              <div style={{ height: '180px', position: 'relative', overflow: 'hidden' }}>
                <img 
                  src={item.imageUrl} 
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
                <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'var(--surface)', border: '1px solid var(--line)', padding: '3px 8px', borderRadius: '6px', color: 'var(--ink)', fontSize: '0.75rem', fontWeight: 700 }}>
                  {item.priority}
                </div>
                <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'var(--bad)', color: '#fff', padding: '3px 10px', borderRadius: '6px', fontWeight: 800, fontSize: '0.9rem' }}>
                  {item.estimated ? '~' : ''}${item.price}
                </div>
              </div>

              <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--ok)', fontWeight: 700, textTransform: 'uppercase' }}>
                    {item.category}
                  </span>
                  <h3 style={{ fontSize: '1.1rem', margin: '6px 0 8px', color: 'var(--ink)', lineHeight: 1.3 }}>
                    {item.title}
                  </h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '16px', lineHeight: 1.4 }}>
                    {item.description}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {item.claimed ? (
                    <button
                      onClick={() => handleOpenClaimDetails(item)}
                      style={{ 
                        padding: '8px 12px', 
                        background: 'color-mix(in srgb, var(--ok) 15%, transparent)', 
                        border: '1px solid color-mix(in srgb, var(--ok) 30%, transparent)', 
                        borderRadius: '10px', 
                        color: 'var(--ok)', 
                        textAlign: 'center', 
                        fontSize: '0.85rem', 
                        fontWeight: 700, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        gap: '6px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      title="Click to see who claimed this & manage"
                    >
                      <CheckCircle2 style={{ width: '16px', height: '16px' }} />
                      Claimed — Click for Details
                    </button>
                  ) : (
                    <button
                      onClick={() => handleOpenClaimModal(item)}
                      className="festive-btn-primary"
                      style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                    >
                      <Gift style={{ width: '16px', height: '16px' }} />
                      Claim Gift
                    </button>
                  )}
                  <ProductLink
                    item={item}
                    className="festive-btn-secondary"
                    style={{ padding: '8px 16px', fontSize: '0.85rem' }}
                    iconSize="14px"
                  >
                    View Product Link
                  </ProductLink>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      {/* Claim Modal */}
      {showClaimModal && claimingItem && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'var(--overlay)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '440px', padding: '28px', background: 'var(--surface)', border: '1px solid color-mix(in srgb, var(--accent) 40%, transparent)' }}>
            
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--ink)', marginBottom: '6px' }}>
                Claim "{claimingItem.title}"
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
                Enter your name so the gift owner knows this item is reserved!
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--ink-soft)', marginBottom: '6px', fontWeight: 600 }}>
                  Your Name *
                </label>
                <input 
                  type="text"
                  placeholder="e.g. Uncle Bob or Cousin Jane"
                  value={claimerName}
                  onChange={(e) => setClaimerName(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', background: 'var(--tint)', border: '1px solid var(--line)', color: 'var(--ink)', fontSize: '0.9rem', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--ink-soft)', marginBottom: '6px', fontWeight: 600 }}>
                  Optional Note
                </label>
                <textarea 
                  rows={3}
                  placeholder="e.g. Excited to get this for you!"
                  value={claimNote}
                  onChange={(e) => setClaimNote(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', background: 'var(--tint)', border: '1px solid var(--line)', color: 'var(--ink)', fontSize: '0.85rem', outline: 'none', resize: 'none' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => setShowClaimModal(false)}
                className="festive-btn-secondary"
                style={{ flex: 1 }}
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirmClaim}
                disabled={!claimerName.trim()}
                className="festive-btn-primary"
                style={{ flex: 1, opacity: !claimerName.trim() ? 0.5 : 1 }}
              >
                Confirm Claim
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Claim Details / Unclaim Modal */}
      {showClaimDetailsModal && claimDetailsItem && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'var(--overlay)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '460px', padding: '28px', background: 'var(--surface)', border: '1px solid color-mix(in srgb, var(--ok) 40%, transparent)' }}>
            
            {/* Close button */}
            <button
              onClick={() => setShowClaimDetailsModal(false)}
              style={{ position: 'absolute', top: '12px', right: '12px', background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}
            >
              <X style={{ width: '20px', height: '20px' }} />
            </button>

            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'color-mix(in srgb, var(--ok) 15%, transparent)', color: 'var(--ok)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                <CheckCircle2 style={{ width: '28px', height: '28px' }} />
              </div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--ink)', marginBottom: '4px' }}>
                Claim Details
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
                "{claimDetailsItem.title}"
              </p>
            </div>

            {/* Claim Info Card */}
            <div style={{ background: 'color-mix(in srgb, var(--ok) 8%, transparent)', border: '1px solid color-mix(in srgb, var(--ok) 20%, transparent)', borderRadius: '12px', padding: '16px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>Claimed By:</span>
                <span style={{ color: 'var(--ok)', fontWeight: 700, fontSize: '1rem' }}>
                  {claimDetailsItem.claimedBy || theme.secretGifter}
                </span>
              </div>
              {claimDetailsItem.claimedNote && (
                <div style={{ marginTop: '8px' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>Note:</span>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '0.9rem', marginTop: '4px', fontStyle: 'italic', lineHeight: 1.4 }}>
                    "{claimDetailsItem.claimedNote}"
                  </p>
                </div>
              )}
            </div>

            {/* Unclaim: the wishlist owner, or whoever claimed it while signed in */}
            <ClaimActions
              canUnclaim={canUnclaim(claimDetailsItem)}
              onUnclaim={() => onUnclaimItem(claimDetailsItem.id)}
              onDone={() => setShowClaimDetailsModal(false)}
            />

            {/* Close Modal Button */}
            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button 
                onClick={() => setShowClaimDetailsModal(false)}
                className="festive-btn-secondary"
                style={{ fontSize: '0.85rem' }}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
