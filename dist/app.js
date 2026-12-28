'use strict';

const lesson8Words = [
  ['新しい','あたらしい','atarashii','mới'],
  ['新聞','しんぶん','shinbun','báo, tờ báo'],
  ['新車','しんしゃ','shinsha','xe mới'],
  ['新年','しんねん','shinnen','năm mới'],
  ['古い','ふるい','furui','cũ'],
  ['古本','ふるほん','furuhon','sách cũ'],
  ['中古車','ちゅうこしゃ','chuukosha','xe đã qua sử dụng'],
  ['長い','ながい','nagai','dài'],
  ['長男','ちょうなん','chounan','con trai trưởng'],
  ['学長','がくちょう','gakuchou','hiệu trưởng trường đại học'],
  ['短い','みじかい','mijikai','ngắn'],
  ['短時間','たんじかん','tanjikan','thời gian ngắn'],
  ['短大','たんだい','tandai','trường cao đẳng hệ ngắn hạn'],
  ['高い','たかい','takai','cao, đắt'],
  ['高橋','たかはし','takahashi','Takahashi (họ người Nhật)'],
  ['高校','こうこう','koukou','trường trung học phổ thông'],
  ['高速','こうそく','kousoku','tốc độ cao'],
  ['安い','やすい','yasui','rẻ'],
  ['安売り','やすうり','yasuuri','bán giá rẻ, bán giảm giá'],
  ['安心する','あんしんする','anshin suru','yên tâm, an lòng'],
  ['安全な','あんぜんな','anzen na','an toàn'],
  ['低い','ひくい','hikui','thấp'],
  ['低温','ていおん','teion','nhiệt độ thấp'],
  ['低下する','ていかする','teika suru','giảm xuống, suy giảm'],
  ['暗い','くらい','kurai','tối, thiếu sáng'],
  ['暗室','あんしつ','anshitsu','buồng tối (rửa ảnh)'],
  ['多い','おおい','ooi','nhiều'],
  ['多数','たすう','tasuu','số đông, đa số'],
  ['多少','たしょう','tashou','ít nhiều, phần nào'],
  ['少ない','すくない','sukunai','ít, ít về số lượng'],
  ['少し','すこし','sukoshi','một chút'],
  ['少年','しょうねん','shounen','thiếu niên nam'],
  ['少女','しょうじょ','shoujo','thiếu nữ, bé gái'],
];

const lesson9Words = [
  ['行く','いく','iku','đi'],
  ['行う','おこなう','okonau','tổ chức, tiến hành'],
  ['旅行する','りょこうする','ryokou suru','đi du lịch'],
  ['二行目','にぎょうめ','nigyoume','dòng thứ hai'],
  ['来る','くる','kuru','đến'],
  ['来月','らいげつ','raigetsu','tháng sau, tháng tới'],
  ['来年','らいねん','rainen','năm sau, năm tới'],
  ['来日する','らいにちする','rainichi suru','đến Nhật Bản'],
  ['帰る','かえる','kaeru','trở về'],
  ['帰す','かえす','kaesu','cho ai đó về, để ai đó trở về'],
  ['帰国する','きこくする','kikoku suru','về nước'],
  ['食べる','たべる','taberu','ăn'],
  ['食べ物','たべもの','tabemono','đồ ăn, thức ăn'],
  ['食事','しょくじ','shokuji','bữa ăn, việc ăn uống'],
  ['夕食','ゆうしょく','yuushoku','bữa tối'],
  ['飲む','のむ','nomu','uống'],
  ['飲み物','のみもの','nomimono','đồ uống'],
  ['飲酒','いんしゅ','inshu','việc uống rượu bia'],
  ['見る','みる','miru','xem, nhìn'],
  ['見せる','みせる','miseru','cho xem, cho nhìn thấy'],
  ['意見','いけん','iken','ý kiến'],
  ['見物する','けんぶつする','kenbutsu suru','tham quan học hỏi'],
  ['聞く','きく','kiku','nghe, lắng nghe'],
  ['聞こえる','きこえる','kikoeru','nghe thấy, có thể nghe thấy'],
  ['新聞','しんぶん','shinbun','báo, tờ báo'],
  ['読む','よむ','yomu','đọc'],
  ['読み','よみ','yomi','việc đọc, cách đọc'],
  ['読書','どくしょ','dokusho','việc đọc sách'],
  ['読者','どくしゃ','dokusha','độc giả'],
  ['書く','かく','kaku','viết'],
  ['下書き','したがき','shitagaki','bản viết nháp, bản phác thảo'],
  ['書店','しょてん','shoten','nhà sách, cửa hàng sách'],
  ['書道','しょどう','shodou','thư pháp'],
  ['話す','はなす','hanasu','nói, nói chuyện'],
  ['話','はなし','hanashi','câu chuyện, cuộc nói chuyện'],
  ['会話','かいわ','kaiwa','hội thoại'],
  ['電話','でんわ','denwa','điện thoại, cuộc gọi'],
];

