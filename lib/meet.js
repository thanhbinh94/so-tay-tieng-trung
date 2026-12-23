// Meeting point sentence inside a card's Chinese text: 我们约好在<place>见面。 Pure, tested in tests/sotay-ui.test.js.
export const MEET = ['我们约好在', '见面。'];
const RE = /\n?我们约好在([^\n]*?)见面。?/;

export const getMeet = (zh) => RE.exec(zh)?.[1] || '';

export function setMeet(zh, place) {
  const p = place.trim();
  const line = p && '\n' + MEET[0] + p + MEET[1];
  return RE.test(zh) ? zh.replace(RE, () => line) : zh.trimEnd() + line;
}
