import React, { useState } from 'react';
import ProductLink from './ProductLink';
import {Gift, ExternalLink, CheckCircle2, RotateCcw, Award, Maximize2, X, Lock, Undo2} from 'lucide-react';
import confetti from 'canvas-confetti';
import { getRecommendation, INTERESTS, formatPrice } from '../utils/recommend';
import { useTheme } from '../ThemeContext';
import ClaimActions from './ClaimActions';

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80";

export default function QuizResult({ quizAnswers, wishlistItems, onClaimItem, onUnclaimItem, onRetakeQuiz, ownerName, canUnclaim }) {
  const theme = useTheme();
  const [claimingItem, setClaimingItem] = useState(null);
  const [claimerName, setClaimerName] = useState('');
  const [claimNote, setClaimNote] = useState('');
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  // Claim Details / Unclaim Modal states
  const [showClaimDetailsModal, setShowClaimDetailsModal] = useState(false);
  const [claimDetailsItem, setClaimDetailsItem] = useState(null);

  const { budget, interests = [] } = quizAnswers;

  const recommendation = getRecommendation(wishlistItems, quizAnswers);
  const recommendedItems = recommendation.items;
  const totalPrice = recommendation.total;
  const runnerUps = recommendation.runnerUps;
  const interestLabels = INTERESTS.filter(i => interests.includes(i.id)).map(i => i.label.replace(/^\S+\s/, '').toLowerCase());

  const handleOpenClaimModal = (item) => {
    setClaimingItem(item);
    setShowClaimModal(true);
  };

  const handleConfirmClaim = () => {
    if (!claimerName.trim()) return;
    
    confetti({
      particleCount: 120,
      spread: 80,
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
    <div style={{ maxWidth: '960px', margin: '40px auto', padding: '0 20px' }}>
      
      {/* Banner Result Title */}
      <div className="glass-card animate-fade-in" style={{ padding: '36px', textAlign: 'center', marginBottom: '32px', background: 'var(--surface)' }}>
        <div style={{ inlineSize: 'fit-content', margin: '0 auto 16px', padding: '8px 16px', background: 'color-mix(in srgb, var(--accent) 15%, transparent)', border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)', borderRadius: '9999px', display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 700 }}>
          {theme.matcher}
        </div>

        <h2 style={{ fontSize: '2.2rem', marginBottom: '12px' }} className="gold-gradient-text">
          {recommendation.type === 'bundle' 
            ? theme.bundleTitle(recommendedItems.length)
            : theme.soloTitle
          }
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto 20px' }}>
          Based on your target budget of <strong>${formatPrice(budget)}</strong> and interest in {interestLabels.length ? interestLabels.join(', ') : 'anything'}, here is what {ownerName || "I"} would love most!
        </p>

        {/* Total Cost Badge */}
        <div className="glass-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '10px 24px' }}>
          <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Total Cost:</span>
          <strong style={{ color: 'var(--ok)', fontSize: '1.4rem' }}>${formatPrice(totalPrice)}</strong>
          <span style={{ fontSize: '0.8rem', padding: '2px 8px', borderRadius: '6px', background: Math.abs(budget - totalPrice) <= 15 ? 'color-mix(in srgb, var(--ok) 20%, transparent)' : 'color-mix(in srgb, var(--accent) 20%, transparent)', color: Math.abs(budget - totalPrice) <= 15 ? 'var(--ok)' : 'var(--accent)' }}>
            {budget - totalPrice <= 10 ? 'Direct Match' : `$${formatPrice(budget - totalPrice)} under budget`}
          </span>
        </div>

        {recommendation.filled && (
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem', margin: '14px auto 0', maxWidth: '520px' }}>
            Filled up: a mix of big and small gifts that adds up to nearly your whole budget.
          </p>
        )}
        {recommendation.widened && (
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem', margin: '14px auto 0', maxWidth: '520px' }}>
            Your budget is bigger than the gifts picked for your tier can reach, so we included a few bigger wishlist items.
          </p>
        )}
        {recommendation.fellBack && (
          <p style={{ color: 'var(--accent)', fontSize: '0.85rem', margin: '14px auto 0', maxWidth: '520px' }}>
            We couldn't build a bundle close to ${budget}, so this is the closest single gift instead.
          </p>
        )}
        {recommendation.underBudget && (
          <p style={{ color: 'var(--accent)', fontSize: '0.85rem', margin: '14px auto 0', maxWidth: '520px' }}>
            Nothing on the list is close to ${budget} as a single gift, so this is the closest match. Try "Thoughtful Bundle" to combine items up to your budget.
          </p>
        )}
      </div>

      {/* Recommended Items Cards with Actual Photos */}
      <div style={{ display: 'grid', gridTemplateColumns: recommendedItems.length === 1 ? '1fr' : 'repeat(auto-fit, minmax(290px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        {recommendedItems.map(item => (
          <div key={item.id} className="glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%', border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)' }}>
            
            {/* Real Product Image Container */}
            <div 
              style={{ height: '260px', overflow: 'hidden', position: 'relative', background: '#090e1a', cursor: 'pointer' }}
              onClick={() => setPreviewImage(item)}
              title="Click to view full photo"
            >
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
              />
              
              {/* Badges */}
              <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'var(--surface)', padding: '4px 10px', borderRadius: '8px', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 700, border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)' }}>
                {item.priority}
              </div>

              <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'var(--bad)', color: '#fff', padding: '4px 12px', borderRadius: '8px', fontSize: '1rem', fontWeight: 800, }}>
                {item.estimated ? '~' : ''}${item.price}
              </div>

              <div style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'var(--overlay)', color: '#fff', padding: '4px 8px', borderRadius: '6px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Maximize2 style={{ width: '12px', height: '12px' }} />
                View Photo
              </div>
            </div>

            {/* Content Body */}
            <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--ok)', fontWeight: 700 }}>
                  {item.category}
                </span>
                <h3 style={{ fontSize: '1.3rem', marginTop: '6px', marginBottom: '10px', color: 'var(--ink)', lineHeight: 1.3 }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '20px', lineHeight: 1.5 }}>
                  {item.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
                {item.claimed ? (
                  <button
                    onClick={() => handleOpenClaimDetails(item)}
                    style={{ 
                      padding: '12px', 
                      background: 'color-mix(in srgb, var(--ok) 15%, transparent)', 
                      border: '1px solid color-mix(in srgb, var(--ok) 30%, transparent)', 
                      borderRadius: '12px', 
                      color: 'var(--ok)', 
                      textAlign: 'center', 
                      fontSize: '0.9rem', 
                      fontWeight: 700, 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      gap: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    title="Click to see who claimed this & manage"
                  >
                    <CheckCircle2 style={{ width: '18px', height: '18px' }} />
                    Claimed — Click for Details
                  </button>
                ) : (
                  <button 
                    onClick={() => handleOpenClaimModal(item)}
                    className="festive-btn-primary"
                    style={{ width: '100%' }}
                  >
                    <Gift style={{ width: '18px', height: '18px' }} />
                    Claim & Reserve This Gift!
                  </button>
                )}
                <ProductLink
                  item={item}
                  className="festive-btn-secondary"
                  style={{ width: '100%' }}
                  iconSize="16px"
                >
                  View Store / Product Link
                </ProductLink>

                {/* Photo Disclaimer Note */}
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', textAlign: 'center', marginTop: '4px', fontStyle: 'italic' }}>
                  Note: Display photos are previews. Click 'View Store Link' above for exact Amazon listing photos!
                </div>
              </div>

            </div>

          </div>
        ))}
      </div>

      {/* Runner Up Options Section */}
      {runnerUps.length > 0 && (
        <div className="glass-card" style={{ marginTop: '40px', padding: '24px' }}>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '16px', color: 'var(--ink-soft)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award style={{ width: '20px', height: '20px', color: 'var(--accent)' }} />
            Other Alternate Wishlist Gifts You Can Pick
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '14px' }}>
            {runnerUps.map(item => (
              <div key={item.id} className="glass-card" style={{ padding: '16px', display: 'flex', gap: '14px', alignItems: 'center' }}>
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
                  style={{ width: '64px', height: '64px', borderRadius: '10px', objectFit: 'cover' }} 
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h4 style={{ fontSize: '0.95rem', color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0 }}>
                    {item.title}
                  </h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                    <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '0.85rem' }}>{item.estimated ? '~' : ''}${item.price}</span>
                    <span style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>• {item.category}</span>
                  </div>
                </div>
                {item.claimed ? (
                  <button 
                    onClick={() => handleOpenClaimDetails(item)}
                    style={{ background: 'none', border: 'none', color: 'var(--ok)', cursor: 'pointer', padding: '6px' }}
                    title="Click to see claim details"
                  >
                    <CheckCircle2 style={{ width: '20px', height: '20px' }} />
                  </button>
                ) : (
                  <button 
                    onClick={() => handleOpenClaimModal(item)}
                    style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', padding: '6px' }}
                    title="Claim item"
                  >
                    <Gift style={{ width: '20px', height: '20px' }} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Retake Quiz Footer CTA */}
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <button onClick={onRetakeQuiz} className="festive-btn-secondary" style={{ background: 'var(--bg-card)' }}>
          <RotateCcw style={{ width: '16px', height: '16px' }} />
          Retake Quiz with Different Budget or Vibe
        </button>
      </div>

      {/* Photo Lightbox Modal */}
      {previewImage && (
        <div 
          onClick={() => setPreviewImage(null)}
          style={{ position: 'fixed', inset: 0, zIndex: 120, background: 'var(--overlay)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
        >
          <div style={{ position: 'relative', maxWidth: '700px', width: '100%', textCenter: 'center' }}>
            <button 
              onClick={() => setPreviewImage(null)}
              style={{ position: 'absolute', top: '-40px', right: '0', background: 'none', border: 'none', color: 'var(--ink)', cursor: 'pointer' }}
            >
              <X style={{ width: '28px', height: '28px' }} />
            </button>
            <img 
              src={previewImage.imageUrl} 
              alt={previewImage.title}
              onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK_IMAGE; }}
              style={{ width: '100%', maxHeight: '75vh', objectFit: 'contain', borderRadius: '16px', border: '2px solid color-mix(in srgb, var(--accent) 40%, transparent)' }}
            />
            <div style={{ marginTop: '12px', textAlign: 'center', color: 'var(--ink)', fontWeight: 700, fontSize: '1.2rem' }}>
              {previewImage.title} (${previewImage.price})
            </div>
          </div>
        </div>
      )}

      {/* Claim Modal */}
      {showClaimModal && claimingItem && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'var(--overlay)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '460px', padding: '28px', background: 'var(--surface)', border: '1px solid color-mix(in srgb, var(--accent) 40%, transparent)' }}>
            
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'color-mix(in srgb, var(--accent) 15%, transparent)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                <Gift style={{ width: '28px', height: '28px' }} />
              </div>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--ink)', marginBottom: '6px' }}>
                Reserve "{claimingItem.title}"
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
                Marking this item as claimed ensures nobody else picks up the same gift!
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--ink-soft)', marginBottom: '6px', fontWeight: 600 }}>
                  Your Name *
                </label>
                <input 
                  type="text"
                  placeholder={theme.claimerPlaceholder}
                  value={claimerName}
                  onChange={(e) => setClaimerName(e.target.value)}
                  style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', background: 'var(--tint)', border: '1px solid var(--line)', color: 'var(--ink)', fontSize: '0.95rem', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--ink-soft)', marginBottom: '6px', fontWeight: 600 }}>
                  {theme.messageLabel}
                </label>
                <textarea 
                  rows={3}
                  placeholder={theme.messagePlaceholder}
                  value={claimNote}
                  onChange={(e) => setClaimNote(e.target.value)}
                  style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', background: 'var(--tint)', border: '1px solid var(--line)', color: 'var(--ink)', fontSize: '0.9rem', outline: 'none', resize: 'none' }}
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
          <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '460px', padding: '28px', background: 'var(--surface)', border: '1px solid color-mix(in srgb, var(--ok) 40%, transparent)', position: 'relative' }}>
            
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