const lesson10Words = [
  ['朝','あさ','asa','buổi sáng'],
  ['朝日','あさひ','asahi','mặt trời buổi sáng'],
  ['朝食','ちょうしょく','choushoku','bữa sáng'],
  ['昼','ひる','hiru','buổi trưa, ban ngày'],
  ['昼休み','ひるやすみ','hiruyasumi','giờ nghỉ trưa'],
  ['昼寝','ひるね','hirune','giấc ngủ trưa'],
  ['昼食','ちゅうしょく','chuushoku','bữa trưa'],
  ['夜','よる','yoru','ban đêm'],
  ['夜中','よなか','yonaka','giữa đêm, nửa đêm'],
  ['夜食','やしょく','yashoku','bữa ăn khuya'],
  ['今夜','こんや','konya','tối nay'],
  ['晩','ばん','ban','buổi tối'],
  ['晩御飯','ばんごはん','bangohan','bữa tối'],
  ['今晩','こんばん','konban','tối nay'],
  ['夕べ','ゆうべ','yuube','tối qua'],
  ['夕食','ゆうしょく','yuushoku','bữa tối'],
  ['七夕','たなばた','tanabata','lễ Thất Tịch (Tanabata)'],
];

const lesson10AdditionalWords = [
  ['書き方','かきかた','kakikata','cách viết'],
  ['夕方','ゆうがた','yuugata','chiều tối, lúc chạng vạng'],
  ['方法','ほうほう','houhou','phương pháp, cách làm'],
  ['午前','ごぜん','gozen','buổi sáng, a.m.'],
  ['午後','ごご','gogo','buổi chiều, p.m.'],
  ['正午','しょうご','shougo','đúng 12 giờ trưa'],
  ['前','まえ','mae','trước, phía trước'],
  ['〜年前','ねんまえ','nenmae','cách đây … năm'],
  ['前半','ぜんはん','zenhan','nửa đầu'],
  ['前方','ぜんぽう','zenpou','ở phía trước, về phía trước'],
  ['後','あと','ato','sau, sau đó'],
  ['後','うしろ','ushiro','phía sau, đằng sau'],
  ['〜年後','ねんご','nengo','… năm sau'],
  ['後半','こうはん','kouhan','nửa sau'],
  ['毎日','まいにち','mainichi','hằng ngày'],
  ['毎週','まいしゅう','maishuu','hằng tuần'],
  ['毎月','まいげつ／まいつき','maigetsu / maitsuki','hằng tháng'],
  ['毎年','まいねん／まいとし','mainen / maitoshi','hằng năm'],
];

const icons = {
  plus:'<path d="M12 5v14M5 12h14"/>',
  chart:'<path d="M4 18V6m0 12h16M8 14v-3m4 3V7m4 7V9"/>',
  save:'<path d="M6 3h9l4 4v14H5V3zM9 3v6h6V3M8 21v-7h8v7"/>',
  sound:'<path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
  cards:'<rect x="4" y="5" width="15" height="14" rx="2"/><path d="M8 10h7m-7 4h5m11-7v10"/>',
  quiz:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  pen:'<path d="m14 6 4 4M4 20l4-.8L20 7l-4-4L4 15z"/>',
  list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  flag:'<path d="M5 21V4c6-4 8 4 14 0v10c-6 4-8-4-14 0"/>',
  shuffle:'<path d="M3 7h4l10 10h4m-4-4 4 4-4 4M3 17h4l3-3m4-4 3-3h4m-4-4 4 4-4 4"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  book:'<path d="M12 6c-2-2-5-2-9-2v15c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2v15"/>',
};
const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + '</svg>';
const $ = selector => document.querySelector(selector);
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const jp = (value, extra = '') => '<span lang="ja" class="jp ' + extra + '">' + escape(value) + '</span>';
const wordData = ([kanji,kana,romaji,meaning], number, audio = '') => ({
  kanji, kana, romaji, meaning, audio, id: JSON.stringify([number,kanji,kana]),
});
const defaultLessons = [
  {number:8, name:'Tính chất & số lượng', words:lesson8Words.map((word,index) =>
    wordData(word,8,'audio/' + (index + 1) + '.mp3'))},
  {number:9, name:'Hoạt động hằng ngày', words:lesson9Words.map((word,index) => {
    // Keep existing file numbers because saved lessons store the audio URLs.
    const clipNumber = index < 22 ? index + 1 : index + 2;
    return wordData(word,9,word[0] === '新聞' ? 'audio/2.mp3' : 'audio/lesson-9/' + clipNumber + '.mp3');
  })},
  {number:10, name:'Các buổi trong ngày', words:[...lesson10Words,...lesson10AdditionalWords].map((word,index) =>
    wordData(word,10,'audio/lesson-10/' + (index + 1) + '.mp3'))},
];
const reviewParts = n5ReviewParts.map((rows, index) => {
  const part = index + 1;
  return {
    number:index - 2,
    label:'Phần ' + part,
    name:'Kanji N5 · Phần ' + part,
    words:rows.map((row, index) => {
      const slide = index + 2;
      return {...wordData(row, 'n5-review', 'audio/n5-review/' + part + '-' + slide + '.mp3'),part,slide};
    }),
  };
});
const reviewAll = {number:-3, label:'Tổng hợp N5', name:'Ôn Kanji N5', words:reviewParts.flatMap(part => part.words)};
const reviewCollections = [reviewAll,...reviewParts];
const builtInWords = [...defaultLessons,reviewAll].flatMap(item => item.words);
const storageKey = 'kanji-studio-v1';
const curriculumVersion = 7;

function load() {
  try { return JSON.parse(localStorage.getItem(storageKey)) || {}; }
  catch { return {}; }
}

