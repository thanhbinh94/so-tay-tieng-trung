// What the hardware Back button should do (Capacitor/Android). Pure: state in, action out.
// 'close-card' | 'history-back' (inner page -> previous page) | 'home' (other tab root -> home tab) | 'exit'
export function backAction({ cardOpen, hash }) {
  if (cardOpen) return 'close-card';
  const parts = String(hash || '').replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'e' || parts[0] === 'l') return 'home'; // emergency and places pages: inner pages of the home tab
  if (parts.length > 1) return 'history-back';
  if (parts.length === 1 && parts[0] !== 's') return 'home';
  return 'exit';
}

// Quiet moment for taking over a new app version: on a tab root (not an inner page, not #/e or #/l), no card open.
export function isHome(hash, cardOpen) {
  const parts = String(hash || '').replace(/^#\/?/, '').split('/').filter(Boolean);
  return !cardOpen && parts.length <= 1 && parts[0] !== 'e' && parts[0] !== 'l';
}
