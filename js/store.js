// 저장 데이터: 기기 브라우저(localStorage)에 보관
export const K = 'ledger.v1';
export const D = {
  ledger: { entries: [], cats: ['FOOD', 'CAFE', 'LIVING', 'TRANSPORT', 'BILLS', 'CLASS', 'HOBBY', 'STYLE', 'ETC'] },
  set: { type: 'r', rw: 57, lw: 50, lh: 70, dpi: 203 },
};

const load = () => {
  try {
    const raw = localStorage.getItem(K);
    if (raw) return Object.assign(structuredClone(D), JSON.parse(raw));
    // 처음 열 때: RECEIPTS 앱(같은 주소)에 적어 둔 가계부와 출력 설정을 가져온다
    const old = JSON.parse(localStorage.getItem('receipts.v1') || '{}');
    const s = structuredClone(D);
    if (old.ledger && Array.isArray(old.ledger.entries)) s.ledger = old.ledger;
    if (old.set && old.set.type) s.set = old.set;
    return s;
  } catch (e) { return structuredClone(D); }
};

export const S = load();

/* LEDGER(새 가계부)에서 넘어온 내역. 이 기기의 기록(S)과 섞지 않고 이 탭에서만 쓴다.
   주소의 # 뒤에 담겨 오므로 서버로는 전송되지 않고, 읽은 즉시 주소에서 지운다. */
const LK = 'ledger.linked';
const readLink = () => {
  try {
    const h = location.hash.match(/^#from=([\w-]+)$/);
    if (!h) return JSON.parse(sessionStorage.getItem(LK));
    history.replaceState(null, '', location.pathname);
    const p = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(h[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
    const isDay = v => typeof v === 'string' && /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(v);
    if (!isDay(p.day) || !Array.isArray(p.list)) return null;
    const entries = p.list.slice(0, 3000).filter(e => Array.isArray(e) && isDay(e[0]) && e[1] > 0 && e[1] < 1e11)
      .map(([date, amount, cat], i) => ({ id: 'k' + i, date, item: '', amount: String(Math.round(amount)), cat: String(cat || '').slice(0, 20) }));
    return { day: p.day, mode: p.mode === 'day' ? 'day' : 'month', entries, cats: [...new Set([...(Array.isArray(p.cats) ? p.cats.slice(0, 50).map(c => String(c).slice(0, 20)) : []), ...entries.map(e => e.cat)])].filter(Boolean) };
  } catch (e) { return null; }
};
export let linked = readLink();
export const unlink = () => { linked = null; try { sessionStorage.removeItem(LK); } catch (e) {} };

export const save = () => {
  try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {}
  try { if (linked) sessionStorage.setItem(LK, JSON.stringify(linked)); } catch (e) {}
};
save();

// 백업 불러오기·전체 삭제: S 객체는 그대로 두고 내용만 바꾼다
export const replaceState = d => {
  for (const k of Object.keys(S)) delete S[k];
  Object.assign(S, structuredClone(D), d || {});
  save();
};