function loadLessons(saved) {
  if (!saved.lessons) return [...defaultLessons];
  if (saved.curriculumVersion >= 6) return [...saved.lessons];
  const lessons = saved.curriculumVersion >= 4 ? saved.lessons : migrateLesson9(saved);
  const builtIn = defaultLessons.find(item => item.number === 10);
  const local = lessons.find(item => item.number === 10);
  if (!local) return [...lessons,builtIn];
  const additions = saved.curriculumVersion >= 5 ? builtIn.words.slice(lesson10Words.length) : builtIn.words;
  const byId = new Map(local.words.map(word => [word.id,word]));
  for (const word of additions) {
    const existing = byId.get(word.id);
    byId.set(word.id,existing ? {...existing,audio:existing.audio || word.audio} : word);
  }
  return lessons.map(item => item === local ? {...local,words:[...byId.values()]} : item);
}

function migrateLesson9(saved) {
  const builtIn = defaultLessons.find(item => item.number === 9);
  const local = saved.lessons.find(item => item.number === 9);
  if (!local) return [...saved.lessons,builtIn];
  const byId = new Map(builtIn.words.map(word => [word.id,word]));
  const updated = local.words.filter(word => word.kanji !== '見学する').map(word => {
    const defaultWord = byId.get(word.id);
    if (word.kanji !== '見物する' || word.meaning !== 'đi xem, tham quan ngắm cảnh' || !defaultWord) return word;
    return {...word,meaning:defaultWord.meaning};
  });
  let words = updated.length ? updated : builtIn.words;
  if (!(saved.curriculumVersion >= 2)) {
    for (const word of updated) {
      byId.set(word.id,{...word,audio:word.audio || byId.get(word.id)?.audio || ''});
    }
    words = [...byId.values()];
  }
  return saved.lessons.map(item => item === local ? {...local,words} : item);
}

const saved = load();
let lessons = loadLessons(saved).sort((first, second) => first.number - second.number);
const studyCollections = () => [...reviewCollections,...lessons];
const collectionLabel = item => item.label || 'Bài ' + item.number;
let lesson = studyCollections().find(item => saved.curriculumVersion >= 7 && item.number === saved.lessonNumber) || reviewAll;
const stats = saved.stats || {};
let autoplay = saved.autoplay ?? true;
let mode = 'cards';
let filter = 'all';
let cardDirection = 'kanji';
let deck = [...lesson.words];
let cardIndex = 0;
let revealed = false;
let quiz = null;
let quizDirection = 'mixed';
let quizFilter = 'all';
let quizLength = '10';
let prioritize = true;
let query = '';
let writeIndex = 0;
let charIndex = 0;
let showGuide = true;
let editing = null;
let audio = null;
let speechRequest = 0;

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({lessons, stats, autoplay, lessonNumber:lesson.number, curriculumVersion}));
  } catch {
    $('#audio-status').textContent = 'Trình duyệt không lưu được thay đổi trên thiết bị này.';
  }
}

function stopAudio() {
  speechRequest++;
  if (audio) {
    audio.pause();
    audio = null;
  }
  window.speechSynthesis?.cancel();
}

function browserVoice(word, request) {
  if (request !== speechRequest) return;
  const synth = window.speechSynthesis;
  const voice = synth?.getVoices().find(item => /^ja(?:-|_|$)/i.test(item.lang));
  if (!voice || !window.SpeechSynthesisUtterance) {
    $('#audio-status').textContent = 'Để đọc từ này, hãy bật giọng tiếng Nhật trên trình duyệt hoặc thiết bị.';
    return;
  }
  const speech = new SpeechSynthesisUtterance(word.kana);
  speech.lang = 'ja-JP';
  speech.voice = voice;
  speech.rate = .87;
  speech.onerror = event => {
    if (request === speechRequest && !['canceled','interrupted'].includes(event.error)) {
      $('#audio-status').textContent = 'Không phát được giọng tiếng Nhật. Hãy thử nút Nghe lại.';
    }
  };
  synth.speak(speech);
}

function speak(word) {
  if (!word) return;
  stopAudio();
  const request = speechRequest;
  $('#audio-status').textContent = '';
  if (!word.audio) {
    browserVoice(word, request);
    return;
  }
  audio = new Audio(word.audio);
  audio.play().catch(() => browserVoice(word, request));
}

const stat = word => stats[word.id] || {correct:0, wrong:0, learned:false};
function updateStat(word, changes) {
  stats[word.id] = {...stat(word), ...changes};
  persist();
  renderOverview();
}
const learned = word => stat(word).learned;
const isWrong = word => stat(word).wrong > 0;
const filterWords = (words, value) => words.filter(word =>
  value === 'all' || (value === 'learned' && learned(word)) ||
  (value === 'unlearned' && !learned(word)) || (value === 'wrong' && isWrong(word)));
const shuffle = array => {
  const result = [...array];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index],result[other]] = [result[other],result[index]];
  }
  return result;
};
const filterOptions = [['all','Tất cả từ'],['unlearned','Chưa thuộc'],['learned','Đã thuộc'],['wrong','Từ từng sai']];
const directions = [
  ['kanji-meaning','Kanji → nghĩa Việt'],
  ['kanji-kana','Kanji → hiragana'],
  ['meaning-kanji','Nghĩa Việt → Kanji'],
  ['kana-kanji','Hiragana → Kanji'],
  ['audio-kanji','Nghe → Kanji'],
];
const directionsById = Object.fromEntries(directions);
const filterSelect = (id, selected) => select(id,'Lọc từ',filterOptions,selected);
function select(id, label, options, selected) {
  return '<select id="' + id + '" aria-label="' + label + '">' + options.map(([value, title]) =>
    '<option value="' + escape(value) + '"' + (String(value) === String(selected) ? ' selected' : '') + '>' + escape(title) + '</option>').join('') + '</select>';
}
function btn(action, label, glyph = '', style = '', attrs = '') {
  return '<button type="button" class="btn ' + style + '" data-action="' + action + '" ' + attrs + '>' + (glyph ? icon(glyph) : '') + escape(label) + '</button>';
}
function iconButton(action, label, glyph, attrs = '', style = '') {
  return '<button type="button" class="icon-btn ' + style + '" data-action="' + action + '" aria-label="' + label + '" title="' + label + '" ' + attrs + '>' + icon(glyph) + '</button>';
}
const progress = (current, total) => '<div class="progress" role="progressbar" aria-label="Tiến độ" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + current + '"><span style="width:' + (current / total * 100) + '%"></span></div>';

