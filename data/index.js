// The one place the app (and the desktop site) reads phrasebook content from.
import GROUPS from './groups.js';
import airport from './sc-airport.js';
import train from './sc-train.js';
import ride from './sc-ride.js';
import hotel from './sc-hotel.js';
import food from './sc-food.js';
import shop from './sc-shop.js';
import sight from './sc-sight.js';
import ask from './sc-ask.js';
import pay from './sc-pay.js';
import phone from './sc-phone.js';
import health from './sc-health.js';
import sos from './sc-sos.js';
import more1 from './sc-more-1.js';
import more2 from './sc-more-2.js';
import more3 from './sc-more-3.js';
import EMERGENCY from './emergency.js';
import PLACES_DATA from './places.js';
import PLACES_GENERAL from './places-general.js';
import SPECIALS, { REGIONS } from './specials.js';
import STAGES from './stages.js';
import POINT from './point.js';
import SIGNS from './signs.js';
import vocab1 from './vocab-1.js';
import vocab2 from './vocab-2.js';
import vocab3 from './vocab-3.js';
import vocab4 from './vocab-4.js';
import vocab5 from './vocab-5.js';
import vocab6 from './vocab-6.js';

const SCENARIOS = [airport, train, ride, hotel, food, shop, sight, ask, pay, phone, health, sos, more1, more2, more3].flat();

// Base topics keep their order; an entry without a title adds items to its topic, one with a title is a new topic.
export function mergeVocab(base, extras) {
  const out = base.map((t) => ({ ...t, items: [...t.items] }));
  for (const e of extras) {
    const t = out.find((x) => x.topic === e.topic);
    if (t) t.items.push(...e.items);
    else if (e.title) out.push({ ...e, items: [...e.items] });
    else throw new Error('vocab: no such topic, and no title to make one: ' + e.topic);
  }
  return out;
}
const VOCAB = mergeVocab([...vocab1, ...vocab2], [...vocab3, ...vocab4, ...vocab5, ...vocab6]);
const PLACES = { helper: PLACES_DATA.helper, cities: PLACES_DATA.cities, general: PLACES_GENERAL };
export { SPECIALS, REGIONS, PLACES, GROUPS, SCENARIOS, STAGES, POINT, SIGNS, VOCAB, EMERGENCY };
