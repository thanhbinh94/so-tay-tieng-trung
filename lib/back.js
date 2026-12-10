// What the hardware Back button should do (Capacitor/Android). Pure: state in, action out.
// 'close-card' | 'history-back' (inner page -> previous page) | 'home' (other tab root -> home tab) | 'exit'
export function backAction({ cardOpen, hash }) {
  if (cardOpen) return 'close-card';
  const parts = String(hash || '').replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts.length > 1) return 'history-back';
  if (parts.length === 1 && parts[0] !== 's') return 'home';
  return 'exit';
}