function renderOverview() {
  const words = lesson.words;
  const ordered = words.filter(isWrong).sort((first, second) => stat(second).wrong - stat(first).wrong || stat(first).correct - stat(second).correct);
  const hasFocus = document.activeElement?.dataset.lesson;
  const collectionButtons = items => items.map(item =>
    '<button class="lesson-link" data-lesson="' + item.number + '" aria-current="' + (item === lesson) + '"><span>' +
    collectionLabel(item) + '</span><span>' + item.words.length + ' từ</span></button>').join('');
  $('#lessons').innerHTML = collectionButtons(reviewCollections) +
    '<div class="nav-caption lesson-group-caption">BÀI HỌC</div>' + collectionButtons(lessons);
  if (hasFocus) $('#lessons [data-lesson="' + hasFocus + '"]')?.focus();
  $('#mobile-lesson').innerHTML = studyCollections().map(item => '<option value="' + item.number + '"' +
    (item === lesson ? ' selected' : '') + '>' + collectionLabel(item) + '</option>').join('');
  $('#crumb-lesson').textContent = collectionLabel(lesson);
  $('#hero-kicker').textContent = collectionLabel(lesson).toUpperCase();
  $('#lesson-title').textContent = lesson.name;
  $('#hero-count').textContent = words.length + ' từ vựng';
  $('.hero-glyph span').textContent = [...words[0].kanji][0];
  const metrics = [[words.length,'Từ vựng','book'],[words.filter(learned).length,'Đã thuộc','check'],[ordered.length,'Từ từng sai','flag']];
  $('#metrics').innerHTML = metrics.map(([value,label,glyph]) =>
    '<div class="metric"><span class="stat-icon">' + icon(glyph) + '</span><div><strong>' + value + '</strong><small>' + label + '</small></div></div>').join('');
  $('#ranking').innerHTML = ordered.length ? ordered.slice(0,5).map((word,index) =>
    '<div class="rank-row"><span class="rank-num">' + (index+1) + '</span>' + jp(word.kanji) + '<span class="rank-count">' + stat(word).wrong + ' lần</span></div>').join('') +
    '<button class="rank-action" id="review-errors">Ôn các từ sai</button>' :
    '<p class="rank-empty">Các từ bạn trả lời sai sẽ xuất hiện ở đây.</p>';
  $('#auto').setAttribute('aria-checked', autoplay);
}

function render() {
  document.querySelectorAll('[data-mode]').forEach(button => button.setAttribute('aria-pressed', button.dataset.mode === mode));
  $('#workspace').innerHTML = {cards:renderCards, quiz:renderQuiz, list:renderList, write:renderWrite}[mode]();
  if (mode === 'write') prepareCanvas();
}

function currentWord() {
  if (mode === 'cards') return deck[cardIndex];
  if (mode === 'quiz') return quiz && !quiz.finished ? quiz.questions[quiz.index].word : null;
  if (mode === 'write') return lesson.words[writeIndex];
  return null;
}

function autoReadCurrent() {
  const word = currentWord();
  if (!autoplay || !word) return;
  if (mode === 'cards' && cardDirection !== 'kanji' && !revealed) return;
  if (mode === 'quiz') {
    const question = quiz.questions[quiz.index];
    if (!question.answer && !['audio-kanji','kanji-meaning'].includes(question.direction)) return;
  }
  speak(word);
}

function switchMode(nextMode) {
  if (nextMode === mode) return;
  stopAudio();
  $('#audio-status').textContent = '';
  mode = nextMode;
  render();
  autoReadCurrent();
}

function resetDeck(shuffled = false) {
  const filtered = filterWords(lesson.words, filter);
  deck = shuffled ? shuffle(filtered) : filtered;
  cardIndex = 0;
  revealed = false;
}

function setLesson(number) {
  const next = studyCollections().find(item => item.number === number);
  if (!next) return;
  lesson = next;
  filter = 'all';
  quiz = null;
  quizFilter = 'all';
  query = '';
  writeIndex = charIndex = 0;
  strokes = [];
  resetDeck();
  persist();
  renderOverview();
  render();
  stopAudio();
  autoReadCurrent();
}

