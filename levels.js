'use strict';
// 每個興趣分枝的學習順序：四層，由內到外 入門 → 基礎 → 進階 → 深入。
// 同一分枝裡由淺入深排序；2026-12-04 起不上鎖，所有主題都能直接看。
// 排法：先放花時間少、不需要前備知識的，再放需要前一層概念或更多投入的。
const LEVEL_NAMES = ['入門', '基礎', '進階', '深入'];
const LEVELS = {
  sci: [['sleep', 'memory', 'weather'], ['microbiome', 'compound', 'botanic'], ['museum', 'evolution', 'soundsci'], ['blackhole', 'llm', 'stargaze']],
  tech: [['budget', 'video', 'platform'], ['lightroom', 'beatmaking', 'llm'], ['python', 'machinetranslation', 'chess'], ['website', 'arduino', 'blackhole']],
  biz: [['budget', 'coffeechain', 'marketing'], ['compound', 'behavecon', 'mealprep'], ['inflation', 'index', 'platform'], ['gametheory', 'python', 'marketstall']],
  psych: [['sleep', 'habit', 'meditation'], ['memory', 'behavecon', 'stoic'], ['bookclub', 'linguistics', 'chess'], ['gametheory', 'volunteer', 'detox']],
  phil: [['album', 'trolley'], ['stoic', 'meditation'], ['wabisabi', 'fallacy'], ['hero', 'zhuangzi']],
  lit: [['letter', 'paper', 'audiobook'], ['writing', 'usedbooks', 'poetry'], ['bookclub', 'openmic', 'hero'], ['origbook', 'zhuangzi']],
  lang: [['lyrics', 'etymology', 'chinesechar'], ['memory', 'japanese', 'foreignmenu'], ['english', 'calligraphy', 'linguistics'], ['poetry', 'machinetranslation', 'origbook']],
  hist: [['market', 'neighborhood', 'rock'], ['hiphop', 'chinesechar', 'museum'], ['impressionism', 'bauhaus', 'etymology'], ['hero', 'usedbooks', 'silkroad']],
  art: [['color', 'photowalk', 'movie', 'concert'], ['sketch', 'museum', 'impressionism', 'wabisabi'], ['bauhaus', 'watercolor', 'pottery', 'filmlang'], ['film', 'japanese', 'silkroad']],
  photo: [['photowalk', 'sunset', 'neighborhood'], ['color', 'nightmarket', 'baseball'], ['sunrise', 'lightroom', 'video'], ['film', 'stargaze', 'solotrip']],
  music: [['album', 'rock', 'hiphop'], ['concert', 'soundtrack', 'lyrics'], ['soundsci', 'beatmaking', 'dance'], ['guitar', 'piano', 'openmic']],
  craft: [['plants', 'letter', 'coffee'], ['sketch', 'cooking', 'pottery'], ['cookingclass', 'watercolor', 'bread'], ['calligraphy', 'arduino', 'marketstall']],
  food: [['market', 'coffeechain', 'teatasting'], ['nightmarket', 'cooking', 'coffee'], ['microbiome', 'foreignmenu', 'cookingclass'], ['mealprep', 'bread', 'sportmeal']],
  health: [['sleep', 'habit', 'meditation'], ['memory', 'microbiome', 'running'], ['swim', 'hiking', 'basketball'], ['strength', 'bouldering', 'detox']],
  sport: [['baseball', 'badminton', 'running'], ['cycling', 'dance', 'basketball'], ['swim', 'hiking', 'roadrace'], ['strength', 'bouldering', 'sportmeal']],
  nature: [['sunset', 'plants', 'neighborhood', 'weather'], ['photowalk', 'botanic', 'sunrise', 'running'], ['hiking', 'cycling', 'evolution', 'volunteer'], ['stargaze', 'solotrip', 'detox', 'camping']],
  // 2026-12-08 新領域（各 6 個起）
  math: [['puzzle', 'boardgame'], ['compound', 'fallacy', 'maps'], ['probability', 'datachart'], ['gametheory', 'chess']],
  space: [['moon', 'sunrise'], ['planetarium', 'solarsys'], ['stargaze', 'rocket'], ['blackhole']],
  med: [['sleep', 'senses'], ['memory', 'firstaid'], ['immune'], ['microbiome']],
  animal: [['animalwatch', 'dogs'], ['shelter', 'birding'], ['animalmind'], ['evolution']],
  society: [['dailylaw', 'volunteer', 'shelter'], ['firstaid', 'court'], ['sociology', 'urban'], ['behavecon', 'platform']],
  arch: [['neighborhood', 'lookbuilding'], ['archwalk', 'museum'], ['urban'], ['bauhaus']],
  cinema: [['movie', 'soundtrack'], ['animation', 'planetarium'], ['filmlang', 'filmfest'], ['hero']],
  news: [['paper', 'newsdiet'], ['medialit'], ['factcheck', 'datachart'], ['inflation']],
  radio: [['nightradio', 'podcast'], ['audiobook', 'radiohist'], ['english'], ['makepod']],
  social: [['feedclean', 'algorithm'], ['medialit', 'video', 'creator'], ['marketing', 'factcheck'], ['website', 'makepod']],
  game: [['boardcafe', 'puzzle'], ['boardgame', 'gamedesign'], ['probability', 'chess'], ['gametheory']],
  style: [['capsule', 'color'], ['fitbasics', 'fabric'], ['thrift'], ['styles']],
  travel: [['maps', 'foreignmenu'], ['taiwangeo', 'cycling'], ['solotrip', 'filmfest'], ['urban', 'silkroad']],
};
