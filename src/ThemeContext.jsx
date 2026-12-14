import React, { createContext, useContext } from 'react';

// Flat one-colour marks (no gradients).
export const BalloonLogo = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 5C20 5 12 14 12 25c0 11 10 21 20 25 10-4 20-14 20-25C52 14 44 5 32 5z" fill="currentColor" />
    <path d="M28 51l4-4 4 4z" fill="currentColor" />
    <path d="M32 51c-4 3 4 5 0 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
  </svg>
);

export const BloomLogo = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <rect x="9" y="26" width="46" height="30" rx="3" fill="currentColor" />
    <rect x="6" y="19" width="52" height="11" rx="3" fill="currentColor" />
    <rect x="29" y="19" width="6" height="37" fill="var(--surface)" />
    <path d="M32 19c-3-9-14-11-14-4s10 4 14 4zM32 19c3-9 14-11 14-4s-10 4-14 4z" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
  </svg>
);

export const TreeLogo = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 3l3 8h-6z" fill="#ffd23f" />
    <path d="M32 8l13 19H19z" fill="#2e9e5b" />
    <path d="M32 19l17 22H15z" fill="#238a4c" />
    <path d="M32 31l21 23H11z" fill="#1b7340" />
    <rect x="28" y="54" width="8" height="8" rx="1" fill="#8a4b1f" />
    <circle cx="26" cy="40" r="2.6" fill="#d9283a" />
    <circle cx="39" cy="46" r="2.6" fill="#ffd23f" />
    <circle cx="31" cy="24" r="2.2" fill="#d9283a" />
    <circle cx="22" cy="50" r="2.6" fill="#ffd23f" />
    <circle cx="42" cy="36" r="2.2" fill="#d9283a" />
  </svg>
);

const logoSvgString = (kind) => {
  if (kind === 'classic') {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><g fill='%231f5c4d'><ellipse cx='32' cy='18' rx='9' ry='15'/><ellipse cx='32' cy='18' rx='9' ry='15' transform='rotate(72 32 32)'/><ellipse cx='32' cy='18' rx='9' ry='15' transform='rotate(144 32 32)'/><ellipse cx='32' cy='18' rx='9' ry='15' transform='rotate(216 32 32)'/><ellipse cx='32' cy='18' rx='9' ry='15' transform='rotate(288 32 32)'/></g><circle cx='32' cy='32' r='8' fill='%230f172a'/><circle cx='32' cy='32' r='4' fill='%23e0e7ff'/></svg>";
  }
  if (kind === 'birthday') {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='%23fff3b0'/><stop offset='.5' stop-color='%23e6b422'/><stop offset='1' stop-color='%23b8860b'/></linearGradient></defs><path d='M32 4C19 4 11 14 11 25c0 12 11 22 21 26 10-4 21-14 21-26C53 14 45 4 32 4z' fill='url(%23g)'/><path d='M28 51l4-4 4 4z' fill='%23b8860b'/></svg>";
  }
  return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M32 6l-3 8h6z' fill='%23fbbf24'/><path d='M32 8l12 18H20z' fill='%2316a34a'/><path d='M32 18l16 22H16z' fill='%2315803d'/><path d='M32 30l20 22H12z' fill='%23166534'/><rect x='28' y='52' width='8' height='8' fill='%237c2d12'/></svg>";
};

export const THEMES = {
  classic: {
    id: 'classic',
    name: 'Classic',
    emoji: '',
    blurb: 'Plain green, nothing seasonal',
    Logo: BloomLogo,
    favicon: `data:image/svg+xml,${logoSvgString('classic')}`,
    pageTitle: 'GiftBloom | Wishlists made easy',
    headerTitle: (owner) => (owner ? `${owner}'s wishlist` : 'My wishlist'),
    badge: 'Wishlist',
    matcher: 'Result',
    bundleTitle: (n) => `A ${n}-gift bundle`,
    soloTitle: 'Our pick for you',
    galleryTitle: (owner) => `${owner ? `${owner}'s` : 'My'} wishlist`,
    adminTitle: 'Edit wishlist',
    secretGifter: 'Secret Gifter',
    claimerPlaceholder: 'e.g. Aunt Sarah or Cousin Leo',
    messageLabel: 'Optional Note / Message',
    messagePlaceholder: 'e.g. Got this for you!',
    closeDesc: 'Looking for a top wishlist item or the big main gift!',
    bestFitTitle: 'Best overall match',
    quizEmoji: '',
    footer: 'wishlist',
    description: 'Take the quiz to find the perfect gift from a personalized wishlist, matched to your budget and vibe.',
    particles: 'none'
  },
  christmas: {
    id: 'christmas',
    name: 'Christmas',
    emoji: '',
    blurb: 'Red, with snow',
    Logo: TreeLogo,
    favicon: `data:image/svg+xml,${logoSvgString('christmas')}`,
    pageTitle: "Santa's Wishlist Matcher | Personalized Christmas Quiz",
    headerTitle: (owner) => (owner ? `${owner}'s Christmas wishlist` : 'My Christmas wishlist'),
    badge: 'Christmas',
    matcher: 'Result',
    bundleTitle: (n) => `A ${n}-gift bundle`,
    soloTitle: 'Our pick for you',
    galleryTitle: (owner) => `${owner ? `${owner}'s` : 'My'} wishlist`,
    adminTitle: 'Edit wishlist',
    secretGifter: 'Secret Santa',
    claimerPlaceholder: 'e.g. Aunt Sarah or Cousin Leo',
    messageLabel: 'Optional Note / Warm Holiday Message',
    messagePlaceholder: 'e.g. Got this for you! Merry Christmas!',
    closeDesc: 'Looking for a top wishlist item or big main Christmas gift!',
    bestFitTitle: 'Best overall match',
    quizEmoji: '',
    footer: 'wishlist',
    description: 'Take the quiz to find the perfect Christmas gift from my personalized wishlist according to your budget and vibe!',
    particles: 'snow'
  },
  birthday: {
    id: 'birthday',
    name: 'Birthday',
    emoji: '',
    blurb: 'Warm gold',
    Logo: BalloonLogo,
    favicon: `data:image/svg+xml,${logoSvgString('birthday')}`,
    pageTitle: 'Birthday Wishlist Matcher | Personalized Gift Quiz',
    headerTitle: (owner) => (owner ? `${owner}'s birthday wishlist` : 'My birthday wishlist'),
    badge: 'Birthday',
    matcher: 'Result',
    bundleTitle: (n) => `A ${n}-gift bundle`,
    soloTitle: 'Our pick for you',
    galleryTitle: (owner) => `${owner ? `${owner}'s` : 'My'} wishlist`,
    adminTitle: 'Edit wishlist',
    secretGifter: 'Secret Gifter',
    claimerPlaceholder: 'e.g. Aunt Sarah or Cousin Leo',
    messageLabel: 'Optional Note / Warm Birthday Message',
    messagePlaceholder: 'e.g. Got this for you! Happy Birthday!',
    closeDesc: 'Looking for a top wishlist item or the big main birthday gift!',
    bestFitTitle: 'Best overall match',
    quizEmoji: '',
    footer: 'wishlist',
    description: 'Take the quiz to find the perfect birthday gift from my personalized wishlist according to your budget and vibe!',
    particles: 'sparkle'
  }
};

export const ThemeContext = createContext(THEMES.classic);
export const useTheme = () => useContext(ThemeContext);