function renderCards() {
  const word = deck[cardIndex];
  const controls = '<div class="panel-head"><h2>Thẻ học</h2><div class="controls">' +
    filterSelect('flash-filter',filter) +
    select('flash-direction','Mặt trước thẻ',[['kanji','Hiện Kanji'],['meaning','Hiện nghĩa Việt'],['kana','Hiện hiragana']],cardDirection) +
    btn('shuffle','Xáo trộn','shuffle','',deck.length < 2 ? 'disabled' : '') + '</div></div>';
  if (!word) return '<div class="panel">' + controls + '<p class="empty">Chưa có từ trong bộ lọc này.</p></div>';
  const face = cardDirection === 'meaning' ? '<span class="meaning">' + escape(word.meaning) + '</span>' :
    jp(word[cardDirection],cardDirection === 'kana' ? 'reading' : '');
  const details = revealed ? '<div class="flash-meta">' +
    (cardDirection === 'kanji' ? jp(word.kana) : jp(word.kanji)) + ' · ' + escape(word.romaji) +
    (cardDirection !== 'meaning' ? '<br>' + escape(word.meaning) : '') + '</div>' : '';
  return '<div class="panel">' + controls + '<div class="study-card"><div class="card-head"><span' +
    (learned(word) ? ' class="state-learned">Đã thuộc' : '>Từ ' + (cardIndex + 1) + ' / ' + deck.length) +
    '</span>' + iconButton('speak','Nghe lại','sound') + '</div><div class="flash-face">' + face + details +
    '</div><div class="card-footer">' + btn('reveal',revealed ? 'Ẩn đáp án' : 'Hiện đáp án','','primary') +
    btn('learn',learned(word) ? 'Bỏ đánh dấu' : 'Đánh dấu đã thuộc','check','', 'aria-pressed="' + learned(word) + '"') + '</div></div>' +
    '<div class="control-row">' + btn('previous','Từ trước','','',cardIndex === 0 ? 'disabled' : '') +
    btn('next','Từ tiếp','','',cardIndex === deck.length - 1 ? 'disabled' : '') + progress(cardIndex + 1,deck.length) +
    '<span class="count">' + (cardIndex + 1) + ' / ' + deck.length + '</span></div></div>';
}

function weightedSample(words, length) {
  const remaining = [...words];
  const sampled = [];
  while (sampled.length < length) {
    const weights = remaining.map(word => 1 + Math.min(stat(word).wrong, 25) * 2);
    let needle = Math.random() * weights.reduce((sum, weight) => sum + weight, 0);
    const index = weights.findIndex(weight => (needle -= weight) < 0);
    sampled.push(remaining.splice(index, 1)[0]);
  }
  return sampled;
}

function makeQuestion(word) {
  const available = quizDirection === 'mixed' ? directions.filter(([id]) => id !== 'audio-kanji').map(([id]) => id) : [quizDirection];
  for (const direction of shuffle(available)) {
    const question = questionInDirection(word,direction);
    if (question.choices.length > 1) return question;
  }
  return null;
}

function questionInDirection(word,direction) {
  const [promptKey, answerKey] = direction.split('-');
  const comparablePrompt = promptKey === 'audio' ? 'kana' : promptKey;
  const keyed = new Map([[word[answerKey], word]]);
  for (const candidate of shuffle(lesson.words)) {
    if (keyed.size >= 4) break;
    if (candidate[comparablePrompt] !== word[comparablePrompt] && !keyed.has(candidate[answerKey])) keyed.set(candidate[answerKey], candidate);
  }
  return {word, direction, promptKey, answerKey, choices:shuffle([...keyed.values()]), answer:null};
}

function beginQuiz() {
  const available = filterWords(lesson.words,quizFilter).map(makeQuestion).filter(Boolean);
  const byWord = new Map(available.map(question => [question.word,question]));
  const words = [...byWord.keys()];
  const total = Math.min(words.length, quizLength === 'all' ? words.length : Number(quizLength));
  if (!total) {
    quiz = null;
    render();
    $('#quiz-note').textContent = 'Dạng này cần từ có đề và đáp án khác nhau. Hãy đổi dạng câu hỏi hoặc bổ sung từ.';
    return;
  }
  const chosen = prioritize ? weightedSample(words,total) : shuffle(words).slice(0,total);
  quiz = {index:0, correct:0, finished:false, questions:chosen.map(word => byWord.get(word))};
  render();
  autoReadCurrent();
  if (quiz.questions[0].promptKey === 'audio') $('[data-action="speak"]')?.focus();
  else $('[data-action="answer"]')?.focus();
}

