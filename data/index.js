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
import STAGES from './stages.js';
import POINT from './point.js';
import SIGNS from './signs.js';
import vocab1 from './vocab-1.js';
import vocab2 from './vocab-2.js';

const SCENARIOS = [airport, train, ride, hotel, food, shop, sight, ask, pay, phone, health, sos].flat();
const VOCAB = [...vocab1, ...vocab2];
export { GROUPS, SCENARIOS, STAGES, POINT, SIGNS, VOCAB };
