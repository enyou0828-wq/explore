'use strict';
// 2026-12-08 領域重整（使用者回饋：領域更廣、哲學文學拆開、影像媒體拆細）：
// 「哲學文學」→ 哲學 phil＋文學 lit；「影像媒體」→ 電影 cinema、新聞 news、廣播 Podcast radio、網路影音 social；
// 2026-12-08 再加 穿搭 style（topics6.js）。另外新增 數學邏輯、天文太空、社會法律、建築城市、遊戲、醫學人體、動物寵物、旅行地理。新領域先各 6 個主題（topics4.js）。
// 這個檔要在 topics*.js、extra.js 之後載入：重設興趣清單，並改寫舊主題的標籤。
INTERESTS.length = 0;
INTERESTS.push(
  ['sci', '自然科學'], ['tech', '科技'], ['math', '數學邏輯'], ['space', '天文太空'], ['med', '醫學人體'], ['animal', '動物寵物'],
  ['psych', '心理'], ['phil', '哲學'], ['lit', '文學'], ['lang', '語言'], ['hist', '歷史'], ['society', '社會法律'], ['biz', '商業理財'],
  ['art', '藝術設計'], ['arch', '建築城市'], ['style', '穿搭'], ['photo', '攝影'], ['cinema', '電影'], ['news', '新聞'], ['radio', '廣播 Podcast'], ['social', '網路影音'],
  ['music', '音樂'], ['game', '遊戲'], ['craft', '手作'], ['food', '料理美食'], ['health', '健康'], ['sport', '運動'], ['nature', '自然戶外'], ['travel', '旅行地理'],
);
// 舊興趣代號 → 新代號（問卷選過「哲學文學」的人自動同時選哲學、文學；影像媒體同理）
const INTEREST_MAP = { phil: ['phil', 'lit'], media: ['cinema', 'news', 'radio', 'social'] };

// 舊主題的新標籤（整組取代）
const RETAG = {
  filmlang: ['cinema', 'art'],
  movie: ['cinema', 'art'],
  soundtrack: ['music', 'cinema'],
  hero: ['phil', 'cinema', 'lit', 'hist'],
  writing: ['lit'],
  video: ['social', 'tech', 'photo'],
  marketing: ['biz', 'social'],
  website: ['tech', 'social'],
  english: ['lang', 'radio'],
  openmic: ['music', 'lit'],
  solotrip: ['travel', 'photo', 'nature'],
  usedbooks: ['lit', 'hist'],
  letter: ['lit', 'craft'],
  bookclub: ['lit', 'psych'],
  origbook: ['lang', 'lit'],
  poetry: ['lang', 'lit'],
};
// 舊主題再補一個新領域（不動原有標籤）
const ADDTAG = {
  inflation: ['news'], gametheory: ['math', 'game'], compound: ['math'], chess: ['math', 'game'],
  blackhole: ['space'], stargaze: ['space'], sunrise: ['space'],
  platform: ['society'], volunteer: ['society'], behavecon: ['society'],
  bauhaus: ['arch'], neighborhood: ['arch'], museum: ['arch'],
  color: ['style'],
  sleep: ['med'], microbiome: ['med'], memory: ['med'],
  evolution: ['animal'],
  silkroad: ['travel'], foreignmenu: ['travel'], cycling: ['travel'],
};
TOPICS.forEach(t => {
  if (RETAG[t.id]) t.tags = RETAG[t.id].slice();
  else t.tags = t.tags.filter(g => g !== 'media');
  if (ADDTAG[t.id]) t.tags = [...new Set([...t.tags, ...ADDTAG[t.id]])];
});