function renderQuiz() {
  const title = '<div class="panel-head"><h2>Trắc nghiệm</h2>' + (quiz ? btn('quiz-setup','Chọn lại chế độ') : '') + '</div>';
  if (!quiz) {
    const count = filterWords(lesson.words,quizFilter).length;
    return '<div class="panel">' + title + '<div class="quiz-settings">' +
      '<label>Dạng câu hỏi' + select('quiz-direction','Dạng câu hỏi',[['mixed','Trộn các dạng Kanji, hiragana và nghĩa Việt'],...directions],quizDirection) + '</label>' +
      '<label>Nhóm từ' + filterSelect('quiz-filter',quizFilter) + '</label>' +
      '<label>Độ dài' + select('quiz-length','Số câu',[['10','Tối đa 10 câu'],['20','Tối đa 20 câu'],['all','Tất cả từ phù hợp']],quizLength) + '</label>' +
      '<label class="check"><input id="quiz-prioritize" type="checkbox"' + (prioritize ? ' checked' : '') + '> Ưu tiên từ từng sai</label>' +
      (lesson.words.length < 2 ? '<p class="hint">Thêm ít nhất hai từ để tạo câu hỏi.</p>' :
        !count ? '<p class="hint">Bộ lọc này chưa có từ để luyện.</p>' : '') +
      '<p class="hint" id="quiz-note" role="status"></p>' + btn('quiz-begin','Bắt đầu trắc nghiệm','','primary', !count || lesson.words.length < 2 ? 'disabled' : '') + '</div></div>';
  }
  const total = quiz.questions.length;
  if (quiz.finished) {
    return '<div class="panel">' + title + '<div class="summary"><h3>Kết quả</h3><strong>' + quiz.correct + ' / ' + total +
      '</strong><p>' + (quiz.correct === total ? 'Bạn trả lời đúng tất cả các câu.' : 'Bạn trả lời sai ' + (total - quiz.correct) + ' câu.') +
      '</p>' + btn('quiz-begin','Làm lượt mới','shuffle','primary') + '</div></div>';
  }
  const {word, choices, answer, direction, promptKey, answerKey} = quiz.questions[quiz.index];
  let prompt = answer ? jp(word.kanji) : iconButton('speak','Nghe câu hỏi','sound');
  if (promptKey === 'meaning') prompt = '<div class="meaning">' + escape(word.meaning) + '</div>';
  if (promptKey === 'kana' || promptKey === 'kanji') prompt = jp(word[promptKey]);
  const optionButtons = choices.map((choice,index) => {
    const selected = choice === answer;
    const feedback = !answer ? '' : choice === word ? ' correct' : selected ? ' wrong' : '';
    const value = answerKey === 'meaning' ? escape(choice.meaning) : jp(choice[answerKey]);
    const extra = answer ? '<small class="option-detail">' + (answerKey === 'meaning' ? jp(choice.kanji) + ' · ' + escape(choice.kana) : (answerKey === 'kanji' ? escape(choice.kana) + ' · ' : '') + escape(choice.meaning)) + '</small>' : '';
    return '<button class="btn option' + feedback + '" data-action="answer" data-index="' + index + '"' + (answer ? ' disabled' : '') +
      '><span class="letter">' + 'ABCD'[index] + '</span><span>' + value + extra + '</span></button>';
  }).join('');
  const result = answer ? '<div class="feedback"><div role="status"><div class="feedback-result' + (answer !== word ? ' bad' : '') + '">' +
    (answer === word ? 'Chính xác!' : 'Chưa đúng') + '</div>' + jp(word.kanji) + ' · ' + escape(word.kana) + ' · ' + escape(word.meaning) +
    '</div><div class="controls">' + iconButton('speak','Nghe lại','sound') +
    btn('quiz-next',quiz.index + 1 === total ? 'Xem kết quả' : 'Câu tiếp theo','','primary') + '</div></div>' : '';
  return '<div class="panel">' + title + '<div class="quiz-meta"><span class="count">Câu ' + (quiz.index + 1) + ' / ' + total +
    '</span>' + progress(quiz.index + (answer ? 1 : 0),total) + '</div><div class="quiz-prompt"><p class="hint">' +
    directionsById[direction] + '</p>' + prompt + '</div><div class="options">' + optionButtons + '</div>' + result + '</div>';
}

function answerQuiz(index) {
  const entry = quiz?.questions[quiz.index];
  if (!entry || entry.answer || !entry.choices[index]) return;
  entry.answer = entry.choices[index];
  const correct = entry.answer === entry.word;
  quiz.correct += Number(correct);
  const key = correct ? 'correct' : 'wrong';
  updateStat(entry.word,{[key]:stat(entry.word)[key] + 1});
  render();
  $('[data-action="quiz-next"]').focus();
  autoReadCurrent();
}

const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/\s+/g,'').normalize('NFC');

function vocabRows() {
  const needle = normalize(query.trim());
  const rows = filterWords(lesson.words,filter).filter(word =>
    [word.kanji,word.kana,word.romaji,word.meaning].some(value => normalize(value).includes(needle)));
  if (!rows.length) return '<p class="empty">Không tìm thấy từ phù hợp.</p>';
  return rows.map(word => {
    const index = lesson.words.indexOf(word);
    const selected = learned(word);
    const attrs = 'data-index="' + index + '"';
    const source = word.slide ? '<div class="vocab-source">Phần ' + word.part + ' · Slide ' + word.slide + '</div>' : '';
    return '<div class="vocab-row"><div>' + jp(word.kanji) + source + '</div><div>' + jp(word.kana,'reading') + '<div class="romaji">' +
      escape(word.romaji) + '</div></div><div class="meaning-cell">' + escape(word.meaning) + '</div><div class="controls tools-cell">' +
      iconButton('list-speak','Nghe từ','sound',attrs) + iconButton('list-learn',selected ? 'Bỏ đánh dấu đã thuộc' : 'Đánh dấu đã thuộc','check',
        attrs + ' aria-pressed="' + selected + '"',selected ? 'active' : '') + '</div></div>';
  }).join('');
}

function renderList() {
  const edit = lesson.number > 0 ? btn('edit','Sửa bài','pen') : '';
  return '<div class="panel"><div class="panel-head"><h2>Từ vựng</h2>' + edit +
    '</div><div class="controls vocab-tools"><input type="search" id="vocab-search" aria-label="Tìm từ" placeholder="Tìm Kanji, hiragana, romaji hoặc nghĩa..." value="' +
    escape(query) + '">' + filterSelect('list-filter', filter) + '</div><div class="vocab-table" id="vocab-rows">' + vocabRows() + '</div></div>';
}

function writeChars(word) {
  const chars = [...new Set([...word.kanji].filter(char => /\p{Script=Han}/u.test(char)))];
  return chars.length ? chars : [...new Set(word.kanji)];
}

