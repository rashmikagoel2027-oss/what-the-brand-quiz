import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const SB_URL = 'https://qobrkrzmmcvkminbjgbd.supabase.co';
export const SB_KEY = 'sb_publishable_S_2Qmje-V6tEEzExfAzhSg_3l-wA-KA';
export const sb = createClient(SB_URL, SB_KEY, { auth: { persistSession: false } });

export const QUESTION_SECONDS = 60;
export const TOTAL_Q = 20;
export const NO_BOARD_FROM = TOTAL_Q - 3; // no leaderboard after the last 3 questions (q_index 17, 18, 19)

// Correct answers are NOT in this file: they live only in the database.
const K = 'https://media.kahoot.it/';
export const QUESTIONS = [
  { q: "Guess this iconic Indian brand's logo!", a: ["Air India", "IndiGo", "Vistara", "Akasa Air"], img: K+'89be892e-9cee-40e7-b639-4c4e38342238', ans: K+'70402f2b-72cc-4843-b687-955b0d59ae06' },
  { q: "Zoomed logo (symbol only): which brand?", a: ["Twitter", "Telegram", "Barclays", "Skype"], img: K+'513c8331-af09-44bb-96ce-7601dc84a786', ans: K+'10c320fb-b837-47b9-85fc-c66c70425c40' },
  { q: "Zoomed logo (symbol only): which brand?", a: ["Zerodha", "Groww", "Upstox", "Paytm Money"], img: K+'31a6d904-f93e-4af8-a532-36759a91c488', ans: K+'60030a69-fb26-4cd4-b20c-24f89d0b842b' },
  { q: "Zoomed logo (symbol only): which brand?", a: ["Boeing", "Lufthansa", "Airbus", "Garuda Indonesia"], img: K+'e2cf6a63-fdb6-4e97-bef2-e6ea87a7384c', ans: K+'a7d30842-1c3c-4894-a151-57f98095abb2' },
  { q: "Hero Honda: 'Fill it, shut it, ___ it'", a: ["ride", "forget", "burn", "tank"] },
  { q: "'Beauty for all' is which brand's founding mission?", a: ["L'Oreal", "Fenty Beauty", "Huda Beauty", "MAC"] },
  { q: "Which brand's tagline is 'Drinks and Memories'?", a: ["Real", "Raw Pressery", "B Natural", "Paper Boat"] },
  { q: "'Murder Your Thirst' is which water brand's tagline?", a: ["Evian", "Fiji", "Liquid Death", "Boxed Water"] },
  { q: "boAt: 'Plug into ___'", a: ["Rhythm", "Nirvana", "Bliss", "Sound"] },
  { q: "Which Shark Tank-born brand did PepsiCo agree to buy for $1.95 billion?", a: ["Olipop", "Spindrift", "Culture Pop", "Poppi"] },
  { q: "What is Reddit's alien mascot called?", a: ["Wumpus", "Snoo", "Clyde", "Ghostface Chillah"] },
  { q: "Which brand's purpose is 'Goodness Inside'?", a: ["Plum", "Mamaearth", "mCaffeine", "Sugar Cosmetics"] },
  { q: "'Dumb Ways to Die' was made for which city's metro?", a: ["Sydney", "London", "Melbourne", "Singapore"] },
  { q: "Which app's mascot died after being hit by a Cybertruck?", a: ["Snapchat", "Bumble", "Duolingo", "Tinder"] },
  { q: "In which year was the Amul girl created?", a: ["1985", "1966", "1957", "1976"] },
  { q: "In CRED's ad, Rahul Dravid screams he is the 'gunda' of which area?", a: ["Koramangala", "HSR Layout", "Whitefield", "Indiranagar"] },
  { q: "Which shopping app's Super Bowl ad said 'Shop like a billionaire'?", a: ["Shein", "AliExpress", "Wish", "Temu"] },
  { q: "Which brand's 2024 mattress ad campaign is called 'Gaddagiri'?", a: ["Wakefit", "Sleepwell", "Duroflex", "The Sleep Company"] },
  { q: "What is the Michelin Man's name?", a: ["Bidon", "Pneumo", "Bibendum", "Gaston"] },
  { q: "Which brand's tagline is 'Belong Anywhere'?", a: ["Booking.com", "Airbnb", "OYO", "Expedia"] },
];

export const AVATARS = [
  ['🦊', '#ff8a3d'], ['🐼', '#7c8794'], ['🐯', '#f5a623'], ['🦁', '#e8b04a'],
  ['🐸', '#4caf50'], ['🐵', '#a0522d'], ['🐨', '#8e9aaf'], ['🐙', '#e0457b'],
  ['🦄', '#b57edc'], ['🐧', '#3a6ea5'], ['🐰', '#f28fad'], ['🐶', '#c58b4e'],
  ['🐱', '#ffb347'], ['🦉', '#8d6e63'], ['🐢', '#26a69a'], ['🐝', '#fdd835'],
];

export const OPTION_COLORS = ['#e21b3c', '#1368ce', '#d89e00', '#26890c'];
export const SHAPES = [
  '<svg viewBox="0 0 32 32"><path d="M16 4 30 28H2z" fill="#fff"/></svg>',
  '<svg viewBox="0 0 32 32"><path d="M16 2 30 16 16 30 2 16z" fill="#fff"/></svg>',
  '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#fff"/></svg>',
  '<svg viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" fill="#fff"/></svg>',
];

export const $ = (s, el = document) => el.querySelector(s);
export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
export function avatarHtml(i, size = 56) {
  const [e, c] = AVATARS[i] || AVATARS[0];
  return `<span class="avatar" style="width:${size}px;height:${size}px;background:${c};font-size:${Math.round(size * 0.58)}px">${e}</span>`;
}
export function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'], v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export async function rpc(name, args = {}) {
  const { data, error } = await sb.rpc(name, args);
  if (error) throw new Error(error.message || 'Something went wrong');
  return data;
}

// Clock offset between this device and the database, so every screen counts down the same 60 seconds.
let offset = 0;
export function setServerNow(iso) { if (iso) offset = new Date(iso).getTime() - Date.now(); }
export function serverNow() { return Date.now() + offset; }
export function secondsLeft(startedIso) {
  if (!startedIso) return QUESTION_SECONDS;
  const el = (serverNow() - new Date(startedIso).getTime()) / 1000;
  return Math.max(0, QUESTION_SECONDS - el);
}

// Watch one game: realtime push, plus a light poll in case a phone's connection drops.
export function watchGame(gameId, onState, pollMs = 3000) {
  let stopped = false;
  const pull = async () => {
    try { const s = await rpc('get_state', { p_game: gameId }); if (s && !stopped) { setServerNow(s.server_now); onState(s); } } catch (e) { /* retry on next tick */ }
  };
  const ch = sb.channel('game-' + gameId)
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'games', filter: 'id=eq.' + gameId }, () => pull())
    .subscribe();
  pull();
  const t = setInterval(pull, pollMs);
  return { pull, stop() { stopped = true; clearInterval(t); sb.removeChannel(ch); } };
}

export function store(key, val) { try { val === undefined ? localStorage.removeItem(key) : localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
export function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
