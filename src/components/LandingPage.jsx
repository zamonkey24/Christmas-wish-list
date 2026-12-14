import React from 'react';
import { THEMES } from '../ThemeContext';

const STEPS = [
  ['Make your list', 'Sign up and paste in links to the things you want. The name, photo and price get filled in for you.'],
  ['Send one link', 'Anyone with your link can open the list. They get saved to their account so they can come back.'],
  ['They take the quiz', 'A few questions about their budget and your taste, and it picks a gift. They claim it so nobody doubles up.']
];

const EXTRAS = [
  ['Catalog', 'Browse a few hundred gift ideas and add any of them to your list in a tap.'],
  ['Bloom', 'A chat assistant that suggests things for your list, searches the web, and adds any link you paste.'],
  ['Secret Santa', 'Draw names for a group. Everyone only sees the person they drew.']
];

// The public home page, for visitors who are not logged in.
export default function LandingPage({ onSignUp, onLogIn }) {
  const h2 = { fontSize: '1.5rem', margin: '0 0 18px' };
  return (
    <main style={{ flex: 1, position: 'relative', zIndex: 10 }}>
      <div className="glass-card" style={{ maxWidth: '980px', margin: '32px auto 24px', padding: '56px 40px 24px', width: 'calc(100% - 32px)' }}>

        <section style={{ maxWidth: '640px', marginBottom: '72px' }}>
          <p className="eyebrow" style={{ marginBottom: '14px' }}>Wishlists for people who hate guessing</p>
          <h1 style={{ fontSize: 'clamp(2.2rem, 6vw, 3.4rem)', lineHeight: 1.08, margin: '0 0 20px' }}>
            Tell people what you want, without the awkward texts.
          </h1>
          <p style={{ color: 'var(--ink-soft)', fontSize: '1.1rem', lineHeight: 1.6, margin: '0 0 28px' }}>
            GiftBloom is a wishlist you share with one link. Friends and family answer a few questions and get a suggestion that fits their budget, then claim it so you don't get two of the same thing.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button onClick={onSignUp} className="festive-btn-primary" style={{ padding: '12px 22px', fontSize: '1rem' }}>Make my wishlist</button>
            <button onClick={onLogIn} style={{ background: 'none', border: 'none', color: 'var(--ink)', fontWeight: 500, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '4px', fontSize: '1rem' }}>I already have one</button>
          </div>
        </section>

        <section style={{ marginBottom: '64px' }}>
          <h2 style={h2}>How it works</h2>
          <ol style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '0', borderTop: '1px solid var(--line)' }}>
            {STEPS.map(([title, text], i) => (
              <li key={title} style={{ padding: '22px 24px 22px 0', borderBottom: '1px solid var(--line)' }}>
                <div className="font-heading" style={{ color: 'var(--accent)', fontSize: '1.4rem', marginBottom: '6px' }}>{i + 1}.</div>
                <h3 style={{ fontSize: '1.1rem', margin: '0 0 6px' }}>{title}</h3>
                <p style={{ color: 'var(--ink-soft)', fontSize: '0.95rem', lineHeight: 1.55 }}>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section style={{ marginBottom: '64px' }}>
          <h2 style={h2}>Also in there</h2>
          <dl style={{ display: 'grid', gridTemplateColumns: 'minmax(110px, 160px) 1fr', gap: '14px 24px', maxWidth: '720px' }}>
            {EXTRAS.map(([name, text]) => (
              <React.Fragment key={name}>
                <dt style={{ fontWeight: 600 }}>{name}</dt>
                <dd style={{ color: 'var(--ink-soft)' }}>{text}</dd>
              </React.Fragment>
            ))}
          </dl>
        </section>

        <section style={{ marginBottom: '56px' }}>
          <h2 style={h2}>Pick a look for your list</h2>
          <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
            {Object.values(THEMES).map(t => (
              <div key={t.id} data-theme={t.id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: t.id === 'christmas' ? '#9b2c24' : t.id === 'birthday' ? '#8a5a12' : '#1f5c4d', display: 'inline-flex' }}><t.Logo size={26} /></span>
                <span><strong>{t.name}</strong> <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{t.blurb}</span></span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <footer style={{ padding: '24px', color: 'var(--muted)', fontSize: '0.85rem', background: 'rgba(255,255,255,0.92)', borderTop: '1px solid rgba(255,255,255,0.7)', textAlign: 'center' }}>
        GiftBloom
      </footer>
    </main>
  );
}