function renderWrite() {
  const word = lesson.words[writeIndex];
  const chars = writeChars(word);
  return '<div class="panel"><div class="panel-head"><h2>Luyện viết</h2>' + select('write-word','Chọn từ',
    lesson.words.map((item,index) => [index, item.kanji + ' · ' + item.kana]),writeIndex) +
    '</div><div class="write-layout"><div class="canvas-wrap">' +
    (showGuide ? '<span class="guide jp" lang="ja" aria-hidden="true">' + escape(chars[charIndex]) + '</span>' : '') +
    '<canvas id="practice" width="644" height="644" aria-label="Ô luyện viết">Ô vẽ nét chữ</canvas></div>' +
    '<div class="write-info"><div>' + jp(word.kanji) + '<div>' + escape(word.kana) + ' · ' + escape(word.meaning) +
    '</div></div><div class="controls">' + chars.map((char,index) => '<button type="button" class="btn char-btn' +
    (index === charIndex ? ' active' : '') + '" aria-pressed="' + (index === charIndex) + '" data-action="character" data-index="' + index + '">' +
    jp(char) + '</button>').join('') + '</div><div class="controls">' +
    btn('guide',showGuide ? 'Ẩn mẫu chữ' : 'Hiện mẫu chữ') + btn('undo','Hoàn tác') + btn('clear','Xóa nét') +
    iconButton('speak','Nghe lại','sound') + '</div><p class="hint">Dùng chuột hoặc ngón tay để viết theo mẫu.</p></div></div></div>';
}

let strokes = [];
let redrawCanvas = () => {};
function prepareCanvas() {
  const canvas = $('#practice');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let active = null;
  const point = event => {
    const rect = canvas.getBoundingClientRect();
    return [(event.clientX - rect.left) * canvas.width / rect.width, (event.clientY - rect.top) * canvas.height / rect.height];
  };
  ctx.strokeStyle = '#342453';
  ctx.fillStyle = '#342453';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  redrawCanvas = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const stroke of strokes) {
      ctx.beginPath();
      if (stroke.length === 1) {
        ctx.arc(...stroke[0],ctx.lineWidth / 2,0,2 * Math.PI);
        ctx.fill();
      } else {
        ctx.moveTo(...stroke[0]);
        stroke.slice(1).forEach(item => ctx.lineTo(...item));
        ctx.stroke();
      }
    }
  };
  redrawCanvas();
  canvas.addEventListener('pointerdown', event => {
    if (active !== null || event.button !== 0) return;
    active = event.pointerId;
    canvas.setPointerCapture(active);
    strokes.push([point(event)]);
    redrawCanvas();
  });
  canvas.addEventListener('pointermove', event => {
    if (event.pointerId !== active || !strokes.length) return;
    strokes.at(-1).push(point(event));
    redrawCanvas();
  });
  canvas.addEventListener('lostpointercapture', event => {
    if (event.pointerId === active) active = null;
  });
}

function openEditor(existing = null) {
  editing = existing;
  $('#editor-title').textContent = existing ? 'Sửa bài ' + existing.number : 'Thêm bài học';
  $('#lesson-number').value = existing?.number || '';
  $('#lesson-number').readOnly = Boolean(existing);
  $('#lesson-name').value = existing?.name || '';
  $('#lesson-words').value = existing ? existing.words.map(word => [word.kanji,word.kana,word.romaji,word.meaning].join(' | ')).join('\n') : '';
  $('#lesson-error').textContent = '';
  $('#lesson-editor').showModal();
}

$('#lesson-form').addEventListener('submit',event => {
  event.preventDefault();
  const number = Number($('#lesson-number').value);
  const name = $('#lesson-name').value.trim();
  const lines = $('#lesson-words').value.split(/\r?\n/);
  const words = [];
  const ids = new Set();
  let error = '';
  if (!name) error = 'Hãy nhập tên bài.';
  else if (!editing && lessons.some(item => item.number === number)) error = 'Đã có bài mang số này.';
  for (const [index, line] of lines.entries()) {
    if (error) break;
    if (!line.trim()) continue;
    const fields = line.split('|').map(value => value.trim());
    if (fields.length !== 4 || fields.some(value => !value)) {
      error = 'Dòng ' + (index + 1) + ' cần điền đủ 4 mục theo mẫu.';
      break;
    }
    const word = wordData(fields,number);
    if (ids.has(word.id)) {
      error = 'Dòng ' + (index + 1) + ' trùng Kanji và cách đọc với từ ở trên.';
      break;
    }
    word.audio = builtInWords.find(item => item.kanji === word.kanji && item.kana === word.kana)?.audio || '';
    ids.add(word.id);
    words.push(word);
  }
  if (error || !words.length) {
    $('#lesson-error').textContent = error || 'Hãy thêm ít nhất một từ.';
    return;
  }
  lessons = [...lessons.filter(item => item !== editing),{number,name,words}].sort((a,b) => a.number - b.number);
  $('#lesson-editor').close();
  mode = 'list';
  setLesson(number);
});

function moveCard(index, keepFocus = '') {
  if (index < 0 || index >= deck.length) return;
  cardIndex = index;
  revealed = false;
  stopAudio();
  render();
  if (keepFocus) {
    const action = $('[data-action="' + keepFocus + '"]');
    (action && !action.disabled ? action : $('[data-action="reveal"]'))?.focus();
  }
  autoReadCurrent();
}

