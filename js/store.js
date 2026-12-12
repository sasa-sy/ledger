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

export const save = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} };
save();

// 백업 불러오기·전체 삭제: S 객체는 그대로 두고 내용만 바꾼다
export const replaceState = d => {
  for (const k of Object.keys(S)) delete S[k];
  Object.assign(S, structuredClone(D), d || {});
  save();
};