$('#workspace').addEventListener('click',event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const {action} = button.dataset;
  const index = Number(button.dataset.index);
  switch (action) {
    case 'speak': speak(currentWord()); break;
    case 'shuffle': resetDeck(true); moveCard(0,'shuffle'); break;
    case 'previous': moveCard(cardIndex - 1,action); break;
    case 'next': moveCard(cardIndex + 1,action); break;
    case 'reveal':
      revealed = !revealed;
      render();
      $('[data-action="reveal"]').focus();
      if (revealed) autoReadCurrent();
      break;
    case 'learn': {
      const word = currentWord();
      updateStat(word,{learned:!learned(word)});
      if (filter === 'learned' || filter === 'unlearned') {
        deck = filterWords(deck,filter);
        cardIndex = Math.min(cardIndex,Math.max(0,deck.length - 1));
        revealed = false;
        stopAudio();
      }
      render();
      $('[data-action="learn"]')?.focus();
      if (filter !== 'all' && filter !== 'wrong') autoReadCurrent();
      break;
    }
    case 'quiz-setup': stopAudio(); quiz = null; render(); $('#quiz-direction').focus(); break;
    case 'quiz-begin': beginQuiz(); break;
    case 'answer': answerQuiz(index); break;
    case 'quiz-next':
      stopAudio();
      if (quiz.index + 1 === quiz.questions.length) quiz.finished = true;
      else quiz.index++;
      render();
      const focusAction = quiz.finished ? 'quiz-begin' : quiz.questions[quiz.index].promptKey === 'audio' ? 'speak' : 'answer';
      $('[data-action="' + focusAction + '"]')?.focus();
      autoReadCurrent();
      break;
    case 'list-speak': speak(lesson.words[index]); break;
    case 'list-learn': {
      const word = lesson.words[index];
      updateStat(word,{learned:!learned(word)});
      $('#vocab-rows').innerHTML = vocabRows();
      ($('[data-action="list-learn"][data-index="' + index + '"]') || $('#vocab-search')).focus();
      break;
    }
    case 'edit': openEditor(lesson); break;
    case 'character': charIndex = index; strokes = []; render(); $('[data-action="character"][data-index="' + index + '"]').focus(); break;
    case 'guide': showGuide = !showGuide; render(); $('[data-action="guide"]').focus(); break;
    case 'undo': strokes.pop(); redrawCanvas(); break;
    case 'clear': strokes = []; redrawCanvas(); break;
  }
});

$('#workspace').addEventListener('input',event => {
  if (event.target.id === 'vocab-search') {
    query = event.target.value;
    $('#vocab-rows').innerHTML = vocabRows();
  }
});

$('#workspace').addEventListener('change',event => {
  const {id,value} = event.target;
  switch (id) {
    case 'flash-filter': filter = value; resetDeck(); break;
    case 'flash-direction': cardDirection = value; revealed = false; break;
    case 'quiz-direction': quizDirection = value; $('#quiz-note').textContent = ''; return;
    case 'quiz-filter': quizFilter = value; break;
    case 'quiz-length': quizLength = value; return;
    case 'quiz-prioritize': prioritize = event.target.checked; return;
    case 'list-filter': filter = value; $('#vocab-rows').innerHTML = vocabRows(); return;
    case 'write-word': writeIndex = Number(value); charIndex = 0; strokes = []; break;
    default: return;
  }
  stopAudio();
  render();
  $('#' + id)?.focus();
  autoReadCurrent();
});

$('#lessons').addEventListener('click',event => {
  const button = event.target.closest('[data-lesson]');
  if (button && Number(button.dataset.lesson) !== lesson.number) setLesson(Number(button.dataset.lesson));
});
$('#modes').addEventListener('click',event => {
  const button = event.target.closest('[data-mode]');
  if (!button || button.dataset.mode === mode) return;
  if (button.dataset.mode === 'cards') resetDeck();
  switchMode(button.dataset.mode);
});
$('#ranking').addEventListener('click',event => {
  if (!event.target.closest('#review-errors')) return;
  stopAudio();
  quiz = null;
  quizFilter = 'wrong';
  mode = 'quiz';
  render();
  if (lesson.words.length >= 2) beginQuiz();
  $('#workspace').scrollIntoView({block:'nearest'});
});
$('#auto').addEventListener('click',() => {
  autoplay = !autoplay;
  $('#auto').setAttribute('aria-checked',autoplay);
  persist();
  if (autoplay) autoReadCurrent();
  else {
    stopAudio();
    $('#audio-status').textContent = '';
  }
});
$('#add-lesson').addEventListener('click',() => openEditor());
$('#mobile-add').addEventListener('click',() => openEditor());
$('#mobile-lesson').addEventListener('change',event => setLesson(Number(event.target.value)));
for (const id of ['close-editor','cancel-editor']) $('#' + id).addEventListener('click',() => $('#lesson-editor').close());

window.addEventListener('keydown',event => {
  if ($('#lesson-editor').open || event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input, select, textarea')) return;
  if (mode === 'cards' && ['ArrowLeft','ArrowRight'].includes(event.key)) {
    event.preventDefault();
    moveCard(cardIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
  if (mode === 'quiz' && quiz && !quiz.finished && /^[1-4]$/.test(event.key)) answerQuiz(Number(event.key) - 1);
});

document.querySelectorAll('[data-icon]').forEach(element => element.innerHTML = icon(element.dataset.icon));
renderOverview();
render();
if (saved.lessons && !(saved.curriculumVersion >= curriculumVersion)) persist();
document.addEventListener('click',event => {
  if (!event.target.closest('button,input,select,textarea,dialog') && mode === 'cards') autoReadCurrent();
}, {once:true});
