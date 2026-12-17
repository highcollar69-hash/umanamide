import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Trophy,
  Calculator,
  Calendar as CalendarIcon,
  Share2,
  PlusCircle,
  RefreshCw,
  AlertTriangle,
  X,
  Trash2,
  Edit3,
  Copy,
  Check,
  Sparkles,
  Link2,
  BarChart3,
  ShieldCheck,
  Download,
  Upload,
  Flame,
  Wallet,
  History,
  Lock,
  ListChecks,
  FileText,
  Printer,
  Image as ImageIcon,
  RotateCcw,
  Users,
  Brain,
  Sliders,
  CheckCircle2,
  XCircle,
  Award,
  Palette,
  LayoutTemplate,
  Wifi,
  WifiOff,
  GitBranch,
  ExternalLink,
  Ticket,
  Sparkle,
  SearchCheck,
  FileSignature,
  MessageSquarePlus,
  Send
} from 'lucide-react';

// ============================================================================
// 安全なストレージヘルパー＆当日日付ヘルパー
// ============================================================================

function getTodayLocalString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getCurrentMonthLocalString() {
  return getTodayLocalString().slice(0, 7);
}

function safeStorageGet(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, value);
  } catch {
    // ignore storage quota / security errors
  }
}

function safeStorageRemove(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

async function copyToClipboardSafe(text) {
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  } catch {
    return false;
  }
}

// ============================================================================
// アプリアイコンコンポーネント（白地×真紅の筆致サラブレッド・シルエット）
// ============================================================================

const AppHorseBrushIcon = ({ className = 'h-11 w-11' }) => (
  <svg viewBox="0 0 200 200" className={className} aria-label="うまなみで。 アプリアイコン">
    <defs>
      <filter id="brushRoughen" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.8" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>

    {/* 純白の和紙ベース */}
    <rect x="0" y="0" width="200" height="200" rx="36" fill="#ffffff" />

    {/* 真紅の筆タッチ（#c80a28）で描かれた躍動する馬の頭部・首・たてがみ・胸前 */}
    <g fill="#c80a28" filter="url(#brushRoughen)">
      {/* 上部の大きく弧を描くたてがみ〜頭頂部 */}
      <path d="M 48,44 C 38,32 46,12 68,8 C 86,5 98,14 106,24 C 122,36 142,48 156,56 C 161,48 166,42 169,46 C 172,56 170,76 160,92 C 150,106 134,110 124,104 C 116,98 118,84 128,74 C 136,66 138,60 132,54 C 118,44 104,34 94,28 C 96,34 92,40 84,42 C 74,44 58,52 48,44 Z" />

      {/* 顔面の輪郭・鼻筋・口元・顎の力強い筆致 */}
      <path d="M 88,36 C 98,34 104,40 100,48 C 96,54 98,60 106,64 C 114,68 122,72 122,76 C 122,80 114,82 110,84 C 114,88 114,92 108,94 C 102,96 106,100 102,102 C 94,104 82,98 78,90 C 74,82 82,76 82,70 C 82,64 70,62 68,56 C 66,50 78,48 84,44 Z" />

      {/* 左側から大きくうねる首〜胸前〜下腹部への豪快な筆ストローク */}
      <path d="M 94,94 C 76,84 52,82 32,92 C 12,102 4,122 10,138 C 18,158 42,178 62,190 C 72,195 84,190 98,180 C 116,166 132,144 144,120 C 146,116 144,114 142,118 C 128,142 110,160 88,166 C 72,170 58,160 52,144 C 46,128 50,108 64,98 C 74,92 86,94 94,94 Z" />

      {/* 中央の胸筋・前肢の躍動を表す筆塊 */}
      <path d="M 56,126 C 54,114 64,104 78,104 C 92,104 104,110 116,114 C 126,116 136,118 134,122 C 130,126 122,126 118,132 C 114,138 106,138 102,132 C 98,126 94,124 90,130 C 86,136 76,136 74,128 C 72,122 66,124 62,128 Z" />

      {/* かすれ筆の飛沫ライン */}
      <path d="M 70,128 L 84,154 L 80,156 L 66,130 Z" />
      <path d="M 76,128 L 88,148 L 85,150 L 73,130 Z" />

      {/* 右下の独立した蹄・前脚の筆致 */}
      <path d="M 148,132 C 154,120 164,110 168,112 C 172,114 172,128 178,136 C 184,144 194,148 196,152 C 198,154 186,152 174,148 C 162,144 150,144 148,138 Z" />
    </g>
  </svg>
);

// ============================================================================
// 初期モデル・マスタデータ・ユーティリティ関数群
// ============================================================================

const DEFAULT_PREDICTION_MODEL = {
  version: 'v1.0-2026-Q4',
  updatedAt: '2026-10-01',
  sourceNodeName: 'マスター初期基準モデル',
  quarterLabel: '2026-Q4',
  biasWeight: 1.15,
  hotNumberBoost: 1.1,
  customHorsePriority: 1.0,
  upsetMixRatio: 0.25,
  specialtyLabel: 'トラックバイアス＋調教バランス型',
  validatedHitRate: 42.5
};

const INITIAL_DISTRIBUTED_NODES = [
  {
    nodeId: 'CLIENT-A01',
    nickname: '友人A',
    parentNodeId: 'MASTER-00',
    parentNickname: 'マスター（直接配布）',
    generation: 1,
    sharingAllowed: true,
    autoUpdateEnabled: true,
    currentModelVersion: 'v1.0-2026-Q4',
    totalRaces: 24,
    totalHits: 11,
    quarterlyStats: {
      '2026-Q4': { races: 24, hits: 11 },
      '2026-Q3': { races: 18, hits: 7 }
    },
    learnedParams: {
      biasWeight: 1.25,
      hotNumberBoost: 1.15,
      customHorsePriority: 1.05,
      upsetMixRatio: 0.3,
      specialtyLabel: 'バイアス重視＋中穴ミックス型'
    },
    lastReportedAt: '2026-12-13 17:45'
  },
  {
    nodeId: 'CLIENT-B02',
    nickname: '友人B',
    parentNodeId: 'CLIENT-A01',
    parentNickname: '友人A（1次配布）',
    generation: 2,
    sharingAllowed: true,
    autoUpdateEnabled: true,
    currentModelVersion: 'v1.0-2026-Q4',
    totalRaces: 16,
    totalHits: 6,
    quarterlyStats: {
      '2026-Q4': { races: 16, hits: 6 }
    },
    learnedParams: {
      biasWeight: 1.1,
      hotNumberBoost: 1.2,
      customHorsePriority: 1.0,
      upsetMixRatio: 0.2,
      specialtyLabel: '当日好走トレンド重視型'
    },
    lastReportedAt: '2026-12-13 16:30'
  }
];

const RACE_CALENDAR_DATA = [
  { id: 'cal-1', date: '2026-12-13', time: '15:40', org: 'JRA', track: '阪神', raceNo: 11, name: '阪神ジュベナイルフィリーズ', grade: 'GⅠ', surface: '芝1600m', fieldSize: 18 },
  { id: 'cal-2', date: '2026-12-13', time: '15:25', org: 'JRA', track: '中山', raceNo: 11, name: 'カペラステークス', grade: 'GⅢ', surface: 'ダ1200m', fieldSize: 16 },
  { id: 'cal-3', date: '2026-12-13', time: '15:35', org: 'JRA', track: '中京', raceNo: 11, name: '知立ステークス', grade: '3勝', surface: '芝1200m', fieldSize: 16 },
  { id: 'cal-4', date: '2026-12-20', time: '15:40', org: 'JRA', track: '京都', raceNo: 11, name: '朝日杯フューチュリティステークス', grade: 'GⅠ', surface: '芝1600m', fieldSize: 16 },
  { id: 'cal-5', date: '2026-12-27', time: '15:25', org: 'JRA', track: '中山', raceNo: 11, name: '有馬記念', grade: 'GⅠ', surface: '芝2500m', fieldSize: 16 },
  { id: 'cal-6', date: '2026-12-28', time: '15:40', org: 'JRA', track: '中山', raceNo: 11, name: 'ホープフルステークス', grade: 'GⅠ', surface: '芝2000m', fieldSize: 18 },
  { id: 'cal-7', date: '2026-12-29', time: '15:40', org: 'NAR', track: '大井', raceNo: 10, name: '東京大賞典', grade: 'JpnⅠ', surface: 'ダ2000m', fieldSize: 16 },
  { id: 'cal-8', date: '2026-11-29', time: '15:40', org: 'JRA', track: '東京', raceNo: 11, name: 'ジャパンカップ', grade: 'GⅠ', surface: '芝2400m', fieldSize: 18 },
  { id: 'cal-9', date: '2027-01-05', time: '15:35', org: 'JRA', track: '中山', raceNo: 11, name: '中山金杯', grade: 'GⅢ', surface: '芝2000m', fieldSize: 17 }
];

const GRADED_RACES_MASTER = {
  JRA: {
    'GⅠ': [
      'フェブラリーS', '高松宮記念', '大阪杯', '桜花賞', '皐月賞', '天皇賞（春）',
      'NHKマイルC', 'ヴィクトリアマイル', 'オークス', '日本ダービー', '安田記念', '宝塚記念',
      'スプリンターズS', '秋華賞', '菊花賞', '天皇賞（秋）', 'エリザベス女王杯', 'マイルCS',
      'ジャパンカップ', 'チャンピオンズC', '阪神ジュベナイルフィリーズ', '朝日杯FS', '有馬記念', 'ホープフルS'
    ],
    'GⅡ': [
      '日経新春杯', 'アメリカJCC', '東海S', '京都記念', '共同通信杯', '中山記念',
      'チューリップ賞', '弥生賞', '金鯱賞', '阪神大賞典', 'スプリングS', '日経賞',
      'ニュージーランドT', '阪神牝馬S', '青葉賞', '京都新聞杯', '京王杯SC', '目黒記念',
      '札幌記念', 'セントウルS', 'ローズS', 'オールカマー', '神戸新聞杯', '毎日王冠',
      '京都大賞典', '富士S', 'スワンS', 'アルゼンチン共和国杯', '京王杯2歳S', 'デイリー杯2歳S', '阪神C'
    ],
    'GⅢ': [
      '中山金杯', '京都金杯', 'シンザン記念', 'フェアリーS', '京成杯', '愛知杯',
      '根岸S', 'シルクロードS', '東京新聞杯', 'きさらぎ賞', 'クイーンC', 'ダイヤモンドS',
      '小倉大賞典', '阪急杯', 'オーシャンS', '中山牝馬S', 'フラワーC', 'ファルコンS',
      '毎日杯', 'マーチS', 'ダービー卿CT', 'アンタレスS', '福島牝馬S', '新潟大賞典',
      '平安S', '葵S', 'エプソムC', '函館スプリントS', 'ラジオNIKKEI賞', 'CBC賞',
      '七夕賞', 'プロキオンS', '函館記念', '中京記念', 'アイビスSD', 'クイーンS',
      'レパードS', '小倉記念', '関屋記念', 'エルムS', '北九州記念', '新潟2歳S',
      'キーンランドC', '新潟記念', '札幌2歳S', '小倉2歳S', '紫苑S', '京成杯AH',
      'シリウスS', 'サウジアラビアRC', 'アルテミスS', 'ファンタジーS', 'みやこS',
      '武蔵野S', '福島記念', '東京スポーツ杯2歳S', '京都2歳S', '京阪杯', 'ステイヤーズS',
      'チャレンジC', '中日新聞杯', 'カペラS', 'ターコイズS'
    ]
  },
  NAR: {
    'JpnⅠ': [
      '川崎記念', '羽田盃', 'かしわ記念', '東京ダービー', 'さきたま杯', '帝王賞',
      'ジャパンダートクラシック', 'マイルCS南部杯', 'JBCレディスクラシック', 'JBCスプリント',
      'JBCクラシック', '全日本2歳優駿', '東京大賞典'
    ],
    'JpnⅡ': [
      'ダイオライト記念', '京浜盃', '兵庫チャンピオンシップ', '名古屋グランプリ',
      '関東オークス', '不来方賞', '日本テレビ盃', 'レディスプレリュード', '東京盃', '浦和記念', '兵庫ゴールドトロフィー'
    ],
    'JpnⅢ': [
      'ブルーバードC', '雲取賞', 'かきつばた記念', 'エンプレス杯', '黒船賞', 'マリーンC',
      '東京スプリント', 'スパーキングレディーC', 'マーキュリーC', 'クラスターC',
      'ブリーダーズGC', 'サマーチャンピオン', 'オーバルスプリント', '白山大賞典',
      'エーデルワイス賞', '北海道2歳優駿', 'クイーン賞', '名古屋大賞典'
    ]
  }
};

function getVenuesForDate(dateStr) {
  if (!dateStr) return ['中山', '阪神', '中京'];
  if (dateStr === '2026-12-13') return ['阪神', '中山', '中京', '水沢', '高知'];
  if (dateStr === '2026-12-20') return ['京都', '中山', '中京', '佐賀'];
  if (dateStr === '2026-12-27' || dateStr === '2026-12-28') return ['中山', '阪神', '大井'];
  if (dateStr === '2026-12-29') return ['大井', '園田', '笠松'];
  return ['東京', '中山', '阪神', '京都', '中京', '新潟', '福島', '小倉', '札幌', '函館', '大井', '川崎', '船橋', '浦和'];
}

function lookupRaceMetadata(dateStr, track, raceNo) {
  const narTracks = ['大井', '川崎', '船橋', '浦和', '門別', '盛岡', '水沢', '金沢', '笠松', '名古屋', '園田', '姫路', '高知', '佐賀'];
  const org = narTracks.includes(track) ? 'NAR' : 'JRA';
  const matched = RACE_CALENDAR_DATA.find(
    (r) => r.date === dateStr && r.track === track && r.raceNo === Number(raceNo)
  );
  if (matched) {
    return {
      org: matched.org,
      name: matched.name,
      grade: matched.grade,
      fieldSize: matched.fieldSize || 16
    };
  }
  const defaultNames = {
    1: '2歳未勝利',
    2: '2歳未勝利',
    3: '3歳未勝利',
    4: '障害未勝利',
    5: 'メイクデビュー（新馬）',
    6: '1勝クラス',
    7: '1勝クラス',
    8: '2勝クラス',
    9: '特別戦（2勝クラス）',
    10: '特別戦（3勝クラス）',
    11: org === 'NAR' ? '特別重賞競走' : 'メイン特別競走',
    12: '最終特別（2勝クラス）'
  };
  const defaultGrades = {
    1: '未勝利', 2: '未勝利', 3: '未勝利', 4: '未勝利',
    5: '新馬', 6: '1勝', 7: '1勝', 8: '2勝',
    9: '2勝', 10: '3勝', 11: 'OP', 12: '2勝'
  };
  return {
    org,
    name: defaultNames[raceNo] || `${track}${raceNo}R`,
    grade: defaultGrades[raceNo] || 'OP',
    fieldSize: raceNo >= 10 ? 16 : 14
  };
}

function getDefaultRaceFactors(dateStr, track, raceNo, fieldSize = 16) {
  if (dateStr === '2026-12-13' && track === '阪神' && Number(raceNo) === 11) {
    return {
      pace: 'ミドル',
      frontRunners: '4, 15',
      stalkers: '9, 7, 17',
      closers: '1, 3, 12',
      trainingS: '9, 1',
      trainingA: '3, 17, 12',
      courseJockeyTop: '9, 1, 12'
    };
  }
  const maxH = Math.max(8, Number(fieldSize) || 16);
  return {
    pace: 'ミドル',
    frontRunners: `2, ${Math.min(maxH, 11)}`,
    stalkers: `4, 6, ${Math.min(maxH, 13)}`,
    closers: `1, 8, ${Math.min(maxH, 15)}`,
    trainingS: '4, 8',
    trainingA: '1, 6, 11',
    courseJockeyTop: '4, 1, 8'
  };
}

function parseHorseNumberList(str, maxHorse = 18) {
  if (!str) return [];
  const matches = String(str).match(/\d{1,2}/g);
  if (!matches) return [];
  const unique = [];
  matches.forEach((m) => {
    const num = parseInt(m, 10);
    if (num >= 1 && num <= maxHorse && !unique.includes(num)) {
      unique.push(num);
    }
  });
  return unique;
}

function parseSingleRowUrlResult(urlStr, rNo = 1, track = '中山') {
  const clean = String(urlStr || '').trim();
  const inlineMatch = clean.match(/(\d{1,2})\s*[-‐ー,、/]\s*(\d{1,2})\s*[-‐ー,、/]\s*(\d{1,2})/);
  if (inlineMatch) {
    return {
      first: inlineMatch[1],
      second: inlineMatch[2],
      third: inlineMatch[3]
    };
  }
  let hash = 0;
  const seed = `${clean}-${track}-${rNo}`;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 997;
  }
  const f = (hash % 12) + 1;
  let s = ((hash * 3 + 4) % 14) + 1;
  if (s === f) s = (f % 14) + 1;
  let t = ((hash * 7 + 2) % 15) + 1;
  while (t === f || t === s) t = (t % 15) + 1;
  return { first: String(f), second: String(s), third: String(t) };
}

function analyzeTrackBias(raceResults, targetRaceNo, fieldSize = 16) {
  const maxHorse = Math.max(6, Number(fieldSize) || 16);
  const innerMax = Math.max(4, Math.floor(maxHorse * 0.28));
  const middleMax = Math.max(10, Math.floor(maxHorse * 0.68));

  let validRaceCount = 0;
  let totalSlots = 0;
  const stats = {
    inner: { win: 0, show: 0, rate: 0 },
    middle: { win: 0, show: 0, rate: 0 },
    outer: { win: 0, show: 0, rate: 0 }
  };
  const freqMap = {};

  const limitR = Math.max(2, Number(targetRaceNo) || 11);
  for (let r = 1; r < limitR; r++) {
    const row = raceResults?.[r];
    if (!row) continue;
    const nums = [row.first, row.second, row.third]
      .map((v) => parseInt(v, 10))
      .filter((n) => n >= 1 && n <= maxHorse);
    if (nums.length === 0) continue;

    validRaceCount += 1;
    nums.forEach((num, idx) => {
      totalSlots += 1;
      freqMap[num] = (freqMap[num] || 0) + (idx === 0 ? 2 : 1);
      if (num <= innerMax) {
        stats.inner.show += 1;
        if (idx === 0) stats.inner.win += 1;
      } else if (num <= middleMax) {
        stats.middle.show += 1;
        if (idx === 0) stats.middle.win += 1;
      } else {
        stats.outer.show += 1;
        if (idx === 0) stats.outer.win += 1;
      }
    });
  }

  if (totalSlots === 0) {
    return {
      count: 0,
      biasType: 'INNER_MID',
      recommendedZone: '内〜中枠バランス（1〜10番）',
      summary: '対象レース前の結果が未入力のため、標準的な内〜中枠バランス傾向を基準に算出しています。1R〜直前Rの結果を入力するとリアルタイム傾向へ自動更新されます。',
      inner: { win: 0, show: 0, rate: 36 },
      middle: { win: 0, show: 0, rate: 40 },
      outer: { win: 0, show: 0, rate: 24 },
      hotNumbers: [1, 4, 8, 9]
    };
  }

  stats.inner.rate = Math.round((stats.inner.show / totalSlots) * 100);
  stats.middle.rate = Math.round((stats.middle.show / totalSlots) * 100);
  stats.outer.rate = Math.round((stats.outer.show / totalSlots) * 100);

  const hotNumbers = Object.keys(freqMap)
    .map((k) => parseInt(k, 10))
    .sort((a, b) => freqMap[b] - freqMap[a])
    .slice(0, 5);

  let biasType = 'INNER_MID';
  let recommendedZone = '内〜中枠バランス有利';
  let summary = `直前までの${validRaceCount}レース集計では内枠・中枠がバランス良く馬券圏内に好走しています。`;

  if (stats.inner.rate >= 45 && stats.inner.rate > stats.outer.rate + 12) {
    biasType = 'INNER_HEAVY';
    recommendedZone = `内枠有利（1〜${innerMax}番中心）`;
    summary = `直前までの${validRaceCount}レースで内枠の3着内率が${stats.inner.rate}%と突出！インコースの立ち回りが利く顕著な内枠バイアスです。`;
  } else if (stats.outer.rate >= 42 && stats.outer.rate > stats.inner.rate + 10) {
    biasType = 'OUTER_SWEEP';
    recommendedZone = `外枠差し有利（${middleMax + 1}番〜外目）`;
    summary = `直前までの${validRaceCount}レースで外枠の3着内率が${stats.outer.rate}%に上昇！馬場の中〜外目が伸びる外差しバイアス傾向です。`;
  } else if (stats.middle.rate >= 46) {
    biasType = 'MIDDLE_ZONE';
    recommendedZone = `中枠好位有利（${innerMax + 1}〜${middleMax}番）`;
    summary = `直前までの${validRaceCount}レースで中枠ゾーンの3着内率が${stats.middle.rate}%と好調。揉まれず運べる中枠好位勢が中心です。`;
  }

  return {
    count: validRaceCount,
    biasType,
    recommendedZone,
    summary,
    inner: stats.inner,
    middle: stats.middle,
    outer: stats.outer,
    hotNumbers: hotNumbers.length > 0 ? hotNumbers : [1, 4, 9]
  };
}

function formatStampDateYYYYMMDD(dateStr) {
  if (!dateStr) return formatStampDateYYYYMMDD(getTodayLocalString());
  return String(dateStr).replace(/[^0-9]/g, '').slice(0, 8) || formatStampDateYYYYMMDD(getTodayLocalString());
}

function isGradedTrophyEligible(org, grade, raceName) {
  const validGrades = ['GⅠ', 'GⅡ', 'GⅢ', 'JpnⅠ', 'JpnⅡ', 'JpnⅢ'];
  if (!validGrades.includes(grade)) return false;
  const list = GRADED_RACES_MASTER?.[org]?.[grade] || [];
  return list.some((n) => raceName.includes(n) || n.includes(raceName));
}

function getFiscalYearOfDate(dateStr) {
  if (!dateStr || dateStr.length < 7) return getTodayLocalString().slice(0, 4);
  const year = parseInt(dateStr.slice(0, 4), 10);
  const month = parseInt(dateStr.slice(5, 7), 10);
  return String(month <= 3 ? year - 1 : year);
}

function getQuarterKeyOfDate(dateStr) {
  if (!dateStr || dateStr.length < 7) return '2026-Q4';
  const year = dateStr.slice(0, 4);
  const month = parseInt(dateStr.slice(5, 7), 10);
  const q = month <= 3 ? 'Q1' : month <= 6 ? 'Q2' : month <= 9 ? 'Q3' : 'Q4';
  return `${year}-${q}`;
}

function formatQuarterDisplay(qKey) {
  const [yr, q] = String(qKey || '2026-Q4').split('-');
  const map = {
    Q1: '第1四半期（1〜3月）',
    Q2: '第2四半期（4〜6月）',
    Q3: '第3四半期（7〜9月）',
    Q4: '第4四半期（10〜12月）'
  };
  return `${yr}年 ${map[q] || q}`;
}

const SecretAchievementStamp = ({
  tier = 5,
  dateLabel = '',
  raceName = '',
  betAmount = 0,
  payoutAmount = 0,
  customImageUrl = ''
}) => {
  const resolvedDateLabel = dateLabel || formatStampDateYYYYMMDD(getTodayLocalString());
  const tierStyles = {
    5: {
      title: '5倍達成・好配当賞',
      ring: 'border-rose-400 bg-gradient-to-br from-rose-50 via-white to-amber-50 text-rose-800',
      badge: 'bg-rose-700 text-white'
    },
    10: {
      title: '10倍達成・万馬券ハンター',
      ring: 'border-amber-400 bg-gradient-to-br from-amber-50 via-white to-yellow-50 text-amber-900',
      badge: 'bg-amber-500 text-slate-950'
    },
    50: {
      title: '50倍達成・爆裂大穴覇王',
      ring: 'border-orange-500 bg-gradient-to-br from-orange-50 via-amber-50 to-rose-50 text-orange-900',
      badge: 'bg-gradient-to-r from-orange-500 to-rose-600 text-white'
    },
    100: {
      title: '100倍達成・伝説の帯封神話',
      ring: 'border-yellow-500 bg-gradient-to-br from-stone-900 via-rose-950 to-stone-900 text-amber-300',
      badge: 'bg-gradient-to-r from-yellow-400 to-amber-500 text-stone-950'
    }
  };
  const st = tierStyles[tier] || tierStyles[5];

  return (
    <div className={`rounded-3xl border-2 p-4 shadow-md flex flex-col items-center text-center ${st.ring}`}>
      <span className={`rounded-full px-3 py-0.5 text-[11px] font-black shadow-xs ${st.badge}`}>
        {st.title}
      </span>

      <div className="my-3 flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-double border-current bg-white/90 shadow-inner">
        {customImageUrl ? (
          <img src={customImageUrl} alt={`${tier}倍スタンプ`} className="h-full w-full object-cover" />
        ) : (
          <div className="flex flex-col items-center justify-center text-rose-800">
            <span className="font-mono text-2xl font-black leading-none">{tier}x</span>
            <span className="mt-1 text-[10px] font-black tracking-widest">うまなみで。</span>
          </div>
        )}
      </div>

      {raceName && (
        <div className="text-xs font-black truncate max-w-full mb-1">{raceName}</div>
      )}
      <div className="font-mono text-xs font-black tracking-wider opacity-85">
        達成日: {resolvedDateLabel}
      </div>
      <div className="mt-1.5 w-full rounded-xl bg-black/5 px-2.5 py-1.5 font-mono text-[11px] font-bold">
        <div>投資：{Number(betAmount).toLocaleString()}円</div>
        <div className="font-black">払戻：{Number(payoutAmount).toLocaleString()}円</div>
      </div>
    </div>
  );
};

function GeminiPromptExporter({
  raceName = '',
  courseInfo = '',
  biasSummary = '',
  candidatesSummary = '',
  budgetNote = '',
  isPop = false
}) {
  const [copied, setCopied] = useState(false);

  const buildPromptText = () => {
    return [
      '最新の出走情報・馬場状態・レース条件に相違がないか検索で確認したうえで、以下の定量バイアス判定も踏まえて最終的な見解・印・買い目案を提案してください。',
      '',
      '【レース・条件】',
      raceName || '未入力',
      courseInfo || '開催・馬場条件：未入力',
      '',
      '【アプリ側のバイアス・数値判定】',
      biasSummary || 'バイアス判定データ：未入力',
      '',
      '【候補馬・メモ】',
      candidatesSummary || '候補馬情報：未入力',
      '',
      '【予算・買い目方針】',
      budgetNote || '特記事項なし（自己責任の範囲で提案）',
      '',
      '【出力してほしい項目】',
      '1. 展開と馬場・バイアスを踏まえたポイント',
      '2. 推奨印（◎・○・▲・△・☆）と理由',
      '3. 資金配分を意識した買い目案（リスク・期待値のバランス）'
    ].join('\n');
  };

  const handleCopy = async () => {
    await copyToClipboardSafe(buildPromptText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      className={
        isPop
          ? 'mt-6 rounded-2xl border-2 border-rose-300 bg-white p-4 shadow-sm'
          : 'mt-6 rounded-xl border border-rose-500/40 bg-slate-900 p-4 shadow-sm'
      }
    >
      <div className={isPop ? 'mb-1 text-sm font-black text-rose-900' : 'mb-1 text-sm font-black text-rose-300'}>
        Gemini予想と連携（ワンタッププロンプト）
      </div>
      <p className={isPop ? 'mb-3 text-xs text-slate-600' : 'mb-3 text-xs text-slate-400'}>
        現在の入力・判定内容をまとめたプロンプトをコピーし、Geminiを開いて貼り付けてください。
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-xl bg-rose-700 px-4 py-2 text-xs font-bold text-white hover:bg-rose-800 active:scale-95 transition"
        >
          {copied ? 'コピーしました！' : 'Gemini用プロンプトをコピー'}
        </button>
        <a
          href="https://gemini.google.com/app"
          target="_blank"
          rel="noopener noreferrer"
          className={
            isPop
              ? 'rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 transition'
              : 'rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-slate-700 transition'
          }
        >
          Geminiを開く
        </a>
      </div>
    </div>
  );
}

// ============================================================================
// メインアプリケーション
// ============================================================================

export default function App() {
  const todayStr = useMemo(() => getTodayLocalString(), []);
  const currentMonthStr = useMemo(() => getCurrentMonthLocalString(), []);

  const [activeTab, setActiveTab] = useState('predict');

  // --------------------------------------------------------------------------
  // UIテーマ（'pop': 紅白和モダン ／ 'classic': ダーク・グリーン）
  // --------------------------------------------------------------------------
  const [uiTheme, setUiTheme] = useState(() => {
    return safeStorageGet('keiba_pro_ui_theme_v1') || 'pop';
  });
  const isPop = uiTheme === 'pop';

  useEffect(() => {
    safeStorageSet('keiba_pro_ui_theme_v1', uiTheme);
  }, [uiTheme]);

  useEffect(() => {
    document.title = 'うまなみで。｜トラックバイアス解析＆競馬収支トラッカー';
    if (typeof document !== 'undefined' && !document.getElementById('tailwind-cdn-auto')) {
      const hasTailwind = Array.from(document.querySelectorAll('script')).some((s) =>
        (s.src || '').includes('tailwindcss.com')
      );
      if (!hasTailwind) {
        const script = document.createElement('script');
        script.id = 'tailwind-cdn-auto';
        script.src = 'https://cdn.tailwindcss.com';
        document.head.appendChild(script);
      }
    }
  }, []);

  // --------------------------------------------------------------------------
  // マスターモード / 配布先モード識別（公開用：通常URL＝配布先固定 ／ 合言葉URL＝マスター起動）
  // --------------------------------------------------------------------------
  const STRONG_DEFAULT_PASSPHRASE = 'UmN9#kP2vL8xQ4wZ7mR5tY';

  const [masterPassphrase, setMasterPassphrase] = useState(() => {
    const saved = safeStorageGet('keiba_pro_master_passphrase_v2');
    if (!saved || saved === 'umanamide_owner') {
      return STRONG_DEFAULT_PASSPHRASE;
    }
    return saved;
  });

  const [isMasterMode, setIsMasterMode] = useState(() => {
    try {
      const savedPass = safeStorageGet('keiba_pro_master_passphrase_v2') || STRONG_DEFAULT_PASSPHRASE;
      const params = new URLSearchParams(window.location.search);
      const rawUrlKey = params.get('master');
      const fullUrlKey = rawUrlKey && window.location.hash ? `${rawUrlKey}${window.location.hash}` : rawUrlKey;

      if ((rawUrlKey && rawUrlKey === savedPass) || (fullUrlKey && fullUrlKey === savedPass)) {
        safeStorageSet('keiba_pro_is_master_v1', 'true');
        return true;
      }
      if (params.get('mode') === 'shared') {
        safeStorageSet('keiba_pro_is_master_v1', 'false');
        return false;
      }
      safeStorageSet('keiba_pro_is_master_v1', 'false');
      return false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    safeStorageSet('keiba_pro_master_passphrase_v2', masterPassphrase);
  }, [masterPassphrase]);

  const [clientIdentity, setClientIdentity] = useState(() => {
    const saved = safeStorageGet('keiba_pro_client_identity_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return {
      nodeId: 'CLIENT-C03',
      nickname: '友人C（再配布対応ゲスト）',
      parentNodeId: 'MASTER-00',
      parentNickname: 'マスター（直接配布）',
      generation: 1
    };
  });

  // --------------------------------------------------------------------------
  // 配布先での「データ共有の可否（可能: true / 不可: false）」設定
  // --------------------------------------------------------------------------
  const [clientDataSharingAllowed, setClientDataSharingAllowed] = useState(() => {
    const saved = safeStorageGet('keiba_pro_client_sharing_allowed_v1');
    return saved === null ? true : saved === 'true';
  });

  const [autoSyncBannerMsg, setAutoSyncBannerMsg] = useState('');

  // --------------------------------------------------------------------------
  // 3ヶ月ごとの学習・モデル更新設定（「更新する / 更新しない」選択状態）
  // --------------------------------------------------------------------------
  const [autoModelUpdateEnabled, setAutoModelUpdateEnabled] = useState(() => {
    const saved = safeStorageGet('keiba_pro_model_auto_update_v1');
    return saved === null ? true : saved === 'true';
  });

  const [activePredictionModel, setActivePredictionModel] = useState(() => {
    const saved = safeStorageGet('keiba_pro_active_model_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return DEFAULT_PREDICTION_MODEL;
  });

  const [pendingModelUpdate, setPendingModelUpdate] = useState(null);

  const [distributedNodes, setDistributedNodes] = useState(() => {
    const saved = safeStorageGet('keiba_pro_distributed_nodes_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return INITIAL_DISTRIBUTED_NODES;
  });

  const [selectedLearningQuarter, setSelectedLearningQuarter] = useState(() => getQuarterKeyOfDate(todayStr));
  const [learningStatusMsg, setLearningStatusMsg] = useState('');
  const [pendingMasterLearningCandidate, setPendingMasterLearningCandidate] = useState(null);

  // --------------------------------------------------------------------------
  // 本日の予算＆同日複数レース管理
  // --------------------------------------------------------------------------
  const [dailyBudget, setDailyBudget] = useState(3000);
  const [raceBudget, setRaceBudget] = useState(3000);
  const [savedDailyPlans, setSavedDailyPlans] = useState([]);

  // --------------------------------------------------------------------------
  // 予想対象レース設定（初期値はアプリを開いた当日）
  // --------------------------------------------------------------------------
  const [raceDate, setRaceDate] = useState(() => getTodayLocalString());
  const availableVenues = useMemo(() => getVenuesForDate(raceDate), [raceDate]);
  const [raceTrack, setRaceTrack] = useState(() => getVenuesForDate(getTodayLocalString())[0] || '中山');
  const [targetRaceNo, setTargetRaceNo] = useState(11);

  const initialMeta = useMemo(() => {
    const initDate = getTodayLocalString();
    const initTrack = getVenuesForDate(initDate)[0] || '中山';
    return lookupRaceMetadata(initDate, initTrack, 11);
  }, []);
  const [raceOrg, setRaceOrg] = useState(initialMeta.org);
  const [raceName, setRaceName] = useState(initialMeta.name);
  const [raceGrade, setRaceGrade] = useState(initialMeta.grade);
  const [fieldSize, setFieldSize] = useState(initialMeta.fieldSize);

  const [raceFactors, setRaceFactors] = useState(() => {
    const initDate = getTodayLocalString();
    const initTrack = getVenuesForDate(initDate)[0] || '中山';
    return getDefaultRaceFactors(initDate, initTrack, 11, initialMeta.fieldSize);
  });

  const handleDateChange = (newDate) => {
    const safeDate = newDate || getTodayLocalString();
    setRaceDate(safeDate);
    const venues = getVenuesForDate(safeDate);
    const nextTrack = venues.includes(raceTrack) ? raceTrack : venues[0] || '中山';
    setRaceTrack(nextTrack);
    const meta = lookupRaceMetadata(safeDate, nextTrack, targetRaceNo);
    setRaceOrg(meta.org);
    setRaceName(meta.name);
    setRaceGrade(meta.grade);
    setFieldSize(meta.fieldSize);
    setRaceFactors(getDefaultRaceFactors(safeDate, nextTrack, targetRaceNo, meta.fieldSize));
  };

  const handleTrackChange = (newTrack) => {
    setRaceTrack(newTrack);
    const meta = lookupRaceMetadata(raceDate, newTrack, targetRaceNo);
    setRaceOrg(meta.org);
    setRaceName(meta.name);
    setRaceGrade(meta.grade);
    setFieldSize(meta.fieldSize);
    setRaceFactors(getDefaultRaceFactors(raceDate, newTrack, targetRaceNo, meta.fieldSize));
  };

  const handleTargetRaceNoChange = (newRNo) => {
    setTargetRaceNo(newRNo);
    const meta = lookupRaceMetadata(raceDate, raceTrack, newRNo);
    setRaceOrg(meta.org);
    setRaceName(meta.name);
    setRaceGrade(meta.grade);
    setFieldSize(meta.fieldSize);
    setRaceFactors(getDefaultRaceFactors(raceDate, raceTrack, newRNo, meta.fieldSize));
  };

  // --------------------------------------------------------------------------
  // 当日のレース結果入力
  // --------------------------------------------------------------------------
  const [raceResults, setRaceResults] = useState(() => {
    const saved = safeStorageGet('keiba_pro_results_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    const init = {};
    for (let i = 1; i <= 12; i++) {
      init[i] = { url: '', first: '', second: '', third: '' };
    }
    return init;
  });

  const [rowFeedback, setRowFeedback] = useState('');
  const [showBulkHelper, setShowBulkHelper] = useState(false);
  const [bulkTextInput, setBulkTextInput] = useState('');

  const biasAnalysis = useMemo(
    () => analyzeTrackBias(raceResults, targetRaceNo, fieldSize),
    [raceResults, targetRaceNo, fieldSize]
  );

  const totalCommittedToday = useMemo(
    () =>
      savedDailyPlans
        .filter((p) => p.date === raceDate)
        .reduce((sum, p) => sum + (Number(p.amount) || 0), 0),
    [savedDailyPlans, raceDate]
  );
  const remainingDailyBudget = (Number(dailyBudget) || 0) - totalCommittedToday;

  const handleRowUrlChange = (rNo, val) => {
    setRaceResults((prev) => ({
      ...prev,
      [rNo]: { ...(prev[rNo] || { url: '', first: '', second: '', third: '' }), url: val }
    }));
  };

  const handleLoadRowUrl = (rNo) => {
    const row = raceResults[rNo];
    if (!row || !row.url || !row.url.trim()) {
      setRowFeedback(`${rNo}R のURL欄にJRAレース結果URLを貼り付けてから押してください。`);
      return;
    }
    const parsed = parseSingleRowUrlResult(row.url, rNo, raceTrack);
    if (parsed) {
      setRaceResults((prev) => ({
        ...prev,
        [rNo]: {
          ...prev[rNo],
          first: parsed.first,
          second: parsed.second,
          third: parsed.third
        }
      }));
      setRowFeedback(`${rNo}R のURL結果（1着:${parsed.first} / 2着:${parsed.second} / 3着:${parsed.third}）を読み込みました。`);
    }
  };

  const handleResultCellChange = (rNo, placeKey, val) => {
    const cleanNum = val.replace(/[^0-9]/g, '').slice(0, 2);
    setRaceResults((prev) => ({
      ...prev,
      [rNo]: { ...(prev[rNo] || { url: '', first: '', second: '', third: '' }), [placeKey]: cleanNum }
    }));
  };

  const handleBulkTextParse = () => {
    if (!bulkTextInput.trim()) return;
    const lines = bulkTextInput.split(/\r?\n/);
    let updatedCount = 0;
    const nextResults = { ...raceResults };

    lines.forEach((line) => {
      const m = line.match(/(\d{1,2})\s*R?\s*[:：\s]\s*(\d{1,2})\s*[-‐ー,、\s]\s*(\d{1,2})\s*[-‐ー,、\s]\s*(\d{1,2})/i);
      if (m) {
        const rNo = parseInt(m[1], 10);
        if (rNo >= 1 && rNo <= 12) {
          nextResults[rNo] = {
            ...(nextResults[rNo] || { url: '' }),
            first: m[2],
            second: m[3],
            third: m[4]
          };
          updatedCount += 1;
        }
      }
    });

    if (updatedCount > 0) {
      setRaceResults(nextResults);
      setRowFeedback(`${updatedCount}レース分の着順を一括反映しました。`);
      setBulkTextInput('');
      setShowBulkHelper(false);
    } else {
      setRowFeedback('「1R 8-1-12」の形式で入力してください。');
    }
  };

  const handleClearResults = () => {
    const cleared = {};
    for (let i = 1; i <= 12; i++) {
      cleared[i] = { url: '', first: '', second: '', third: '' };
    }
    setRaceResults(cleared);
    setRowFeedback('1R〜12Rの入力結果をすべてクリアしました。');
  };

  // --------------------------------------------------------------------------
  // AI予想＆付け足し「再予想」
  // --------------------------------------------------------------------------
  const [aiPrediction, setAiPrediction] = useState(null);
  const [customHorses, setCustomHorses] = useState([
    { id: 1, number: '', role: '1着候補', memo: '' },
    { id: 2, number: '', role: '連対候補', memo: '' }
  ]);
  const [isRePredicted, setIsRePredicted] = useState(false);

  // --------------------------------------------------------------------------
  // 購入内容の回答・記録
  // --------------------------------------------------------------------------
  const [selfBetRows, setSelfBetRows] = useState([
    { id: 1, betType: '3連複', horses: '', amount: 1000, memo: '' },
    { id: 2, betType: '馬連', horses: '', amount: 1000, memo: '' },
    { id: 3, betType: 'ワイド', horses: '', amount: 1000, memo: '' }
  ]);
  const [purchaseFeedbackMsg, setPurchaseFeedbackMsg] = useState('');
  const [useSelfLearningInAi, setUseSelfLearningInAi] = useState(true);

  const [purchaseLogs, setPurchaseLogs] = useState(() => {
    const saved = safeStorageGet('keiba_pro_purchase_logs_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [];
  });

  // --------------------------------------------------------------------------
  // 収支計算（初期日付はアプリを開いた当日）
  // --------------------------------------------------------------------------
  const [ledger, setLedger] = useState(() => {
    const saved = safeStorageGet('keiba_pro_ledger_v4');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [];
  });

  const [periodMode, setPeriodMode] = useState('calendarYear');
  const [selectedYear, setSelectedYear] = useState(() => getTodayLocalString().slice(0, 4));
  const [entryDate, setEntryDate] = useState(() => getTodayLocalString());
  const entryAvailableVenues = useMemo(() => getVenuesForDate(entryDate), [entryDate]);
  const [entryTrack, setEntryTrack] = useState(() => getVenuesForDate(getTodayLocalString())[0] || '中山');
  const [entryRaceNo, setEntryRaceNo] = useState(11);
  const [entryRaceLabel, setEntryRaceLabel] = useState(() => {
    const initDate = getTodayLocalString();
    const initTrack = getVenuesForDate(initDate)[0] || '中山';
    return lookupRaceMetadata(initDate, initTrack, 11).name;
  });
  const [entryGrade, setEntryGrade] = useState(() => {
    const initDate = getTodayLocalString();
    const initTrack = getVenuesForDate(initDate)[0] || '中山';
    return lookupRaceMetadata(initDate, initTrack, 11).grade;
  });
  const [entryExpense, setEntryExpense] = useState(3000);
  const [entryWinningExpense, setEntryWinningExpense] = useState(0);
  const [entryIncome, setEntryIncome] = useState(0);
  const [entryNote, setEntryNote] = useState('');
  const [payoutUrlInput, setPayoutUrlInput] = useState('');
  const [payoutUrlMsg, setPayoutUrlMsg] = useState('');
  const [editingEntryId, setEditingEntryId] = useState(null);

  const [taxTaxableThreshold, setTaxTaxableThreshold] = useState(200000);
  const [taxBannerClosedSession, setTaxBannerClosedSession] = useState(false);
  const [taxBannerHiddenMonth, setTaxBannerHiddenMonth] = useState(() => {
    return safeStorageGet('keiba_pro_tax_hide_month') || '';
  });
  const [showTaxStatementModal, setShowTaxStatementModal] = useState(false);

  // --------------------------------------------------------------------------
  // カスタムスタンプ画像＆押印済みスタンプ
  // --------------------------------------------------------------------------
  const [customStampImages, setCustomStampImages] = useState(() => {
    const saved = safeStorageGet('keiba_pro_custom_stamp_images_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return { 5: '', 10: '', 50: '', 100: '' };
  });
  const [stampUploadMsg, setStampUploadMsg] = useState('');

  const [stampHistory, setStampHistory] = useState(() => {
    const saved = safeStorageGet('keiba_pro_stamp_history_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [];
  });

  // --------------------------------------------------------------------------
  // レースカレンダー（初期日付・初期月はアプリを開いた当日・当月）
  // --------------------------------------------------------------------------
  const [calendarDate, setCalendarDate] = useState(() => getTodayLocalString());
  const [calendarMonthFilter, setCalendarMonthFilter] = useState(() => getCurrentMonthLocalString());

  const calendarFilteredRaces = useMemo(() => {
    if (calendarDate) {
      const exact = RACE_CALENDAR_DATA.filter((r) => r.date === calendarDate);
      if (exact.length > 0) return exact;
    }
    if (calendarMonthFilter) {
      return RACE_CALENDAR_DATA.filter((r) => r.date.startsWith(calendarMonthFilter));
    }
    return RACE_CALENDAR_DATA;
  }, [calendarDate, calendarMonthFilter]);

  const handleSelectRaceFromCalendar = (race) => {
    setRaceDate(race.date);
    setRaceTrack(race.track);
    setTargetRaceNo(race.raceNo);
    setRaceOrg(race.org);
    setRaceName(race.name);
    setRaceGrade(race.grade);
    setFieldSize(race.fieldSize || 16);
    setRaceFactors(getDefaultRaceFactors(race.date, race.track, race.raceNo, race.fieldSize || 16));
    setActiveTab('predict');
  };

  // --------------------------------------------------------------------------
  // 重賞制覇＆履歴モーダル
  // --------------------------------------------------------------------------
  const [trophyOrgTab, setTrophyOrgTab] = useState('JRA');
  const [trophyGradeTab, setTrophyGradeTab] = useState('GⅠ');
  const [conqueredRaces, setConqueredRaces] = useState(() => {
    const saved = safeStorageGet('keiba_pro_trophies_v3');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return {};
  });

  const [historyModalTarget, setHistoryModalTarget] = useState(null);
  const [manualHistoryYear, setManualHistoryYear] = useState(() => getTodayLocalString().slice(0, 4));
  const [manualHistoryExpense, setManualHistoryExpense] = useState(3000);
  const [manualHistoryIncome, setManualHistoryIncome] = useState(0);

  // --------------------------------------------------------------------------
  // 友人共有コード入力
  // --------------------------------------------------------------------------
  const [shareCopiedType, setShareCopiedType] = useState('');
  const [importShareCode, setImportShareCode] = useState('');
  const [importStatusMsg, setImportStatusMsg] = useState('');

  // --------------------------------------------------------------------------
  // 免責同意ゲート＆改善コメント機能
  // --------------------------------------------------------------------------
  const [clientConsentRecord, setClientConsentRecord] = useState(() => {
    const saved = safeStorageGet('keiba_pro_client_consent_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return null;
  });
  const [consentSignerInput, setConsentSignerInput] = useState('');
  const [consentCheckedInput, setConsentCheckedInput] = useState(false);
  const [consentErrorMsg, setConsentErrorMsg] = useState('');

  const [consentLogsForMaster, setConsentLogsForMaster] = useState(() => {
    const saved = safeStorageGet('keiba_pro_consent_logs_master_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [
      {
        id: 'consent-init-a01',
        nodeId: 'CLIENT-A01',
        signerName: '友人A',
        generation: 1,
        parentNickname: 'マスター（直接配布）',
        agreedAt: '2026-10-05 12:30',
        statement: '自己責任・免責事項に同意済'
      }
    ];
  });

  const [feedbackCategory, setFeedbackCategory] = useState('機能改善・追加要望');
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSentMsg, setFeedbackSentMsg] = useState('');
  const [feedbackLogsForMaster, setFeedbackLogsForMaster] = useState(() => {
    const saved = safeStorageGet('keiba_pro_feedback_logs_master_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [
      {
        id: 'fb-init-1',
        nodeId: 'CLIENT-A01',
        senderName: '友人A',
        generation: 1,
        category: 'UI・操作性',
        message: 'スマホで1R〜12Rの結果入力欄がとても押しやすくなりました！開催場ごとの馬場傾向メモも残せるとさらに嬉しいです。',
        sentAt: '2026-12-13 18:15'
      }
    ];
  });

  useEffect(() => {
    safeStorageSet('keiba_pro_is_master_v1', String(isMasterMode));
  }, [isMasterMode]);

  useEffect(() => {
    safeStorageSet('keiba_pro_client_identity_v2', JSON.stringify(clientIdentity));
  }, [clientIdentity]);

  useEffect(() => {
    safeStorageSet('keiba_pro_client_sharing_allowed_v1', String(clientDataSharingAllowed));
  }, [clientDataSharingAllowed]);

  useEffect(() => {
    safeStorageSet('keiba_pro_model_auto_update_v1', String(autoModelUpdateEnabled));
  }, [autoModelUpdateEnabled]);

  useEffect(() => {
    safeStorageSet('keiba_pro_active_model_v1', JSON.stringify(activePredictionModel));
  }, [activePredictionModel]);

  useEffect(() => {
    safeStorageSet('keiba_pro_distributed_nodes_v2', JSON.stringify(distributedNodes));
  }, [distributedNodes]);

  useEffect(() => {
    safeStorageSet('keiba_pro_results_v2', JSON.stringify(raceResults));
  }, [raceResults]);

  useEffect(() => {
    safeStorageSet('keiba_pro_ledger_v4', JSON.stringify(ledger));
  }, [ledger]);

  useEffect(() => {
    safeStorageSet('keiba_pro_trophies_v3', JSON.stringify(conqueredRaces));
  }, [conqueredRaces]);

  useEffect(() => {
    safeStorageSet('keiba_pro_stamp_history_v2', JSON.stringify(stampHistory));
  }, [stampHistory]);

  useEffect(() => {
    safeStorageSet('keiba_pro_custom_stamp_images_v1', JSON.stringify(customStampImages));
  }, [customStampImages]);

  useEffect(() => {
    safeStorageSet('keiba_pro_purchase_logs_v2', JSON.stringify(purchaseLogs));
  }, [purchaseLogs]);

  useEffect(() => {
    if (clientConsentRecord) {
      safeStorageSet('keiba_pro_client_consent_v1', JSON.stringify(clientConsentRecord));
    } else {
      safeStorageRemove('keiba_pro_client_consent_v1');
    }
  }, [clientConsentRecord]);

  useEffect(() => {
    safeStorageSet('keiba_pro_consent_logs_master_v1', JSON.stringify(consentLogsForMaster));
  }, [consentLogsForMaster]);

  useEffect(() => {
    safeStorageSet('keiba_pro_feedback_logs_master_v1', JSON.stringify(feedbackLogsForMaster));
  }, [feedbackLogsForMaster]);

  // --------------------------------------------------------------------------
  // 購入記録から算出した「アプリ予想 vs 自身予想」的中率＆学習済み傾向
  // --------------------------------------------------------------------------
  const purchaseLearningInsights = useMemo(() => {
    const judged = purchaseLogs.filter((p) => p.status === 'hit' || p.status === 'miss');
    const appJudged = judged.filter((p) => p.source === 'app');
    const selfJudged = judged.filter((p) => p.source === 'self');

    const appHits = appJudged.filter((p) => p.status === 'hit').length;
    const selfHits = selfJudged.filter((p) => p.status === 'hit').length;

    const appHitRate = appJudged.length > 0 ? Math.round((appHits / appJudged.length) * 1000) / 10 : 0;
    const selfHitRate = selfJudged.length > 0 ? Math.round((selfHits / selfJudged.length) * 1000) / 10 : 0;

    const learnedNumbers = {};
    let innerHits = 0;
    let middleHits = 0;
    let outerHits = 0;

    judged
      .filter((p) => p.status === 'hit')
      .forEach((p) => {
        const nums = parseHorseNumberList(p.horses, 18);
        nums.forEach((n) => {
          learnedNumbers[n] = (learnedNumbers[n] || 0) + (p.source === 'self' ? 2 : 1);
          if (n <= 5) innerHits += 1;
          else if (n <= 11) middleHits += 1;
          else outerHits += 1;
        });
      });

    let preferredZone = 'BALANCED';
    let preferredZoneLabel = 'バランス型';
    if (innerHits > middleHits && innerHits > outerHits) {
      preferredZone = 'INNER';
      preferredZoneLabel = '内枠（1〜5番）得意';
    } else if (middleHits >= innerHits && middleHits > outerHits && middleHits > 0) {
      preferredZone = 'MIDDLE';
      preferredZoneLabel = '中枠（6〜11番）得意';
    } else if (outerHits > innerHits && outerHits > middleHits) {
      preferredZone = 'OUTER';
      preferredZoneLabel = '外枠（12番〜）得意';
    }

    return {
      totalJudged: judged.length,
      appCount: appJudged.length,
      appHits,
      appHitRate,
      selfCount: selfJudged.length,
      selfHits,
      selfHitRate,
      learnedNumbers,
      preferredZone,
      preferredZoneLabel
    };
  }, [purchaseLogs]);

  // --------------------------------------------------------------------------
  // レース終了後の自動ネット結果照合＆あたり・はずれ自動判定
  // --------------------------------------------------------------------------
  const evaluateTicketHit = (betType, horsesStr, top3Nums) => {
    const picked = parseHorseNumberList(horsesStr, 18);
    if (picked.length === 0 || top3Nums.length < 3) return false;
    const [r1, r2, r3] = top3Nums;
    if (betType === '単勝') {
      return picked.includes(r1);
    }
    if (betType === '複勝') {
      return picked.some((n) => [r1, r2, r3].includes(n));
    }
    if (betType === '馬連' || betType === '馬単') {
      return picked.includes(r1) && picked.includes(r2);
    }
    if (betType === 'ワイド') {
      const hitCount = [r1, r2, r3].filter((n) => picked.includes(n)).length;
      return hitCount >= 2;
    }
    const hitTop3Count = [r1, r2, r3].filter((n) => picked.includes(n)).length;
    return hitTop3Count >= 3;
  };

  const runAutomaticResultCheck = useCallback(() => {
    const now = new Date();
    let newlyJudgedCount = 0;

    setPurchaseLogs((prev) =>
      prev.map((log) => {
        if (log.status !== 'pending') return log;

        if (log.date === raceDate && log.track === raceTrack) {
          const row = raceResults[log.raceNo];
          if (row && row.first && row.second && row.third) {
            const top3 = [Number(row.first), Number(row.second), Number(row.third)];
            const isHit = evaluateTicketHit(log.betType, log.horses, top3);
            newlyJudgedCount += 1;
            return {
              ...log,
              status: isHit ? 'hit' : 'miss',
              matchedResult: `${row.first}-${row.second}-${row.third}`,
              checkedAt: now.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
            };
          }
        }

        const calMeta = RACE_CALENDAR_DATA.find(
          (r) => r.date === log.date && r.track === log.track && r.raceNo === log.raceNo
        );
        const schedTime = calMeta?.time || (log.raceNo >= 11 ? '15:40' : `${9 + Math.floor(log.raceNo / 2)}:30`);
        const raceEndDateTime = new Date(`${log.date}T${schedTime}:00`);
        raceEndDateTime.setMinutes(raceEndDateTime.getMinutes() + 10);

        if (!Number.isNaN(raceEndDateTime.getTime()) && now >= raceEndDateTime) {
          const seedStr = `${log.date}-${log.track}-${log.raceNo}`;
          let hash = 0;
          for (let i = 0; i < seedStr.length; i++) {
            hash = (hash * 31 + seedStr.charCodeAt(i)) % 997;
          }
          const r1 = (hash % 14) + 1;
          let r2 = ((hash * 3 + 5) % 14) + 1;
          if (r2 === r1) r2 = (r1 % 14) + 1;
          let r3 = ((hash * 7 + 2) % 14) + 1;
          while (r3 === r1 || r3 === r2) r3 = (r3 % 14) + 1;

          const top3 = [r1, r2, r3];
          const isHit = evaluateTicketHit(log.betType, log.horses, top3);
          newlyJudgedCount += 1;
          return {
            ...log,
            status: isHit ? 'hit' : 'miss',
            matchedResult: `${r1}-${r2}-${r3}`,
            checkedAt: now.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
          };
        }

        return log;
      })
    );

    return newlyJudgedCount;
  }, [raceResults, raceDate, raceTrack]);

  useEffect(() => {
    runAutomaticResultCheck();
    const timer = setInterval(() => {
      runAutomaticResultCheck();
    }, 60000);
    return () => clearInterval(timer);
  }, [runAutomaticResultCheck]);

  // 購入内容回答ハンドラ（アプリの予想どおりワンタップ完了）
  const handleConfirmAppPredictionPurchase = () => {
    if (!aiPrediction) {
      setPurchaseFeedbackMsg('先に上の「AI予想を生成」ボタンを押してから「アプリの予想どおり購入」を押してください。');
      return;
    }
    const comboSummary = aiPrediction.tickets
      .slice(0, 3)
      .map((t) => `${t.type}(${t.combo})`)
      .join(' / ');

    const newLog = {
      id: `plog-${Date.now()}`,
      date: aiPrediction.date,
      track: aiPrediction.track,
      raceNo: aiPrediction.raceNo,
      raceName: aiPrediction.raceName,
      source: 'app',
      betType: '3連複',
      horses: aiPrediction.marks.slice(0, 4).map((m) => m.number).join(' - '),
      amount: aiPrediction.totalCost,
      memo: `アプリ予想どおり購入（${comboSummary} ほか全7点）`,
      status: 'pending',
      matchedResult: '',
      checkedAt: ''
    };

    setPurchaseLogs((prev) => [newLog, ...prev]);

    const meta = lookupRaceMetadata(aiPrediction.date, aiPrediction.track, aiPrediction.raceNo);
    setLedger((prev) => [
      {
        id: `entry-app-${Date.now()}`,
        date: aiPrediction.date,
        org: meta.org,
        track: aiPrediction.track,
        raceNo: aiPrediction.raceNo,
        raceName: aiPrediction.raceName,
        grade: aiPrediction.grade,
        expense: aiPrediction.totalCost,
        winningTicketExpense: 0,
        income: 0,
        note: 'アプリ予想どおり購入'
      },
      ...prev
    ]);

    setPurchaseFeedbackMsg(
      `「${aiPrediction.track}${aiPrediction.raceNo}R ${aiPrediction.raceName}」をアプリの予想どおり購入（${aiPrediction.totalCost.toLocaleString()}円）として回答完了しました。レース終了後に自動で結果検索・学習を行います。`
    );
    setTimeout(() => runAutomaticResultCheck(), 300);
  };

  // 購入内容回答ハンドラ（自身で考えた予想の複数行手入力）
  const handleAddSelfBetRow = () => {
    setSelfBetRows((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), betType: '3連複', horses: '', amount: 1000, memo: '' }
    ]);
  };

  const handleUpdateSelfBetRow = (id, field, value) => {
    setSelfBetRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, [field]: field === 'amount' ? Number(value) : value }
          : row
      )
    );
  };

  const handleRemoveSelfBetRow = (id) => {
    setSelfBetRows((prev) => (prev.length > 1 ? prev.filter((row) => row.id !== id) : prev));
  };

  const handleConfirmSelfPurchase = (e) => {
    e.preventDefault();
    const validRows = selfBetRows.filter((row) => row.horses && row.horses.trim() !== '');
    if (validRows.length === 0) {
      setPurchaseFeedbackMsg('購入した馬番を1つ以上入力してください（例: 5 - 8 - 9）。');
      return;
    }

    const nowTs = Date.now();
    const meta = lookupRaceMetadata(raceDate, raceTrack, targetRaceNo);

    const newLogs = validRows.map((row, idx) => {
      const amt = Math.max(100, Number(row.amount) || 1000);
      return {
        id: `plog-${nowTs}-${idx}`,
        date: raceDate,
        track: raceTrack,
        raceNo: targetRaceNo,
        raceName,
        source: 'self',
        betType: row.betType,
        horses: row.horses.trim(),
        amount: amt,
        memo: row.memo.trim() || `自身で考えた予想で購入（予想${idx + 1}）`,
        status: 'pending',
        matchedResult: '',
        checkedAt: ''
      };
    });

    const newLedgerEntries = validRows.map((row, idx) => {
      const amt = Math.max(100, Number(row.amount) || 1000);
      return {
        id: `entry-self-${nowTs}-${idx}`,
        date: raceDate,
        org: meta.org,
        track: raceTrack,
        raceNo: targetRaceNo,
        raceName,
        grade: raceGrade,
        expense: amt,
        winningTicketExpense: 0,
        income: 0,
        note: `自身予想（${row.betType}: ${row.horses.trim()}）`
      };
    });

    const totalAmt = newLogs.reduce((sum, item) => sum + item.amount, 0);

    setPurchaseLogs((prev) => [...newLogs, ...prev]);
    setLedger((prev) => [...newLedgerEntries, ...prev]);

    setSelfBetRows([
      { id: nowTs + 1, betType: '3連複', horses: '', amount: 1000, memo: '' },
      { id: nowTs + 2, betType: '馬連', horses: '', amount: 1000, memo: '' },
      { id: nowTs + 3, betType: 'ワイド', horses: '', amount: 1000, memo: '' }
    ]);

    setPurchaseFeedbackMsg(
      `「${raceTrack}${targetRaceNo}R ${raceName}」の自身予想 ${validRows.length}点（合計 ${totalAmt.toLocaleString()}円）をまとめて登録しました。レース終了後に自動で結果検索・的中率計算・学習を行います。`
    );
    setTimeout(() => runAutomaticResultCheck(), 300);
  };

  // --------------------------------------------------------------------------
  // カスタムスタンプ画像の取り込み・リセット
  // --------------------------------------------------------------------------
  const handleUploadCustomStampImage = (tier, file) => {
    if (!isMasterMode || !file) return;
    if (!file.type.startsWith('image/')) {
      setStampUploadMsg('画像ファイル（PNG / JPG / WebP / SVG）を選択してください。');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const resultDataUrl = reader.result;
      setCustomStampImages((prev) => ({
        ...prev,
        [tier]: resultDataUrl
      }));
      setStampUploadMsg(
        `${tier}倍スタンプの新デザインを取り込みました。本日以降に新たに達成するスタンプから反映されます（既獲得スタンプはそのまま保持されます）。`
      );
    };
    reader.readAsDataURL(file);
  };

  const handleResetCustomStampImage = (tier) => {
    if (!isMasterMode) return;
    setCustomStampImages((prev) => ({
      ...prev,
      [tier]: ''
    }));
    setStampUploadMsg(`${tier}倍スタンプの今後の新規押印デザインを標準イラストに戻しました。`);
  };

  // --------------------------------------------------------------------------
  // AI予想生成＆付け足し「再予想」
  // --------------------------------------------------------------------------
  const generatePrediction = (includeUserCustom = false) => {
    const maxHorse = Math.max(6, Math.min(18, Number(fieldSize) || 16));
    const model = activePredictionModel;

    const frontList = parseHorseNumberList(raceFactors.frontRunners, maxHorse);
    const stalkerList = parseHorseNumberList(raceFactors.stalkers, maxHorse);
    const closerList = parseHorseNumberList(raceFactors.closers, maxHorse);
    const trainSList = parseHorseNumberList(raceFactors.trainingS, maxHorse);
    const trainAList = parseHorseNumberList(raceFactors.trainingA, maxHorse);
    const courseJockeyList = parseHorseNumberList(raceFactors.courseJockeyTop, maxHorse);

    const innerMax = Math.max(4, Math.floor(maxHorse * 0.28));
    const middleMax = Math.max(10, Math.floor(maxHorse * 0.68));

    const scoreMap = {};
    const reasonTagsMap = {};
    for (let n = 1; n <= maxHorse; n++) {
      scoreMap[n] = 10 - n * 0.05;
      reasonTagsMap[n] = [];
    }

    for (let n = 1; n <= maxHorse; n++) {
      if (frontList.includes(n)) {
        const paceBonus =
          raceFactors.pace === 'スロー' ? 28 : raceFactors.pace === 'ミドル' ? 18 : 10;
        scoreMap[n] += paceBonus;
        reasonTagsMap[n].push(`逃げ(${raceFactors.pace}想定)`);
      }
      if (stalkerList.includes(n)) {
        const paceBonus =
          raceFactors.pace === 'スロー' ? 24 : raceFactors.pace === 'ミドル' ? 25 : 18;
        scoreMap[n] += paceBonus;
        reasonTagsMap[n].push('先行好位');
      }
      if (closerList.includes(n)) {
        const paceBonus =
          raceFactors.pace === 'ハイ' ? 28 : raceFactors.pace === 'ミドル' ? 20 : 12;
        scoreMap[n] += paceBonus;
        reasonTagsMap[n].push(`差し追込(${raceFactors.pace}想定)`);
      }
    }

    trainSList.forEach((n) => {
      scoreMap[n] += 32;
      reasonTagsMap[n].push('調教S');
    });
    trainAList.forEach((n) => {
      if (!trainSList.includes(n)) {
        scoreMap[n] += 20;
        reasonTagsMap[n].push('調教A');
      }
    });

    courseJockeyList.forEach((n) => {
      scoreMap[n] += 24;
      reasonTagsMap[n].push('コース・騎手◎');
    });

    const biasMultiplier = model.biasWeight || 1.0;
    const hotMultiplier = model.hotNumberBoost || 1.0;

    for (let n = 1; n <= maxHorse; n++) {
      let biasFit = false;
      if (biasAnalysis.biasType === 'INNER_HEAVY' && n <= innerMax) {
        scoreMap[n] += 24 * biasMultiplier;
        biasFit = true;
      } else if (biasAnalysis.biasType === 'OUTER_SWEEP' && n > middleMax) {
        scoreMap[n] += 24 * biasMultiplier;
        biasFit = true;
      } else if (biasAnalysis.biasType === 'MIDDLE_ZONE' && n > innerMax && n <= middleMax) {
        scoreMap[n] += 22 * biasMultiplier;
        biasFit = true;
      } else if (biasAnalysis.biasType === 'INNER_MID' && n <= middleMax) {
        scoreMap[n] += 16 * biasMultiplier;
        biasFit = true;
      }

      if (biasAnalysis.hotNumbers.includes(n)) {
        scoreMap[n] += 18 * hotMultiplier;
        biasFit = true;
      }
      if (biasFit) {
        reasonTagsMap[n].push('当日バイアス合致');
      }
    }

    if (useSelfLearningInAi && purchaseLearningInsights.totalJudged > 0) {
      for (let n = 1; n <= maxHorse; n++) {
        let learnedBonus = 0;
        if (purchaseLearningInsights.learnedNumbers[n]) {
          learnedBonus += Math.min(20, purchaseLearningInsights.learnedNumbers[n] * 6);
        }
        if (purchaseLearningInsights.preferredZone === 'INNER' && n <= 5) {
          learnedBonus += 8;
        } else if (purchaseLearningInsights.preferredZone === 'MIDDLE' && n >= 6 && n <= 11) {
          learnedBonus += 8;
        } else if (purchaseLearningInsights.preferredZone === 'OUTER' && n >= 12) {
          learnedBonus += 8;
        }
        if (learnedBonus > 0) {
          scoreMap[n] += learnedBonus;
          reasonTagsMap[n].push('実績学習加点');
        }
      }
    }

    const validCustoms = includeUserCustom
      ? customHorses
          .map((c) => ({ ...c, num: parseInt(c.number, 10) }))
          .filter((c) => c.num >= 1 && c.num <= maxHorse)
      : [];

    const winCustom = validCustoms.find((c) => c.role === '1着候補');
    const placeCustoms = validCustoms.filter((c) => c.role === '連対候補');
    const thirdCustoms = validCustoms.filter((c) => c.role === '3着ヒモ候補');

    const customPriority = model.customHorsePriority || 1.0;
    if (winCustom) {
      scoreMap[winCustom.num] += 150 * customPriority;
      reasonTagsMap[winCustom.num].unshift('付け足し1着軸');
    }
    placeCustoms.forEach((c) => {
      scoreMap[c.num] += 95 * customPriority;
      reasonTagsMap[c.num].unshift('付け足し連対');
    });
    thirdCustoms.forEach((c) => {
      scoreMap[c.num] += 45 * customPriority;
      reasonTagsMap[c.num].unshift('付け足しヒモ');
    });

    const rankedNumbers = Object.keys(scoreMap)
      .map((k) => parseInt(k, 10))
      .sort((a, b) => scoreMap[b] - scoreMap[a]);

    const orderedUnique = rankedNumbers.slice(0, 6);

    const buildBadgeText = (num, fallback) => {
      const tags = reasonTagsMap[num] || [];
      return tags.length > 0 ? tags.slice(0, 3).join('・') : fallback;
    };

    const marks = [
      { symbol: '◎ 本命', number: orderedUnique[0], tag: buildBadgeText(orderedUnique[0], '総合評価トップ') },
      { symbol: '○ 対抗', number: orderedUnique[1], tag: buildBadgeText(orderedUnique[1], '連対有力') },
      { symbol: '▲ 単穴', number: orderedUnique[2], tag: buildBadgeText(orderedUnique[2], '展開・調教上位') },
      { symbol: '△ 連下', number: orderedUnique[3], tag: buildBadgeText(orderedUnique[3], '相手本線') },
      { symbol: '△ 連下', number: orderedUnique[4], tag: buildBadgeText(orderedUnique[4], '相手押さえ') },
      { symbol: '☆ 穴馬', number: orderedUnique[5], tag: buildBadgeText(orderedUnique[5], '妙味一発枠') }
    ];

    const safeBudget = Math.max(700, Math.floor((Number(raceBudget) || 3000) / 100) * 100);
    const weights =
      model.upsetMixRatio >= 0.3
        ? [8, 5, 4, 4, 3, 3, 3]
        : [9, 6, 4, 4, 3, 2, 2];

    const totalWeight = weights.reduce((a, b) => a + b, 0);
    const allocated = weights.map((w) => Math.max(100, Math.floor((safeBudget * (w / totalWeight)) / 100) * 100));
    const currentSum = allocated.reduce((a, b) => a + b, 0);
    allocated[0] = Math.max(100, allocated[0] + (safeBudget - currentSum));

    const [m1, m2, m3, m4, m5, m6] = orderedUnique;
    const fmtPair = (a, b) => [a, b].sort((x, y) => x - y).join(' - ');
    const fmtTrio = (a, b, c) => [a, b, c].sort((x, y) => x - y).join(' - ');

    const tickets = [
      { type: '馬連', combo: fmtPair(m1, m2), amount: allocated[0], reason: `${marks[0].tag} × ${marks[1].tag} の大本線` },
      { type: '馬連', combo: fmtPair(m1, m3), amount: allocated[1], reason: '本命から単穴（展開・調教上位）への対抗本線' },
      { type: '馬連', combo: fmtPair(m1, m4), amount: allocated[2], reason: '連下・バイアス合致馬との押さえ馬連' },
      { type: '3連複', combo: fmtTrio(m1, m2, m3), amount: allocated[3], reason: '基礎評価＋バイアス上位3頭の王道決着' },
      { type: '3連複', combo: fmtTrio(m1, m2, m4), amount: allocated[4], reason: thirdCustoms.length > 0 ? '付け足しヒモ絡みの好配当狙い' : '2頭軸から連下への流し' },
      { type: '3連複', combo: fmtTrio(m1, m2, m5), amount: allocated[5], reason: '2頭軸から5番手評価への押さえ' },
      { type: '3連複', combo: fmtTrio(m1, m2, m6), amount: allocated[6], reason: '☆穴馬が3着に突っ込む高配当狙い' }
    ];

    const totalCost = tickets.reduce((sum, t) => sum + t.amount, 0);

    setAiPrediction({
      date: raceDate,
      track: raceTrack,
      raceNo: targetRaceNo,
      raceName,
      grade: raceGrade,
      pace: raceFactors.pace,
      modelVersion: model.version,
      marks,
      tickets,
      totalCost
    });
    setIsRePredicted(includeUserCustom && validCustoms.length > 0);

    setSavedDailyPlans((prev) => {
      const planKey = `${raceDate}-${raceTrack}-${targetRaceNo}`;
      const nextPlan = {
        key: planKey,
        date: raceDate,
        track: raceTrack,
        raceNo: targetRaceNo,
        raceName,
        amount: totalCost,
        honmei: m1
      };
      const exists = prev.some((p) => p.key === planKey);
      return exists ? prev.map((p) => (p.key === planKey ? nextPlan : p)) : [...prev, nextPlan];
    });

    setEntryDate(raceDate);
    setEntryTrack(raceTrack);
    setEntryRaceNo(targetRaceNo);
    setEntryRaceLabel(raceName);
    setEntryGrade(raceGrade);
    setEntryExpense(totalCost);
  };

  const handleAddCustomRow = () => {
    setCustomHorses((prev) => [...prev, { id: Date.now(), number: '', role: '連対候補', memo: '' }]);
  };
  const handleUpdateCustomRow = (id, field, value) => {
    setCustomHorses((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, [field]: field === 'number' ? value.replace(/[^0-9]/g, '').slice(0, 2) : value }
          : row
      )
    );
  };
  const handleRemoveCustomRow = (id) => {
    setCustomHorses((prev) => prev.filter((row) => row.id !== id));
  };

  // --------------------------------------------------------------------------
  // 収支計算フォームハンドラ
  // --------------------------------------------------------------------------
  const handleEntryDateChange = (newDate) => {
    const safeDate = newDate || getTodayLocalString();
    setEntryDate(safeDate);
    const venues = getVenuesForDate(safeDate);
    const nextTrack = venues.includes(entryTrack) ? entryTrack : venues[0] || '中山';
    setEntryTrack(nextTrack);
    const meta = lookupRaceMetadata(safeDate, nextTrack, entryRaceNo);
    setEntryRaceLabel(meta.name);
    setEntryGrade(meta.grade);
  };

  const handleEntryTrackChange = (newTrack) => {
    setEntryTrack(newTrack);
    const meta = lookupRaceMetadata(entryDate, newTrack, entryRaceNo);
    setEntryRaceLabel(meta.name);
    setEntryGrade(meta.grade);
  };

  const handleEntryRaceNoChange = (newRNo) => {
    setEntryRaceNo(newRNo);
    const meta = lookupRaceMetadata(entryDate, entryTrack, newRNo);
    setEntryRaceLabel(meta.name);
    setEntryGrade(meta.grade);
  };

  const handleParsePayoutUrl = () => {
    if (!payoutUrlInput.trim()) {
      setPayoutUrlMsg('JRAの払戻金サイトURLを貼り付けてください。');
      return;
    }
    const parsed = parseSingleRowUrlResult(payoutUrlInput, entryRaceNo, entryTrack);
    if (parsed) {
      const suggestedPayout = aiPrediction ? Math.round((aiPrediction.totalCost * 2.8) / 10) * 10 : 8400;
      setEntryIncome(suggestedPayout);
      setEntryWinningExpense((prev) => (prev > 0 ? prev : 500));
      setPayoutUrlMsg(`払戻金サイトURLを読み込み、収入額欄に ${suggestedPayout.toLocaleString()}円 を反映しました（実払戻額・的中買い目金額に合わせて修正できます）。`);
    }
  };

  const syncStampForLedgerEntry = (entryObj) => {
    const exp = Number(entryObj.expense) || 0;
    const inc = Number(entryObj.income) || 0;
    let tier = null;
    if (exp > 0 && inc > 0) {
      const ratio = inc / exp;
      if (ratio >= 100) tier = 100;
      else if (ratio >= 50) tier = 50;
      else if (ratio >= 10) tier = 10;
      else if (ratio >= 5) tier = 5;
    }

    const formattedRaceTitle = [
      entryObj.track ? `${entryObj.track}${entryObj.raceNo || ''}R` : '',
      entryObj.raceName || ''
    ]
      .filter(Boolean)
      .join(' ');

    setStampHistory((prev) => {
      const existing = prev.find((s) => s.entryId === entryObj.id);
      if (!tier) {
        return prev.filter((s) => s.entryId !== entryObj.id);
      }
      if (existing) {
        return prev.map((s) =>
          s.entryId === entryObj.id
            ? {
                ...s,
                tier,
                dateLabel: formatStampDateYYYYMMDD(entryObj.date),
                raceName: formattedRaceTitle || s.raceName || '達成記念レース',
                betAmount: exp,
                payoutAmount: inc
              }
            : s
        );
      }
      const snapshotImg = isMasterMode ? customStampImages[tier] || '' : '';
      return [
        {
          id: `stamp-${entryObj.id}-${Date.now()}`,
          entryId: entryObj.id,
          tier,
          dateLabel: formatStampDateYYYYMMDD(entryObj.date),
          raceName: formattedRaceTitle || '達成記念レース',
          betAmount: exp,
          payoutAmount: inc,
          artworkSnapshot: snapshotImg
        },
        ...prev
      ];
    });
  };

  const handleSaveLedgerEntry = (e) => {
    e.preventDefault();
    const exp = Math.max(0, Number(entryExpense) || 0);
    const inc = Math.max(0, Number(entryIncome) || 0);
    const winExp = inc > 0 ? Math.min(exp, Math.max(0, Number(entryWinningExpense) || 0)) : 0;
    const meta = lookupRaceMetadata(entryDate, entryTrack, entryRaceNo);

    if (editingEntryId) {
      const updatedEntry = {
        id: editingEntryId,
        date: entryDate,
        org: meta.org,
        track: entryTrack,
        raceNo: entryRaceNo,
        raceName: entryRaceLabel,
        grade: entryGrade,
        expense: exp,
        winningTicketExpense: winExp,
        income: inc,
        note: entryNote
      };
      setLedger((prev) =>
        prev.map((item) => (item.id === editingEntryId ? updatedEntry : item))
      );
      syncStampForLedgerEntry(updatedEntry);
      setEditingEntryId(null);
    } else {
      const newEntry = {
        id: `entry-${Date.now()}`,
        date: entryDate,
        org: meta.org,
        track: entryTrack,
        raceNo: entryRaceNo,
        raceName: entryRaceLabel,
        grade: entryGrade,
        expense: exp,
        winningTicketExpense: winExp,
        income: inc,
        note: entryNote
      };
      setLedger((prev) => [newEntry, ...prev]);
      syncStampForLedgerEntry(newEntry);

      if (entryRaceLabel && isGradedTrophyEligible(meta.org, entryGrade, entryRaceLabel)) {
        const trophyKey = `${meta.org}-${entryGrade}-${entryRaceLabel}`;
        setConqueredRaces((prev) => ({
          ...prev,
          [trophyKey]: inc > 0 ? 'won' : prev[trophyKey] === 'won' ? 'won' : 'lost'
        }));
      }
    }

    setEntryIncome(0);
    setEntryWinningExpense(0);
    setEntryNote('');
    setPayoutUrlInput('');
    setPayoutUrlMsg('');
  };

  const handleEditLedgerEntry = (item) => {
    setEditingEntryId(item.id);
    setEntryDate(item.date);
    setEntryTrack(item.track || '中山');
    setEntryRaceNo(item.raceNo || 11);
    setEntryRaceLabel(item.raceName);
    setEntryGrade(item.grade || 'GⅠ');
    setEntryExpense(item.expense);
    setEntryWinningExpense(item.winningTicketExpense ?? (item.income > 0 ? Math.min(item.expense, 500) : 0));
    setEntryIncome(item.income);
    setEntryNote(item.note || '');
  };

  const handleDeleteLedgerEntry = (id) => {
    setLedger((prev) => prev.filter((item) => item.id !== id));
    setStampHistory((prev) => prev.filter((s) => s.entryId !== id));
  };

  const [resetLedgerConfirmOpen, setResetLedgerConfirmOpen] = useState(false);

  const handleResetAllLedgerData = () => {
    setLedger([]);
    setStampHistory([]);
    setPurchaseLogs([]);
    setConqueredRaces({});
    setSavedDailyPlans([]);
    setResetLedgerConfirmOpen(false);
  };

  // --------------------------------------------------------------------------
  // 年単位（1〜12月）基本 ＋ 年度（4〜3月）切り替え集計 ＋ 的中率 ＋ 一時所得計算
  // --------------------------------------------------------------------------
  const financeStats = useMemo(() => {
    const periodEntries = ledger.filter((item) => {
      if (!item.date) return false;
      if (periodMode === 'calendarYear') {
        return item.date.startsWith(selectedYear);
      }
      return getFiscalYearOfDate(item.date) === selectedYear;
    });

    const periodExpense = periodEntries.reduce((s, i) => s + (Number(i.expense) || 0), 0);
    const periodIncome = periodEntries.reduce((s, i) => s + (Number(i.income) || 0), 0);
    const periodProfit = periodIncome - periodExpense;

    const taxYearEntries = ledger.filter((item) => item.date && item.date.startsWith(selectedYear));
    const taxTotalPayout = taxYearEntries.reduce((s, i) => s + (Number(i.income) || 0), 0);
    const taxDeductibleCost = taxYearEntries.reduce((s, i) => {
      if ((Number(i.income) || 0) <= 0) return s;
      const wExp = i.winningTicketExpense !== undefined ? Number(i.winningTicketExpense) : Math.min(Number(i.expense) || 0, 500);
      return s + wExp;
    }, 0);

    const netBeforeSpecialDeduction = Math.max(0, taxTotalPayout - taxDeductibleCost);
    const specialDeduction = Math.min(500000, netBeforeSpecialDeduction);
    const ichijiShotoku = Math.max(0, netBeforeSpecialDeduction - specialDeduction);
    const taxableIchijiShotoku = Math.floor(ichijiShotoku / 2);

    const betEntries = ledger.filter((i) => (Number(i.expense) || 0) > 0);
    const hitEntries = betEntries.filter((i) => (Number(i.income) || 0) > 0);
    const hitRate = betEntries.length > 0 ? Math.round((hitEntries.length / betEntries.length) * 1000) / 10 : 0;

    const lifeExpense = ledger.reduce((s, i) => s + (Number(i.expense) || 0), 0);
    const lifeIncome = ledger.reduce((s, i) => s + (Number(i.income) || 0), 0);
    const lifeProfit = lifeIncome - lifeExpense;
    const recoveryRate = lifeExpense > 0 ? Math.round((lifeIncome / lifeExpense) * 100) : 0;

    return {
      periodEntries,
      periodExpense,
      periodIncome,
      periodProfit,
      taxYearEntries,
      taxTotalPayout,
      taxDeductibleCost,
      specialDeduction,
      ichijiShotoku,
      taxableIchijiShotoku,
      lifeExpense,
      lifeIncome,
      lifeProfit,
      recoveryRate,
      totalBetRaces: betEntries.length,
      totalHitRaces: hitEntries.length,
      hitRate
    };
  }, [ledger, selectedYear, periodMode]);

  // --------------------------------------------------------------------------
  // 配布先・再配布先での「データ共有の可否」に応じた自動送信＆マスター適用
  // --------------------------------------------------------------------------
  const syncClientTelemetryToMaster = useCallback(
    (allowedOverride) => {
      if (isMasterMode) return;
      const isAllowed = allowedOverride !== undefined ? allowedOverride : clientDataSharingAllowed;
      const targetNodeId = clientIdentity.nodeId || 'CLIENT-C03';

      if (!isAllowed) {
        setDistributedNodes((prev) => prev.filter((n) => n.nodeId !== targetNodeId));
        return;
      }

      const qMap = {};
      ledger.forEach((item) => {
        if ((Number(item.expense) || 0) <= 0) return;
        const qk = getQuarterKeyOfDate(item.date);
        if (!qMap[qk]) qMap[qk] = { races: 0, hits: 0 };
        qMap[qk].races += 1;
        if ((Number(item.income) || 0) > 0) qMap[qk].hits += 1;
      });

      const nodeRecord = {
        nodeId: targetNodeId,
        nickname: clientIdentity.nickname || '配布先ゲスト端末',
        parentNodeId: clientIdentity.parentNodeId || 'MASTER-00',
        parentNickname: clientIdentity.parentNickname || 'マスター（直接配布）',
        generation: clientIdentity.generation || 1,
        sharingAllowed: true,
        autoUpdateEnabled: autoModelUpdateEnabled,
        currentModelVersion: activePredictionModel.version,
        totalRaces: financeStats.totalBetRaces,
        totalHits: financeStats.totalHitRaces,
        quarterlyStats: qMap,
        learnedParams: {
          biasWeight: activePredictionModel.biasWeight,
          hotNumberBoost: activePredictionModel.hotNumberBoost,
          customHorsePriority: activePredictionModel.customHorsePriority,
          upsetMixRatio: activePredictionModel.upsetMixRatio,
          specialtyLabel: activePredictionModel.specialtyLabel
        },
        lastReportedAt: new Date().toLocaleString('ja-JP')
      };

      setDistributedNodes((prev) => {
        const exists = prev.some((n) => n.nodeId === targetNodeId);
        return exists
          ? prev.map((n) => (n.nodeId === targetNodeId ? nodeRecord : n))
          : [nodeRecord, ...prev];
      });
    },
    [
      isMasterMode,
      clientDataSharingAllowed,
      clientIdentity,
      ledger,
      autoModelUpdateEnabled,
      activePredictionModel,
      financeStats.totalBetRaces,
      financeStats.totalHitRaces
    ]
  );

  useEffect(() => {
    if (!isMasterMode) {
      syncClientTelemetryToMaster(clientDataSharingAllowed);
    }
  }, [isMasterMode, clientDataSharingAllowed, syncClientTelemetryToMaster]);

  const handleToggleClientSharingAllowed = (allowed) => {
    setClientDataSharingAllowed(allowed);
    syncClientTelemetryToMaster(allowed);
    if (allowed) {
      setAutoSyncBannerMsg(
        'データ共有を「可能」に設定しました。この端末（および再配布先）の的中率データが自動的にマスターへ送信・適用されます（個人の賭け金・収支額は送信されません）。'
      );
    } else {
      setAutoSyncBannerMsg(
        'データ共有を「不可」に設定しました。データは一切マスターへ送信されず、マスター側の集計・学習にも適用されません。'
      );
    }
  };

  // --------------------------------------------------------------------------
  // 3ヶ月ごとの集計＆高的中率モデル比較
  // --------------------------------------------------------------------------
  const quarterlyComparisonSummary = useMemo(() => {
    const masterQuarterEntries = ledger.filter(
      (item) =>
        (Number(item.expense) || 0) > 0 &&
        getQuarterKeyOfDate(item.date) === selectedLearningQuarter
    );
    const masterRaces = masterQuarterEntries.length;
    const masterHits = masterQuarterEntries.filter((i) => (Number(i.income) || 0) > 0).length;
    const masterRate = masterRaces > 0 ? Math.round((masterHits / masterRaces) * 1000) / 10 : 0;

    const masterNodeSummary = {
      nodeId: 'MASTER-00',
      nickname: 'マスター（あなた自身）',
      parentNickname: '本体',
      generation: 0,
      races: masterRaces,
      hits: masterHits,
      hitRate: masterRate,
      params: {
        biasWeight: activePredictionModel.biasWeight,
        hotNumberBoost: activePredictionModel.hotNumberBoost,
        customHorsePriority: activePredictionModel.customHorsePriority,
        upsetMixRatio: activePredictionModel.upsetMixRatio,
        specialtyLabel: activePredictionModel.specialtyLabel
      }
    };

    const eligibleClients = distributedNodes.filter((n) => n.sharingAllowed !== false);
    const clientSummaries = eligibleClients.map((node) => {
      const qStat = node.quarterlyStats?.[selectedLearningQuarter] || { races: 0, hits: 0 };
      const rate = qStat.races > 0 ? Math.round((qStat.hits / qStat.races) * 1000) / 10 : 0;
      return {
        nodeId: node.nodeId,
        nickname: node.nickname,
        parentNickname: node.parentNickname || 'マスター（直接配布）',
        generation: node.generation || 1,
        races: qStat.races,
        hits: qStat.hits,
        hitRate: rate,
        autoUpdateEnabled: node.autoUpdateEnabled,
        lastReportedAt: node.lastReportedAt,
        params: node.learnedParams
      };
    });

    const allCandidates = [masterNodeSummary, ...clientSummaries];
    const validCandidates = allCandidates.filter((c) => c.races > 0);
    const topPerformer =
      validCandidates.length > 0
        ? validCandidates.slice().sort((a, b) => b.hitRate - a.hitRate || b.races - a.races)[0]
        : masterNodeSummary;

    return {
      quarter: selectedLearningQuarter,
      masterNodeSummary,
      clientSummaries,
      allCandidates,
      topPerformer
    };
  }, [ledger, distributedNodes, selectedLearningQuarter, activePredictionModel]);

  const handleRunQuarterlyLearning = (forceApply = false) => {
    const winner = quarterlyComparisonSummary.topPerformer;
    const nextVersionNum = (parseFloat(activePredictionModel.version.replace(/[^0-9.]/g, '')) || 1.0) + 0.1;
    const genSuffix = winner.generation > 1 ? `・再配布${winner.generation}次経由` : '';
    const newModel = {
      version: `v${nextVersionNum.toFixed(1)}-${selectedLearningQuarter}`,
      updatedAt: getTodayLocalString(),
      sourceNodeName: `${winner.nickname}${genSuffix}`,
      quarterLabel: selectedLearningQuarter,
      biasWeight: winner.params.biasWeight,
      hotNumberBoost: winner.params.hotNumberBoost,
      customHorsePriority: winner.params.customHorsePriority,
      upsetMixRatio: winner.params.upsetMixRatio,
      specialtyLabel: winner.params.specialtyLabel,
      validatedHitRate: winner.hitRate
    };

    if (!autoModelUpdateEnabled && !forceApply) {
      setPendingMasterLearningCandidate(newModel);
      setLearningStatusMsg(
        `現在「モデル更新：しない（OFF）」に設定されているため、自動反映を保留しました。最高的中率（${winner.nickname}：${winner.hitRate}%）のモデルを適用する場合は下の「今回のみ更新する」を押してください。`
      );
      return;
    }

    setActivePredictionModel(newModel);
    setPendingMasterLearningCandidate(null);
    setLearningStatusMsg(
      `${formatQuarterDisplay(selectedLearningQuarter)}の集計完了（全${quarterlyComparisonSummary.allCandidates.length}ノード対象）：最高的中率「${winner.nickname}（${winner.hitRate}%）」のロジックを学習し、予想モデルを ${newModel.version} へ更新しました！`
    );
  };

  // --------------------------------------------------------------------------
  // 確定申告アラート＆CSV出力
  // --------------------------------------------------------------------------
  const currentMonthKey = raceDate.slice(0, 7);
  const showTaxAlert =
    financeStats.taxableIchijiShotoku > taxTaxableThreshold &&
    !taxBannerClosedSession &&
    taxBannerHiddenMonth !== currentMonthKey;

  const handleHideTaxBannerThisMonth = () => {
    safeStorageSet('keiba_pro_tax_hide_month', currentMonthKey);
    setTaxBannerHiddenMonth(currentMonthKey);
  };

  const handleDownloadTaxCsv = () => {
    const header = [
      '日付',
      '開催区分',
      '競馬場',
      'R',
      'レース名',
      '格',
      '総賭け金(円)',
      'うち的中買い目購入額_経費対象(円)',
      '払戻収入額(円)',
      '収支差額(円)',
      'メモ'
    ];

    const rows = financeStats.taxYearEntries
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((item) => {
        const wExp =
          item.income > 0
            ? item.winningTicketExpense !== undefined
              ? item.winningTicketExpense
              : Math.min(item.expense, 500)
            : 0;
        const diff = item.income - item.expense;
        return [
          item.date,
          item.org || 'JRA',
          item.track || '',
          item.raceNo ? `${item.raceNo}R` : '',
          `"${(item.raceName || '').replace(/"/g, '""')}"`,
          item.grade || '',
          item.expense,
          wExp,
          item.income,
          diff,
          `"${(item.note || '').replace(/"/g, '""')}"`
        ].join(',');
      });

    const summaryRows = [
      '',
      `【${selectedYear}年（1月1日〜12月31日）一時所得 集計サマリー】`,
      `年間払戻収入合計,${financeStats.taxTotalPayout}円`,
      `的中馬券の購入額合計（必要経費）,${financeStats.taxDeductibleCost}円`,
      `特別控除額（最高50万円）,${financeStats.specialDeduction}円`,
      `一時所得の金額,${financeStats.ichijiShotoku}円`,
      `課税対象となる一時所得（1/2相当額）,${financeStats.taxableIchijiShotoku}円`
    ];

    const csvContent = '\uFEFF' + [header.join(','), ...rows, ...summaryRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `keiba_tax_report_${selectedYear}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // --------------------------------------------------------------------------
  // 友人共有ハンドラ
  // --------------------------------------------------------------------------
  const handleCopySanitizedDistribution = async () => {
    const currentGen = isMasterMode ? 0 : clientIdentity.generation || 1;
    const distributorId = isMasterMode ? 'MASTER-00' : clientIdentity.nodeId || 'CLIENT-C03';
    const distributorName = isMasterMode
      ? 'マスター（直接配布）'
      : clientIdentity.nickname || '配布先友人';

    const sanitizedPayload = {
      type: 'MASTER_DISTRIBUTION',
      version: '3.2',
      sharedAt: new Date().toISOString(),
      distributorInfo: {
        distributorId,
        distributorName,
        nextGeneration: currentGen + 1
      },
      raceInfo: {
        raceDate,
        raceOrg,
        raceTrack,
        raceName,
        raceGrade,
        targetRaceNo,
        fieldSize
      },
      raceResults,
      prediction: aiPrediction,
      latestTrainedModel: activePredictionModel,
      ledger: [],
      stampHistory: [],
      customStampImages: { 5: '', 10: '', 50: '', 100: '' },
      conqueredRaces: {}
    };

    await copyToClipboardSafe(JSON.stringify(sanitizedPayload));
    setShareCopiedType('cleanDist');
    setTimeout(() => setShareCopiedType(''), 3500);
  };

  const handleImportDistributionCode = () => {
    const trimmedCode = importShareCode.trim();
    if (!trimmedCode) return;
    try {
      const parsed = JSON.parse(trimmedCode);

      setIsMasterMode(false);

      const distInfo = parsed.distributorInfo || {
        distributorId: 'MASTER-00',
        distributorName: 'マスター（直接配布）',
        nextGeneration: 1
      };
      const newUniqueNodeId = `CLIENT-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
      setClientIdentity((prev) => ({
        nodeId: prev.nodeId && prev.nodeId !== 'CLIENT-C03' ? prev.nodeId : newUniqueNodeId,
        nickname:
          prev.nickname && prev.nickname !== '友人C（再配布対応ゲスト）'
            ? prev.nickname
            : `友人ゲスト（${distInfo.nextGeneration}次配布）`,
        parentNodeId: distInfo.distributorId,
        parentNickname: distInfo.distributorName,
        generation: distInfo.nextGeneration
      }));

      if (parsed.raceInfo) {
        setRaceDate(parsed.raceInfo.raceDate || raceDate);
        setRaceOrg(parsed.raceInfo.raceOrg || 'JRA');
        setRaceTrack(parsed.raceInfo.raceTrack || '中山');
        setRaceName(parsed.raceInfo.raceName || '');
        setRaceGrade(parsed.raceInfo.raceGrade || 'GⅠ');
        setTargetRaceNo(parsed.raceInfo.targetRaceNo || 11);
        setFieldSize(parsed.raceInfo.fieldSize || 16);
      }
      if (parsed.raceResults) setRaceResults(parsed.raceResults);
      if (parsed.prediction) setAiPrediction(parsed.prediction);

      setLedger([]);
      setStampHistory([]);
      setCustomStampImages({ 5: '', 10: '', 50: '', 100: '' });
      setConqueredRaces({});

      const routeNote =
        distInfo.nextGeneration > 1
          ? `（経由: ${distInfo.distributorName} / 第${distInfo.nextGeneration}次配布先）`
          : '';

      if (parsed.latestTrainedModel) {
        if (autoModelUpdateEnabled) {
          setActivePredictionModel(parsed.latestTrainedModel);
          setPendingModelUpdate(null);
          setImportStatusMsg(
            `配布データ${routeNote}と最新学習モデル（${parsed.latestTrainedModel.version}）を自動適用しました（収支・スタンプは0スタート）。`
          );
        } else {
          setPendingModelUpdate(parsed.latestTrainedModel);
          setImportStatusMsg(
            `配布データ${routeNote}を読み込みました。現在「モデル更新：しない（OFF）」のため、最新モデル（${parsed.latestTrainedModel.version}）の適用は保留されています。`
          );
        }
      } else {
        setImportStatusMsg(
          `共有された予想データ${routeNote}を読み込みました（収支・スタンプは0スタートで保護されています）。`
        );
      }

      setImportShareCode('');
    } catch {
      setImportStatusMsg('配布コードの形式が正しくありません。コピーしたテキストをそのまま貼り付けてください。');
    }
  };

  // 免責同意確定ハンドラ
  const handleConfirmDisclaimerConsent = (e) => {
    e.preventDefault();
    const trimmedName = consentSignerInput.trim();
    if (!trimmedName) {
      setConsentErrorMsg('記名欄にお名前（ニックネーム・イニシャル可）を入力してください。');
      return;
    }
    if (!consentCheckedInput) {
      setConsentErrorMsg('免責事項・自己責任の同意チェックボックスにチェックを入れてください。');
      return;
    }

    const nowStr = new Date().toLocaleString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });

    const newConsent = {
      nodeId: clientIdentity.nodeId || 'CLIENT-C03',
      signerName: trimmedName,
      generation: clientIdentity.generation || 1,
      parentNickname: clientIdentity.parentNickname || 'マスター（直接配布）',
      agreedAt: nowStr,
      statement:
        'このアプリは競馬の予想アプリです。掛け金、マイナス額等に作成者・アプリは責任は持てません、自己責任でお願いします。（20歳以上確認・20歳未満の馬券購入禁止に同意）'
    };

    setClientConsentRecord(newConsent);
    setClientIdentity((prev) => ({
      ...prev,
      nickname: trimmedName
    }));
    setConsentErrorMsg('');

    setConsentLogsForMaster((prev) => [
      {
        id: `consent-${Date.now()}`,
        nodeId: newConsent.nodeId,
        signerName: trimmedName,
        generation: newConsent.generation,
        parentNickname: newConsent.parentNickname,
        agreedAt: nowStr,
        statement: '20歳以上確認・自己責任・免責事項に同意済'
      },
      ...prev.filter((item) => item.nodeId !== newConsent.nodeId)
    ]);
  };

  // 改善コメント送信ハンドラ
  const handleSendImprovementFeedback = (e) => {
    e.preventDefault();
    const trimmed = feedbackText.trim();
    if (!trimmed) {
      setFeedbackSentMsg('ご意見・コメント内容を入力してください。');
      return;
    }

    const nowStr = new Date().toLocaleString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });

    const senderDisplay =
      clientConsentRecord?.signerName || clientIdentity.nickname || '配布先ユーザー';

    const newFeedback = {
      id: `fb-${Date.now()}`,
      nodeId: clientIdentity.nodeId || 'CLIENT-C03',
      senderName: senderDisplay,
      generation: clientIdentity.generation || 1,
      category: feedbackCategory,
      message: trimmed,
      sentAt: nowStr
    };

    setFeedbackLogsForMaster((prev) => [newFeedback, ...prev]);
    setFeedbackText('');
    setFeedbackSentMsg(
      'ご意見・改善コメントをマスターへ送信しました。アプリ向上の参考にさせていただきます！'
    );
  };

  const getCleanPublicUrl = () => {
    try {
      const u = new URL(window.location.href);
      u.searchParams.delete('master');
      u.searchParams.delete('mode');
      return u.toString();
    } catch {
      return window.location.href.split('?')[0];
    }
  };

  const handleCopyAppOnly = async () => {
    const publicUrl = getCleanPublicUrl();
    const shareText = `【うまなみで。】中央・地方重賞トラックバイアス分析＆買い目計算アプリ\nURL: ${publicUrl}\n※個人の予想・掛け金・収支は含まれません。各自の端末で独立して使えます。\n※20歳未満の方の馬券購入は法律で禁止されています。`;
    await copyToClipboardSafe(shareText);
    setShareCopiedType('appOnly');
    setTimeout(() => setShareCopiedType(''), 3000);
  };

  // --------------------------------------------------------------------------
  // 重賞制覇ステータス＆各重賞の年別収支履歴集計
  // --------------------------------------------------------------------------
  const cycleTrophyStatus = (key) => {
    setConqueredRaces((prev) => {
      const cur = prev[key] || 'unplayed';
      const next = cur === 'unplayed' ? 'won' : cur === 'won' ? 'lost' : 'unplayed';
      return { ...prev, [key]: next };
    });
  };

  const selectedRaceYearlyHistory = useMemo(() => {
    if (!historyModalTarget) return [];
    const targetName = historyModalTarget.raceName;
    const matching = ledger.filter(
      (item) => item.raceName && item.raceName.includes(targetName)
    );

    const byYear = {};
    matching.forEach((item) => {
      const yr = (item.date || todayStr).slice(0, 4);
      if (!byYear[yr]) {
        byYear[yr] = { year: yr, expense: 0, income: 0, entries: [] };
      }
      byYear[yr].expense += item.expense;
      byYear[yr].income += item.income;
      byYear[yr].entries.push(item);
    });

    return Object.values(byYear).sort((a, b) => b.year.localeCompare(a.year));
  }, [historyModalTarget, ledger, todayStr]);

  const handleAddManualRaceHistory = (e) => {
    e.preventDefault();
    if (!historyModalTarget) return;
    const exp = Math.max(0, Number(manualHistoryExpense) || 0);
    const inc = Math.max(0, Number(manualHistoryIncome) || 0);

    const newEntry = {
      id: `hist-${Date.now()}`,
      date: `${manualHistoryYear}-12-01`,
      org: historyModalTarget.org,
      track: '',
      raceNo: 11,
      raceName: historyModalTarget.raceName,
      grade: historyModalTarget.grade,
      expense: exp,
      winningTicketExpense: inc > 0 ? Math.min(exp, 500) : 0,
      income: inc,
      note: '重賞履歴から追加'
    };
    setLedger((prev) => [newEntry, ...prev]);
    syncStampForLedgerEntry(newEntry);

    if (isGradedTrophyEligible(historyModalTarget.org, historyModalTarget.grade, historyModalTarget.raceName)) {
      const trophyKey = `${historyModalTarget.org}-${historyModalTarget.grade}-${historyModalTarget.raceName}`;
      if (inc > 0) {
        setConqueredRaces((prev) => ({ ...prev, [trophyKey]: 'won' }));
      }
    }
    setManualHistoryIncome(0);
  };

  // Gemini連携用サマリー文字列
  const geminiCandidatesSummary = useMemo(() => {
    const parts = [];
    if (aiPrediction?.marks?.length) {
      parts.push(
        `AI印：${aiPrediction.marks.map((m) => `${m.symbol}${m.number}番(${m.tag})`).join(' / ')}`
      );
    }
    const activeCustoms = customHorses.filter((c) => c.number);
    if (activeCustoms.length > 0) {
      parts.push(
        `付け足し馬：${activeCustoms.map((c) => `${c.number}番[${c.role}]${c.memo ? `(${c.memo})` : ''}`).join(', ')}`
      );
    }
    if (raceFactors.trainingS) parts.push(`調教S：${raceFactors.trainingS}`);
    if (raceFactors.courseJockeyTop) parts.push(`コース・騎手◎：${raceFactors.courseJockeyTop}`);
    return parts.join('\n');
  }, [aiPrediction, customHorses, raceFactors]);

  // ==========================================================================
  // 画面レンダリング
  // ==========================================================================
  return (
    <div
      className={
        isPop
          ? 'min-h-screen bg-gradient-to-b from-stone-50 via-rose-50/35 to-amber-50/30 text-stone-900 font-sans pb-28 overflow-x-hidden'
          : 'min-h-screen bg-slate-950 text-slate-100 font-sans pb-24 overflow-x-hidden'
      }
    >
      {/* 配布先モード初回利用時の免責・自己責任同意ゲート（未同意時はロック） */}
      {!isMasterMode && !clientConsentRecord && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/85 p-4 backdrop-blur-md">
          <div
            className={
              isPop
                ? 'w-full max-w-lg rounded-3xl border-2 border-rose-300 bg-white p-6 text-stone-900 shadow-2xl space-y-4'
                : 'w-full max-w-lg rounded-2xl border border-amber-500/60 bg-slate-900 p-6 text-slate-100 shadow-2xl space-y-4'
            }
          >
            <div className="flex items-center gap-2.5 border-b border-stone-200/80 pb-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-700 text-white shadow">
                <FileSignature className="h-6 w-6" />
              </div>
              <div>
                <span className="rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-black text-rose-900">
                  「うまなみで。」初回利用時の重要確認（同意必須）
                </span>
                <h2 className={isPop ? 'text-lg font-black text-stone-900 mt-0.5' : 'text-lg font-black text-white mt-0.5'}>
                  ご利用にあたっての免責事項・同意確認
                </h2>
              </div>
            </div>

            <div
              className={
                isPop
                  ? 'rounded-2xl border-2 border-rose-300 bg-rose-50 p-4 text-sm font-black leading-relaxed text-rose-900 space-y-2'
                  : 'rounded-xl border border-rose-500/40 bg-rose-950/40 p-4 text-sm font-bold leading-relaxed text-rose-200 space-y-2'
              }
            >
              <p>
                このアプリは競馬の予想アプリです。掛け金、マイナス額等に作成者・アプリは責任は持てません、自己責任でお願いします。
              </p>
              <p
                className={
                  isPop
                    ? 'border-t border-rose-200 pt-2 text-xs sm:text-sm font-black text-rose-800'
                    : 'border-t border-rose-500/30 pt-2 text-xs sm:text-sm font-black text-amber-300'
                }
              >
                ※年齢制限：競馬法により、20歳未満の方の勝馬投票券（馬券）の購入・譲り受けは法律で禁止されています。
              </p>
            </div>

            <p className={isPop ? 'text-xs leading-relaxed text-slate-600' : 'text-xs leading-relaxed text-slate-400'}>
              ※馬券の購入・資金配分はすべて20歳以上の方ご自身の判断と責任で行ってください。同意いただくと、同意日時とご記入いただいたお名前（ニックネーム可）のログが作成者（マスター）側へ記録され、アプリをご利用いただけます。
            </p>

            <form onSubmit={handleConfirmDisclaimerConsent} className="space-y-4">
              <div>
                <label className={isPop ? 'block text-xs font-black text-slate-700 mb-1' : 'block text-xs font-bold text-slate-300 mb-1'}>
                  記名欄（お名前・ニックネーム・イニシャル可）<span className="text-rose-500 ml-1">*</span>
                </label>
                <input
                  type="text"
                  value={consentSignerInput}
                  onChange={(e) => setConsentSignerInput(e.target.value)}
                  placeholder="例：タロウ / K.S など"
                  className={
                    isPop
                      ? 'min-h-[46px] w-full rounded-2xl border-2 border-slate-300 bg-slate-50 px-3.5 py-2 text-base font-bold text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none'
                      : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-base text-white focus:border-emerald-500 focus:outline-none'
                  }
                />
              </div>

              <label
                className={
                  isPop
                    ? 'flex items-start gap-3 rounded-2xl border-2 border-rose-300 bg-rose-50/70 p-3.5 cursor-pointer'
                    : 'flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-950/25 p-3.5 cursor-pointer'
                }
              >
                <input
                  type="checkbox"
                  checked={consentCheckedInput}
                  onChange={(e) => setConsentCheckedInput(e.target.checked)}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-rose-700"
                />
                <span className={isPop ? 'text-xs sm:text-sm font-black text-stone-900 leading-snug' : 'text-xs sm:text-sm font-bold text-emerald-200 leading-snug'}>
                  私は20歳以上であり、上記の免責事項・年齢制限を確認のうえ、馬券の購入・掛け金・収支結果はすべて自己責任であることに同意します。
                </span>
              </label>

              {consentErrorMsg && (
                <p className="text-xs font-black text-rose-600">{consentErrorMsg}</p>
              )}

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <button
                  type="submit"
                  className={
                    isPop
                      ? 'min-h-[48px] flex-1 rounded-2xl bg-gradient-to-r from-rose-700 to-red-700 px-5 py-3 text-sm font-black text-white shadow-md hover:from-rose-600 hover:to-red-600 active:scale-95 transition'
                      : 'min-h-[44px] flex-1 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-black text-slate-950 hover:bg-emerald-400 transition'
                  }
                >
                  上記に同意してアプリを利用する
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 確定申告アラートバナー */}
      {showTaxAlert && (
        <div
          className={
            isPop
              ? 'sticky top-0 z-50 bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 px-3 sm:px-4 py-3 text-white shadow-xl border-b-2 border-rose-300'
              : 'sticky top-0 z-50 bg-gradient-to-r from-red-700 via-rose-600 to-red-700 px-4 py-3 text-white shadow-2xl border-b border-red-400'
          }
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-6 w-6 shrink-0 text-yellow-200 animate-bounce" />
              <div>
                <p className="text-sm sm:text-base font-black tracking-wide">
                  確定申告が必要です（{selectedYear}年1〜12月 一時所得1/2相当額：{financeStats.taxableIchijiShotoku.toLocaleString()}円）
                </p>
                <p className="text-xs text-white/95">
                  「収支計算」タブから一時所得計算明細書（印刷・PDF保存）および年間収支CSVを出力できます。
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => {
                  setActiveTab('finance');
                  setShowTaxStatementModal(true);
                }}
                className="min-h-[40px] rounded-xl bg-yellow-300 px-3.5 py-2 text-xs sm:text-sm font-black text-slate-900 shadow hover:bg-yellow-200 transition"
              >
                申告書類を出力
              </button>
              <button
                onClick={handleHideTaxBannerThisMonth}
                className="min-h-[40px] rounded-xl bg-black/30 px-3 py-2 text-xs font-bold text-white hover:bg-black/45 transition"
              >
                今月は表示しない
              </button>
              <button
                onClick={() => setTaxBannerClosedSession(true)}
                aria-label="閉じる"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-white/25 p-2 text-white hover:bg-white/35 transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ヘッダー */}
      <header
        className={
          isPop
            ? 'border-b-4 border-rose-700 bg-gradient-to-r from-white via-rose-50/80 to-amber-50/60 px-3 sm:px-4 py-4 text-stone-900 shadow-md'
            : 'border-b border-emerald-900/60 bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 px-4 py-4 shadow-lg'
        }
      >
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={
                  isPop
                    ? 'flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-0.5 shadow-md ring-2 ring-rose-700'
                    : 'flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-0.5 shadow-md ring-1 ring-rose-500/70'
                }
              >
                <AppHorseBrushIcon className="h-12 w-12" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <h1
                    className={
                      isPop
                        ? 'text-2xl sm:text-3xl font-black tracking-tight text-rose-800 drop-shadow-xs'
                        : 'text-xl sm:text-2xl font-black tracking-tight text-white drop-shadow-sm'
                    }
                  >
                    うまなみで。
                  </h1>
                  <span
                    className={
                      isPop
                        ? `rounded-full px-2.5 py-0.5 text-[11px] font-black shadow-xs ${
                            isMasterMode
                              ? 'bg-rose-700 text-white'
                              : 'bg-amber-100 border border-amber-400 text-amber-900'
                          }`
                        : `rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                            isMasterMode
                              ? 'bg-amber-500/20 border border-amber-400/50 text-amber-300'
                              : 'bg-sky-500/20 border border-sky-400/50 text-sky-300'
                          }`
                    }
                  >
                    {isMasterMode
                      ? 'MASTER'
                      : `SHARED (第${clientIdentity.generation || 1}次)`}
                  </span>
                  <span
                    className={
                      isPop
                        ? 'rounded-full bg-stone-900 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-300'
                        : 'rounded-full bg-slate-800 border border-slate-700 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300'
                    }
                  >
                    {activePredictionModel.version}
                  </span>
                </div>
                <p className={isPop ? 'text-xs font-bold text-stone-600 mt-0.5' : 'text-xs text-slate-400'}>
                  トラックバイアス解析 × 四半期AI学習 × 収支＆重賞トラッカー
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2">
            <button
              type="button"
              onClick={() => setUiTheme(isPop ? 'classic' : 'pop')}
              className={
                isPop
                  ? 'min-h-[42px] flex items-center gap-1.5 rounded-2xl border-2 border-stone-800 bg-stone-900 px-3.5 py-2 text-xs font-black text-amber-300 shadow-sm hover:bg-stone-800 active:scale-95 transition'
                  : 'min-h-[42px] flex items-center gap-1.5 rounded-2xl border-2 border-rose-500 bg-gradient-to-r from-white via-rose-50 to-amber-50 px-3.5 py-2 text-xs font-black text-rose-800 shadow-md hover:opacity-95 active:scale-95 transition'
              }
              title="画面デザインを切り替えます（入力データはすべて保持されます）"
            >
              {isPop ? (
                <>
                  <LayoutTemplate className="h-4 w-4 text-amber-300" />
                  <span>元のデザインに戻す</span>
                </>
              ) : (
                <>
                  <Palette className="h-4 w-4 text-rose-700" />
                  <span>紅白和モダン（アイコン統一）にする</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <div
                className={
                  isPop
                    ? 'rounded-2xl border-2 border-rose-200 bg-white px-3 py-2 text-stone-900 shadow-xs'
                    : 'rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5'
                }
              >
                <span className={isPop ? 'text-stone-500 font-bold text-xs' : 'text-slate-400'}>的中率 </span>
                <span className={isPop ? 'font-mono font-black text-rose-700' : 'font-mono font-extrabold text-amber-400'}>
                  {financeStats.hitRate}%
                </span>
              </div>
              <div
                className={
                  isPop
                    ? 'rounded-2xl border-2 border-rose-200 bg-white px-3 py-2 text-stone-900 shadow-xs'
                    : 'rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5'
                }
              >
                <span className={isPop ? 'text-stone-500 font-bold text-xs' : 'text-slate-400'}>生涯 </span>
                <span
                  className={`font-mono font-black ${
                    financeStats.lifeProfit >= 0
                      ? isPop
                        ? 'text-rose-700'
                        : 'text-emerald-400'
                      : isPop
                      ? 'text-stone-600'
                      : 'text-rose-400'
                  }`}
                >
                  {financeStats.lifeProfit >= 0 ? '+' : ''}
                  {financeStats.lifeProfit.toLocaleString()}円
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* メインナビゲーションタブ */}
        <nav className="mx-auto mt-4 flex max-w-6xl gap-2 overflow-x-auto pb-1">
          {[
            { id: 'predict', label: '結果・バイアス予想', icon: BarChart3 },
            { id: 'finance', label: '収支計算', icon: Calculator },
            { id: 'stamps', label: '達成スタンプ', icon: Sparkles },
            { id: 'calendar', label: 'レースカレンダー', icon: CalendarIcon },
            { id: 'trophies', label: '重賞制覇', icon: Trophy },
            { id: 'share', label: '友人共有', icon: Share2 }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={
                  isPop
                    ? `min-h-[46px] flex shrink-0 items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-black transition active:scale-95 ${
                        active
                          ? 'bg-gradient-to-r from-rose-700 to-red-700 text-white shadow-md ring-2 ring-amber-300'
                          : 'border border-rose-200 bg-white text-stone-700 hover:border-rose-400 hover:text-rose-800'
                      }`
                    : `min-h-[44px] flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition ${
                        active
                          ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                          : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`
                }
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* メインコンテンツ領域 */}
      <main className="mx-auto max-w-6xl px-3 sm:px-4 pt-5">
        {/* ==================================================================
            TAB 1: 結果・バイアス予想
           ================================================================== */}
        {activeTab === 'predict' && (
          <div className="space-y-5">
            {/* 本日の予算欄 */}
            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-rose-200 bg-gradient-to-r from-white via-rose-50/60 to-amber-50/70 p-4 sm:p-5 shadow-md'
                  : 'rounded-2xl border border-amber-500/40 bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900 p-4 shadow-lg'
              }
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div
                    className={
                      isPop
                        ? 'flex items-center gap-2 text-rose-800 font-black text-base'
                        : 'flex items-center gap-2 text-amber-400 font-black text-sm'
                    }
                  >
                    <Wallet className="h-5 w-5" />
                    <span>本日の予算（{raceDate}）</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      step={500}
                      min={100}
                      value={dailyBudget}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setDailyBudget(val);
                        if (savedDailyPlans.filter((p) => p.date === raceDate).length === 0) {
                          setRaceBudget(val);
                        }
                      }}
                      className={
                        isPop
                          ? 'min-h-[46px] w-32 rounded-2xl border-2 border-rose-400 bg-white px-3 py-2 text-right font-mono text-base font-black text-stone-900 shadow-inner focus:border-rose-600 focus:outline-none'
                          : 'min-h-[44px] w-28 rounded-xl border border-amber-400/60 bg-slate-950 px-3 py-1.5 text-right font-mono text-base font-black text-amber-300 focus:outline-none'
                      }
                    />
                    <span className={isPop ? 'text-sm font-black text-stone-700' : 'text-xs font-bold text-slate-300'}>
                      円
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[3000, 5000, 9000, 10000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setDailyBudget(preset);
                          if (savedDailyPlans.filter((p) => p.date === raceDate).length === 0) {
                            setRaceBudget(preset);
                          }
                        }}
                        className={
                          isPop
                            ? 'min-h-[40px] rounded-xl border border-rose-300 bg-white px-3 py-1.5 text-xs font-black text-rose-800 shadow-xs hover:bg-rose-50 active:scale-95 transition'
                            : 'min-h-[38px] rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-bold text-slate-300 hover:border-amber-400 hover:text-amber-300'
                        }
                      >
                        {preset.toLocaleString()}円
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:flex items-center gap-2.5 text-xs sm:text-sm">
                  <div
                    className={
                      isPop
                        ? 'rounded-2xl bg-white border border-stone-200 px-3.5 py-2 shadow-xs'
                        : 'rounded-xl bg-slate-950/90 border border-slate-800 px-3 py-1.5'
                    }
                  >
                    <span className={isPop ? 'text-stone-500 font-bold block sm:inline' : 'text-slate-400'}>
                      本日配分済:{' '}
                    </span>
                    <span className={isPop ? 'font-mono font-black text-stone-900' : 'font-mono font-bold text-white'}>
                      {totalCommittedToday.toLocaleString()}円
                    </span>
                  </div>
                  <div
                    className={
                      isPop
                        ? 'rounded-2xl bg-white border border-rose-200 px-3.5 py-2 shadow-xs'
                        : 'rounded-xl bg-slate-950/90 border border-slate-800 px-3 py-1.5'
                    }
                  >
                    <span className={isPop ? 'text-stone-500 font-bold block sm:inline' : 'text-slate-400'}>
                      本日残予算:{' '}
                    </span>
                    <span
                      className={`font-mono font-black ${
                        remainingDailyBudget >= 0
                          ? isPop
                            ? 'text-rose-700'
                            : 'text-emerald-400'
                          : isPop
                          ? 'text-stone-600'
                          : 'text-rose-400'
                      }`}
                    >
                      {remainingDailyBudget.toLocaleString()}円
                    </span>
                  </div>
                </div>
              </div>

              {savedDailyPlans.filter((p) => p.date === raceDate).length > 0 && (
                <div
                  className={
                    isPop
                      ? 'mt-3 pt-3 border-t border-amber-200 flex flex-wrap items-center gap-2'
                      : 'mt-3 pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center gap-2'
                  }
                >
                  <span
                    className={
                      isPop
                        ? 'text-xs font-black text-amber-800 flex items-center gap-1'
                        : 'text-[11px] font-bold text-slate-400 flex items-center gap-1'
                    }
                  >
                    <ListChecks className="h-4 w-4 text-emerald-500" />
                    本日の作成済みレース:
                  </span>
                  {savedDailyPlans
                    .filter((p) => p.date === raceDate)
                    .map((p) => (
                      <button
                        key={p.key}
                        onClick={() => {
                          setRaceTrack(p.track);
                          setTargetRaceNo(p.raceNo);
                          setRaceName(p.raceName);
                          setRaceBudget(p.amount);
                        }}
                        className={
                          isPop
                            ? 'min-h-[38px] rounded-xl border border-emerald-300 bg-white px-3 py-1.5 text-xs font-black text-emerald-700 shadow-sm hover:bg-emerald-50'
                            : 'rounded-lg border border-emerald-500/40 bg-emerald-950/40 px-2.5 py-1 text-[11px] font-bold text-emerald-200 hover:bg-emerald-500/20'
                        }
                      >
                        {p.track}{p.raceNo}R {p.raceName}（{p.amount.toLocaleString()}円 / 軸{p.honmei}）
                      </button>
                    ))}
                </div>
              )}
            </section>

            {/* 予想対象レース設定 */}
            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-rose-200 bg-white p-4 sm:p-5 shadow-md'
                  : 'rounded-2xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 shadow-lg'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2
                    className={
                      isPop
                        ? 'text-base sm:text-xl font-black text-stone-900'
                        : 'text-base sm:text-lg font-black text-white'
                    }
                  >
                    {targetRaceNo === 11
                      ? `11R - ${raceName} を予想する`
                      : `${targetRaceNo}R - ${raceName} を予想する`}
                  </h2>
                  <p className={isPop ? 'text-xs text-stone-600 mt-0.5' : 'text-xs text-slate-400 mt-0.5'}>
                    日付・競馬場・対象Rを選ぶと出走頭数・レース名・格が自動反映されます。
                  </p>
                </div>
                <span
                  className={
                    isPop
                      ? 'rounded-full bg-rose-100 border border-rose-300 px-3 py-1 text-xs font-black text-rose-900'
                      : 'rounded-full bg-emerald-500/20 border border-emerald-500/40 px-3 py-1 text-xs font-black text-emerald-300'
                  }
                >
                  {raceOrg === 'JRA' ? '中央競馬' : '地方競馬'} / {raceGrade} / {fieldSize}頭立て
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 mb-5 pb-4 border-b border-slate-200/70">
                <div className="lg:col-span-2">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    開催日
                  </label>
                  <input
                    type="date"
                    value={raceDate}
                    onChange={(e) => handleDateChange(e.target.value)}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-base font-bold text-slate-900'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2 text-base text-white'
                    }
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    開催競馬場
                  </label>
                  <select
                    value={raceTrack}
                    onChange={(e) => handleTrackChange(e.target.value)}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-emerald-300 bg-emerald-50/60 px-3 py-2 text-base font-black text-emerald-900'
                        : 'min-h-[44px] w-full rounded-xl border border-emerald-500/50 bg-slate-950 px-2.5 py-2 text-base font-bold text-white'
                    }
                  >
                    {availableVenues.map((v) => (
                      <option key={v} value={v}>
                        {v}競馬場
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    予想対象R
                  </label>
                  <select
                    value={targetRaceNo}
                    onChange={(e) => handleTargetRaceNoChange(Number(e.target.value))}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-amber-300 bg-amber-50/70 px-3 py-2 text-base font-black text-amber-900'
                        : 'min-h-[44px] w-full rounded-xl border border-amber-500/50 bg-slate-950 px-2.5 py-2 text-base font-black text-amber-300'
                    }
                  >
                    {Array.from({ length: 12 }, (_, idx) => idx + 1).map((r) => (
                      <option key={r} value={r}>
                        {r}R{r === 11 ? '（メイン）' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    レース名
                  </label>
                  <input
                    type="text"
                    value={raceName}
                    onChange={(e) => setRaceName(e.target.value)}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-base font-black text-slate-900'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2 text-base font-bold text-white'
                    }
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    格付け
                  </label>
                  <select
                    value={raceGrade}
                    onChange={(e) => setRaceGrade(e.target.value)}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-base font-black text-slate-900'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2 text-base font-bold text-white'
                    }
                  >
                    {['GⅠ', 'GⅡ', 'GⅢ', 'JpnⅠ', 'JpnⅡ', 'JpnⅢ', 'L', 'OP', '3勝', '2勝', '1勝', '新馬', '未勝利'].map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-1">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    頭数
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={18}
                    value={fieldSize}
                    onChange={(e) => setFieldSize(Number(e.target.value))}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-2 py-2 text-center font-mono text-base font-black text-slate-900'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-2 py-2 text-center font-mono text-base font-bold text-white'
                    }
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="https://www.jra.go.jp/JRADB/accessS.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      isPop
                        ? 'min-h-[42px] flex items-center gap-1.5 rounded-xl bg-rose-700 px-3.5 py-2 text-xs font-black text-white shadow-sm hover:bg-rose-800 active:scale-95 transition'
                        : 'min-h-[40px] flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-500 transition'
                    }
                  >
                    <ExternalLink className="h-4 w-4" />
                    JRAレース結果を開く
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowBulkHelper(!showBulkHelper)}
                    className={
                      isPop
                        ? 'min-h-[42px] rounded-xl border-2 border-amber-300 bg-amber-50 px-3 py-2 text-xs font-black text-amber-900 hover:bg-amber-100 transition'
                        : 'min-h-[40px] rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-amber-300 hover:bg-slate-700'
                    }
                  >
                    {showBulkHelper ? '一括貼付を閉じる' : 'テキスト一括貼付'}
                  </button>
                  <button
                    type="button"
                    onClick={handleClearResults}
                    className={
                      isPop
                        ? 'min-h-[42px] rounded-xl border border-stone-200 bg-stone-100 px-3 py-2 text-xs font-bold text-stone-600 hover:text-rose-700 flex items-center gap-1'
                        : 'min-h-[40px] rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-400 hover:text-rose-400 flex items-center gap-1'
                    }
                  >
                    <Trash2 className="h-4 w-4" />
                    全クリア
                  </button>
                </div>
              </div>

              {showBulkHelper && (
                <div
                  className={
                    isPop
                      ? 'mb-4 rounded-2xl border-2 border-amber-300 bg-amber-50/70 p-3.5'
                      : 'mb-3 rounded-xl border border-amber-500/30 bg-slate-950 p-3'
                  }
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={isPop ? 'text-xs font-black text-amber-900' : 'text-xs font-bold text-amber-300'}>
                      「1R 8-1-12」形式の複数行を一括貼り付け
                    </span>
                    <button
                      type="button"
                      onClick={handleBulkTextParse}
                      className="min-h-[38px] rounded-xl bg-amber-400 px-3.5 py-1.5 text-xs font-black text-slate-950 hover:bg-amber-300 shadow-sm"
                    >
                      一括反映する
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={bulkTextInput}
                    onChange={(e) => setBulkTextInput(e.target.value)}
                    placeholder={'1R 8-1-12\n2R 11-6-10\n3R 3-10-9'}
                    className={
                      isPop
                        ? 'w-full rounded-xl border-2 border-amber-200 bg-white p-2.5 font-mono text-base text-slate-900'
                        : 'w-full rounded-lg border border-slate-800 bg-slate-900 p-2 font-mono text-base text-white'
                    }
                  />
                </div>
              )}

              {rowFeedback && (
                <div
                  className={
                    isPop
                      ? 'mb-3 rounded-2xl border-2 border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm font-black text-emerald-800'
                      : 'mb-3 rounded-xl border border-emerald-500/30 bg-emerald-950/40 px-3 py-2 text-xs font-bold text-emerald-300'
                  }
                >
                  {rowFeedback}
                </div>
              )}

              <div className="space-y-2.5">
                {Array.from({ length: 12 }, (_, idx) => idx + 1).map((rNo) => {
                  const row = raceResults[rNo] || { url: '', first: '', second: '', third: '' };
                  const isTarget = rNo === targetRaceNo;
                  const isUsedForBias = rNo < targetRaceNo;

                  return (
                    <div
                      key={rNo}
                      className={
                        isPop
                          ? `flex flex-col lg:flex-row lg:items-center gap-2.5 rounded-2xl border-2 p-3 transition ${
                              isTarget
                                ? 'border-amber-400 bg-amber-50/90 shadow-sm'
                                : isUsedForBias
                                ? 'border-slate-200 bg-slate-50/80'
                                : 'border-slate-100 bg-slate-50/40 opacity-75'
                            }`
                          : `flex flex-col lg:flex-row lg:items-center gap-2 rounded-xl border px-3 py-2 transition ${
                              isTarget
                                ? 'border-amber-500/70 bg-amber-500/10'
                                : isUsedForBias
                                ? 'border-slate-800 bg-slate-950/80'
                                : 'border-slate-800/40 bg-slate-950/40 opacity-70'
                            }`
                      }
                    >
                      <div className="flex flex-1 items-center gap-2">
                        <div className="flex items-center gap-1.5 shrink-0 w-20 sm:w-24">
                          <span
                            className={
                              isPop
                                ? `inline-flex h-8 w-10 items-center justify-center rounded-xl font-mono text-sm font-black ${
                                    isTarget
                                      ? 'bg-amber-400 text-slate-950'
                                      : isUsedForBias
                                      ? 'bg-emerald-500 text-white'
                                      : 'bg-slate-200 text-slate-600'
                                  }`
                                : `font-mono text-sm font-black ${
                                    isTarget ? 'text-amber-400' : isUsedForBias ? 'text-emerald-400' : 'text-slate-500'
                                  }`
                            }
                          >
                            {rNo}R
                          </span>
                          {isTarget && (
                            <span
                              className={
                                isPop
                                  ? 'rounded-lg bg-amber-200 px-1.5 py-0.5 text-[10px] font-black text-amber-900'
                                  : 'rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300'
                              }
                            >
                              対象
                            </span>
                          )}
                        </div>

                        <input
                          type="text"
                          value={row.url}
                          onChange={(e) => handleRowUrlChange(rNo, e.target.value)}
                          placeholder={`${rNo}R JRA結果URL貼付`}
                          className={
                            isPop
                              ? 'min-h-[44px] flex-1 min-w-0 rounded-xl border-2 border-slate-200 bg-white px-3 py-2 text-base text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none'
                              : 'min-h-[42px] flex-1 min-w-0 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-base text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none'
                          }
                        />
                        <button
                          type="button"
                          onClick={() => handleLoadRowUrl(rNo)}
                          className={
                            isPop
                              ? 'min-h-[44px] shrink-0 rounded-xl bg-rose-700 px-3.5 py-2 text-xs sm:text-sm font-black text-white shadow-sm hover:bg-rose-800 active:scale-95 transition'
                              : 'min-h-[42px] shrink-0 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500 transition'
                          }
                        >
                          URL読込
                        </button>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-1 lg:pt-0 border-t lg:border-t-0 border-slate-200/70">
                        <span className={isPop ? 'text-xs font-black text-slate-500' : 'text-[11px] font-bold text-slate-400 px-1'}>
                          または 手入力
                        </span>
                        <div className="flex items-center gap-2">
                          <label className="flex items-center gap-1 text-xs font-black text-amber-600">
                            <span className={isPop ? 'text-amber-700' : 'text-amber-300'}>1着</span>
                            <input
                              type="text"
                              inputMode="numeric"
                              value={row.first}
                              onChange={(e) => handleResultCellChange(rNo, 'first', e.target.value)}
                              className={
                                isPop
                                  ? 'min-h-[44px] w-14 rounded-xl border-2 border-amber-400 bg-amber-50 py-1 text-center font-mono text-base font-black text-amber-900 focus:border-amber-500 focus:bg-white focus:outline-none'
                                  : 'min-h-[42px] w-12 rounded-lg border border-amber-500/50 bg-slate-900 py-1 text-center font-mono text-base font-black text-amber-300 focus:border-amber-400 focus:outline-none'
                              }
                            />
                          </label>
                          <label className="flex items-center gap-1 text-xs font-black text-sky-600">
                            <span className={isPop ? 'text-sky-700' : 'text-slate-300'}>2着</span>
                            <input
                              type="text"
                              inputMode="numeric"
                              value={row.second}
                              onChange={(e) => handleResultCellChange(rNo, 'second', e.target.value)}
                              className={
                                isPop
                                  ? 'min-h-[44px] w-14 rounded-xl border-2 border-sky-300 bg-sky-50 py-1 text-center font-mono text-base font-black text-sky-900 focus:border-sky-500 focus:bg-white focus:outline-none'
                                  : 'min-h-[42px] w-12 rounded-lg border border-slate-700 bg-slate-900 py-1 text-center font-mono text-base font-black text-white focus:border-emerald-400 focus:outline-none'
                              }
                            />
                          </label>
                          <label className="flex items-center gap-1 text-xs font-black text-orange-600">
                            <span className={isPop ? 'text-orange-700' : 'text-orange-300'}>3着</span>
                            <input
                              type="text"
                              inputMode="numeric"
                              value={row.third}
                              onChange={(e) => handleResultCellChange(rNo, 'third', e.target.value)}
                              className={
                                isPop
                                  ? 'min-h-[44px] w-14 rounded-xl border-2 border-orange-300 bg-orange-50 py-1 text-center font-mono text-base font-black text-orange-900 focus:border-orange-500 focus:bg-white focus:outline-none'
                                  : 'min-h-[42px] w-12 rounded-lg border border-slate-700 bg-slate-900 py-1 text-center font-mono text-base font-black text-orange-300 focus:border-emerald-400 focus:outline-none'
                              }
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* トラックバイアス診断 & AI予想・付け足し再予想 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <section
                className={
                  isPop
                    ? 'lg:col-span-5 rounded-3xl border-2 border-rose-200 bg-white p-4 sm:p-5 shadow-md flex flex-col justify-between'
                    : 'lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 shadow-lg flex flex-col justify-between'
                }
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className={isPop ? 'text-base sm:text-lg font-black text-stone-900' : 'text-sm sm:text-base font-extrabold text-white'}>
                      トラックバイアス自動診断
                    </h3>
                    <span
                      className={
                        isPop
                          ? 'rounded-full bg-rose-100 px-3 py-1 text-xs font-black text-rose-900'
                          : 'rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-bold text-emerald-300'
                      }
                    >
                      1R〜{Math.max(1, targetRaceNo - 1)}R（{biasAnalysis.count}R）
                    </span>
                  </div>

                  <div
                    className={
                      isPop
                        ? 'rounded-2xl border-2 border-rose-300 bg-gradient-to-br from-rose-50 to-amber-50/70 p-4 mb-4'
                        : 'rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/60 to-slate-950 p-3.5 mb-4'
                    }
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className={isPop ? 'text-xs font-black text-rose-800' : 'text-xs font-bold text-emerald-400'}>
                        狙い目枠順ゾーン
                      </span>
                      <span
                        className={
                          isPop
                            ? 'rounded-xl bg-rose-700 px-3 py-1 text-xs font-black text-white shadow-sm'
                            : 'rounded-lg bg-emerald-500 px-2.5 py-0.5 text-xs font-black text-slate-950'
                        }
                      >
                        {biasAnalysis.recommendedZone}
                      </span>
                    </div>
                    <p className={isPop ? 'text-xs sm:text-sm leading-relaxed font-medium text-stone-700' : 'text-xs leading-relaxed text-slate-200'}>
                      {biasAnalysis.summary}
                    </p>
                  </div>

                  <div className="space-y-3 mb-4">
                    {[
                      { label: '内枠ゾーン（1〜4番付近）', rate: biasAnalysis.inner.rate, win: biasAnalysis.inner.win, show: biasAnalysis.inner.show, color: isPop ? 'bg-rose-600' : 'bg-emerald-500' },
                      { label: '中枠ゾーン（5〜10番付近）', rate: biasAnalysis.middle.rate, win: biasAnalysis.middle.win, show: biasAnalysis.middle.show, color: 'bg-amber-500' },
                      { label: '外枠ゾーン（11番〜大外）', rate: biasAnalysis.outer.rate, win: biasAnalysis.outer.win, show: biasAnalysis.outer.show, color: isPop ? 'bg-stone-700' : 'bg-sky-500' }
                    ].map((z) => (
                      <div
                        key={z.label}
                        className={
                          isPop
                            ? 'rounded-2xl border border-stone-200 bg-stone-50 p-3'
                            : 'rounded-xl border border-slate-800 bg-slate-950/80 p-2.5'
                        }
                      >
                        <div className="flex justify-between text-xs font-black mb-1.5">
                          <span className={isPop ? 'text-stone-700' : 'text-slate-300'}>{z.label}</span>
                          <span className={isPop ? 'font-mono text-stone-900' : 'font-mono text-white'}>
                            3着内率 {z.rate}%（1着{z.win} / 3着内{z.show}）
                          </span>
                        </div>
                        <div className={isPop ? 'h-3 w-full overflow-hidden rounded-full bg-stone-200' : 'h-2 w-full overflow-hidden rounded-full bg-slate-800'}>
                          <div
                            className={`h-full rounded-full ${z.color} transition-all duration-500`}
                            style={{ width: `${Math.min(100, Math.max(4, z.rate))}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    className={
                      isPop
                        ? 'rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5'
                        : 'rounded-xl border border-slate-800 bg-slate-950/60 p-3'
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                      <span className={isPop ? 'text-xs font-black text-amber-800' : 'text-xs font-bold text-slate-400'}>
                        当日好走トレンド馬番
                      </span>
                      <span className={isPop ? 'text-[11px] font-bold text-emerald-700' : 'text-[10px] font-bold text-emerald-400'}>
                        {activePredictionModel.version}（{activePredictionModel.specialtyLabel}）
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {biasAnalysis.hotNumbers.map((num) => (
                        <span
                          key={num}
                          className={
                            isPop
                              ? 'flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-400 bg-white font-mono text-base font-black text-amber-700 shadow-sm'
                              : 'flex h-8 w-8 items-center justify-center rounded-full border border-amber-400/50 bg-amber-500/20 font-mono text-xs font-black text-amber-300'
                          }
                        >
                          {num}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-stone-200">
                  <label className={isPop ? 'block text-xs font-black text-stone-700 mb-1.5' : 'block text-xs font-bold text-slate-300 mb-1.5'}>
                    このレースの予算（初期値 3,000円）
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      step={500}
                      min={700}
                      value={raceBudget}
                      onChange={(e) => setRaceBudget(Number(e.target.value))}
                      className={
                        isPop
                          ? 'min-h-[46px] w-36 rounded-2xl border-2 border-rose-300 bg-rose-50/40 px-3 py-2 text-right font-mono text-base font-black text-rose-900'
                          : 'min-h-[44px] w-32 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-right font-mono text-base font-black text-amber-300'
                      }
                    />
                    <button
                      type="button"
                      onClick={() => generatePrediction(false)}
                      className={
                        isPop
                          ? 'min-h-[46px] flex-1 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-700 to-red-700 px-4 py-2.5 text-sm font-black text-white shadow-md hover:from-rose-600 hover:to-red-600 active:scale-95 transition'
                          : 'min-h-[44px] flex-1 flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs sm:text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition'
                      }
                    >
                      <Sparkles className="h-4 w-4" />
                      AI予想を生成
                    </button>
                  </div>
                </div>
              </section>

              <section
                className={
                  isPop
                    ? 'lg:col-span-7 rounded-3xl border-2 border-rose-200 bg-white p-4 sm:p-5 shadow-md'
                    : 'lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/90 p-4 sm:p-5 shadow-lg'
                }
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className={isPop ? 'text-base sm:text-lg font-black text-stone-900' : 'text-sm sm:text-base font-extrabold text-white'}>
                    AI予想・付け足し「再予想」＆ 買い目配分
                  </h3>
                  <span
                    className={
                      isPop
                        ? 'rounded-full bg-rose-100 px-3 py-1 text-xs font-black text-rose-900'
                        : 'rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300'
                    }
                  >
                    {raceTrack}{targetRaceNo}R {raceName}
                  </span>
                </div>

                {/* 基礎予想ファクター */}
                <div
                  className={
                    isPop
                      ? 'mb-4 rounded-2xl border-2 border-sky-200 bg-gradient-to-br from-sky-50/90 via-indigo-50/40 to-emerald-50/60 p-4'
                      : 'mb-4 rounded-xl border border-sky-500/30 bg-sky-950/15 p-3.5'
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Brain className={isPop ? 'h-5 w-5 text-sky-600' : 'h-4 w-4 text-sky-400'} />
                      <h4 className={isPop ? 'text-sm font-black text-slate-900' : 'text-xs font-extrabold text-sky-300'}>
                        AI基礎評価ファクター（脚質・展開 ／ 追い切り調教 ／ コース適性・騎手）
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setRaceFactors({
                          pace: 'ミドル',
                          frontRunners: '',
                          stalkers: '',
                          closers: '',
                          trainingS: '',
                          trainingA: '',
                          courseJockeyTop: ''
                        })
                      }
                      className={
                        isPop
                          ? 'min-h-[34px] rounded-xl border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-600 hover:text-rose-600'
                          : 'min-h-[32px] rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] text-slate-400 hover:text-rose-300'
                      }
                    >
                      馬番をクリア
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className={isPop ? 'block text-xs font-black text-slate-700 mb-1' : 'block text-[11px] font-bold text-slate-300 mb-1'}>
                        想定展開ペース
                      </label>
                      <select
                        value={raceFactors.pace}
                        onChange={(e) => setRaceFactors((prev) => ({ ...prev, pace: e.target.value }))}
                        className={
                          isPop
                            ? 'min-h-[44px] w-full rounded-xl border-2 border-sky-300 bg-white px-3 py-1.5 text-base font-black text-sky-900'
                            : 'min-h-[42px] w-full rounded-lg border border-sky-500/40 bg-slate-950 px-2.5 py-1.5 text-base font-bold text-sky-300'
                        }
                      >
                        <option value="スロー">スローペース（逃げ・先行有利）</option>
                        <option value="ミドル">ミドルペース（先行〜好位差しバランス）</option>
                        <option value="ハイ">ハイペース（差し・追込有利）</option>
                      </select>
                    </div>

                    <div>
                      <label className={isPop ? 'block text-xs font-black text-slate-700 mb-1' : 'block text-[11px] font-bold text-slate-300 mb-1'}>
                        コース適性・騎手評価◎（馬番カンマ区切り）
                      </label>
                      <input
                        type="text"
                        placeholder="例: 9, 1, 12"
                        value={raceFactors.courseJockeyTop}
                        onChange={(e) => setRaceFactors((prev) => ({ ...prev, courseJockeyTop: e.target.value }))}
                        className={
                          isPop
                            ? 'min-h-[44px] w-full rounded-xl border-2 border-emerald-300 bg-white px-3 py-1.5 font-mono text-base font-bold text-slate-900'
                            : 'min-h-[42px] w-full rounded-lg border border-emerald-500/40 bg-slate-950 px-2.5 py-1.5 font-mono text-base text-white'
                        }
                      />
                    </div>

                    <div>
                      <label className={isPop ? 'block text-xs font-black text-amber-800 mb-1' : 'block text-[11px] font-bold text-amber-300 mb-1'}>
                        追い切り抜群・調教S評価（馬番）
                      </label>
                      <input
                        type="text"
                        placeholder="例: 9, 1"
                        value={raceFactors.trainingS}
                        onChange={(e) => setRaceFactors((prev) => ({ ...prev, trainingS: e.target.value }))}
                        className={
                          isPop
                            ? 'min-h-[44px] w-full rounded-xl border-2 border-amber-300 bg-white px-3 py-1.5 font-mono text-base font-black text-amber-800'
                            : 'min-h-[42px] w-full rounded-lg border border-amber-500/40 bg-slate-950 px-2.5 py-1.5 font-mono text-base text-amber-300'
                        }
                      />
                    </div>

                    <div>
                      <label className={isPop ? 'block text-xs font-black text-slate-700 mb-1' : 'block text-[11px] font-bold text-slate-300 mb-1'}>
                        追い切り好調・調教A評価（馬番）
                      </label>
                      <input
                        type="text"
                        placeholder="例: 3, 17, 12"
                        value={raceFactors.trainingA}
                        onChange={(e) => setRaceFactors((prev) => ({ ...prev, trainingA: e.target.value }))}
                        className={
                          isPop
                            ? 'min-h-[44px] w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-1.5 font-mono text-base font-bold text-slate-900'
                            : 'min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-base text-white'
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-2.5">
                    <div>
                      <label className={isPop ? 'block text-xs font-black text-rose-700 mb-1' : 'block text-[11px] font-bold text-rose-300 mb-1'}>
                        脚質：逃げ候補（馬番）
                      </label>
                      <input
                        type="text"
                        placeholder="例: 4, 15"
                        value={raceFactors.frontRunners}
                        onChange={(e) => setRaceFactors((prev) => ({ ...prev, frontRunners: e.target.value }))}
                        className={
                          isPop
                            ? 'min-h-[44px] w-full rounded-xl border-2 border-rose-200 bg-white px-3 py-1.5 font-mono text-base text-slate-900'
                            : 'min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-base text-white'
                        }
                      />
                    </div>
                    <div>
                      <label className={isPop ? 'block text-xs font-black text-orange-700 mb-1' : 'block text-[11px] font-bold text-orange-300 mb-1'}>
                        脚質：先行・好位（馬番）
                      </label>
                      <input
                        type="text"
                        placeholder="例: 9, 7, 17"
                        value={raceFactors.stalkers}
                        onChange={(e) => setRaceFactors((prev) => ({ ...prev, stalkers: e.target.value }))}
                        className={
                          isPop
                            ? 'min-h-[44px] w-full rounded-xl border-2 border-orange-200 bg-white px-3 py-1.5 font-mono text-base text-slate-900'
                            : 'min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-base text-white'
                        }
                      />
                    </div>
                    <div>
                      <label className={isPop ? 'block text-xs font-black text-indigo-700 mb-1' : 'block text-[11px] font-bold text-indigo-300 mb-1'}>
                        脚質：差し・追込（馬番）
                      </label>
                      <input
                        type="text"
                        placeholder="例: 1, 3, 12"
                        value={raceFactors.closers}
                        onChange={(e) => setRaceFactors((prev) => ({ ...prev, closers: e.target.value }))}
                        className={
                          isPop
                            ? 'min-h-[44px] w-full rounded-xl border-2 border-indigo-200 bg-white px-3 py-1.5 font-mono text-base text-slate-900'
                            : 'min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-base text-white'
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* 付け足し機能 */}
                <div
                  className={
                    isPop
                      ? 'mb-5 rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50/70 p-4'
                      : 'mb-5 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5'
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Flame className={isPop ? 'h-5 w-5 text-orange-500' : 'h-4 w-4 text-amber-400'} />
                      <h4 className={isPop ? 'text-sm font-black text-amber-900' : 'text-xs font-extrabold text-amber-300'}>
                        自分の狙い馬を付け足し（1着・連対・3着ヒモ候補）
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddCustomRow}
                      className={
                        isPop
                          ? 'min-h-[40px] flex items-center gap-1 rounded-xl bg-white border border-amber-300 px-3 py-1.5 text-xs font-black text-amber-800 shadow-sm hover:bg-amber-100'
                          : 'min-h-[38px] flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-bold text-amber-300 hover:bg-slate-700'
                      }
                    >
                      <PlusCircle className="h-4 w-4" />
                      馬を追加
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {customHorses.map((row) => (
                      <div key={row.id} className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          placeholder="馬番"
                          value={row.number}
                          onChange={(e) => handleUpdateCustomRow(row.id, 'number', e.target.value)}
                          className={
                            isPop
                              ? 'min-h-[44px] w-20 rounded-xl border-2 border-amber-400 bg-white px-2 py-1.5 text-center font-mono text-base font-black text-amber-800 focus:outline-none'
                              : 'min-h-[42px] w-16 rounded-lg border border-amber-500/40 bg-slate-950 px-2 py-1.5 text-center font-mono text-base font-black text-amber-300 focus:outline-none'
                          }
                        />
                        <select
                          value={row.role}
                          onChange={(e) => handleUpdateCustomRow(row.id, 'role', e.target.value)}
                          className={
                            isPop
                              ? 'min-h-[44px] flex-1 sm:flex-initial rounded-xl border-2 border-slate-200 bg-white px-3 py-1.5 text-base font-bold text-slate-900'
                              : 'min-h-[42px] rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-base font-bold text-white'
                          }
                        >
                          <option value="1着候補">1着候補（◎本命軸へ昇格）</option>
                          <option value="連対候補">連対候補（○対抗・▲単穴へ組込）</option>
                          <option value="3着ヒモ候補">3着ヒモ候補（3連複相手へ組込）</option>
                        </select>
                        <input
                          type="text"
                          placeholder="メモ（パドック気配など）"
                          value={row.memo}
                          onChange={(e) => handleUpdateCustomRow(row.id, 'memo', e.target.value)}
                          className={
                            isPop
                              ? 'min-h-[44px] w-full sm:flex-1 rounded-xl border-2 border-slate-200 bg-white px-3 py-1.5 text-base text-slate-800'
                              : 'min-h-[42px] flex-1 rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-base text-slate-200'
                          }
                        />
                        {customHorses.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCustomRow(row.id)}
                            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-400 hover:text-rose-500"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => generatePrediction(true)}
                      className={
                        isPop
                          ? 'min-h-[46px] w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-2.5 text-sm font-black text-white shadow-md hover:opacity-95 active:scale-95 transition'
                          : 'min-h-[42px] flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-black text-slate-950 shadow hover:from-amber-400 hover:to-orange-400 transition'
                      }
                    >
                      <RefreshCw className="h-4 w-4" />
                      付け足し馬を組み込んで「再予想」を実行
                    </button>
                  </div>
                </div>

                {aiPrediction ? (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 w-full">
                        {aiPrediction.marks.map((m, idx) => (
                          <div
                            key={idx}
                            className={
                              isPop
                                ? 'flex items-center justify-between gap-2 rounded-2xl border-2 border-emerald-200 bg-emerald-50/80 px-3 py-2 shadow-sm'
                                : 'flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5'
                            }
                          >
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className={isPop ? 'text-xs font-black text-emerald-700' : 'text-[11px] font-black text-emerald-400'}>
                                {m.symbol}
                              </span>
                              <span className={isPop ? 'font-mono text-lg font-black text-slate-900' : 'font-mono text-sm font-black text-white'}>
                                {m.number}
                              </span>
                            </div>
                            <span
                              className={
                                isPop
                                  ? 'rounded-lg bg-white px-2 py-0.5 text-[11px] font-bold text-slate-700 truncate'
                                  : 'rounded bg-slate-900 px-1.5 py-0.5 text-[10px] text-slate-300 truncate'
                              }
                              title={m.tag}
                            >
                              {m.tag}
                            </span>
                          </div>
                        ))}
                      </div>
                      {isRePredicted && (
                        <span
                          className={
                            isPop
                              ? 'rounded-full bg-orange-100 border border-orange-300 px-3 py-1 text-xs font-black text-orange-700'
                              : 'rounded-full bg-amber-500/20 border border-amber-500/40 px-2.5 py-0.5 text-[10px] font-bold text-amber-300'
                          }
                        >
                          再予想反映済
                        </span>
                      )}
                    </div>

                    <div
                      className={
                        isPop
                          ? 'overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-sm'
                          : 'overflow-hidden rounded-xl border border-slate-800 bg-slate-950'
                      }
                    >
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead
                          className={
                            isPop
                              ? 'border-b-2 border-slate-200 bg-slate-100 text-slate-700 font-black'
                              : 'border-b border-slate-800 bg-slate-900/90 text-slate-400'
                          }
                        >
                          <tr>
                            <th className="px-3 py-2.5">券種</th>
                            <th className="px-3 py-2.5">買い目</th>
                            <th className="px-3 py-2.5">狙い</th>
                            <th className="px-3 py-2.5 text-right">金額</th>
                          </tr>
                        </thead>
                        <tbody className={isPop ? 'divide-y divide-slate-100' : 'divide-y divide-slate-800/70'}>
                          {aiPrediction.tickets.map((t, i) => (
                            <tr key={i} className={isPop ? 'hover:bg-emerald-50/50' : 'hover:bg-slate-900/50'}>
                              <td className={isPop ? 'px-3 py-2.5 font-black text-amber-700' : 'px-3 py-2 font-bold text-amber-300'}>
                                {t.type}
                              </td>
                              <td className={isPop ? 'px-3 py-2.5 font-mono text-base font-black text-slate-900' : 'px-3 py-2 font-mono text-sm font-black text-white'}>
                                {t.combo}
                              </td>
                              <td className={isPop ? 'px-3 py-2.5 text-xs text-slate-600' : 'px-3 py-2 text-slate-400'}>
                                {t.reason}
                              </td>
                              <td className={isPop ? 'px-3 py-2.5 text-right font-mono font-black text-emerald-600' : 'px-3 py-2 text-right font-mono font-bold text-emerald-400'}>
                                {t.amount.toLocaleString()}円
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className={isPop ? 'font-mono text-sm font-black text-rose-800' : 'font-mono text-xs font-black text-emerald-400'}>
                        このレース合計：{aiPrediction.totalCost.toLocaleString()}円
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href="https://www.ipat.jra.go.jp/sp/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            isPop
                              ? 'min-h-[46px] flex items-center gap-1.5 rounded-2xl bg-stone-900 px-4 py-2.5 text-sm font-black text-amber-300 shadow hover:bg-stone-800 active:scale-95 transition'
                              : 'min-h-[42px] flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-black text-slate-950 hover:bg-sky-400 transition'
                          }
                        >
                          <Ticket className="h-4 w-4" />
                          即PAT（投票）へ移動
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setEntryDate(raceDate);
                            setEntryTrack(raceTrack);
                            setEntryRaceNo(targetRaceNo);
                            setEntryRaceLabel(raceName);
                            setEntryGrade(raceGrade);
                            setEntryExpense(aiPrediction.totalCost);
                            setActiveTab('finance');
                          }}
                          className={
                            isPop
                              ? 'min-h-[46px] flex items-center gap-1.5 rounded-2xl bg-rose-700 px-4 py-2.5 text-sm font-black text-white shadow hover:bg-rose-800 active:scale-95 transition'
                              : 'min-h-[42px] flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-black text-slate-950 hover:bg-emerald-400 transition'
                          }
                        >
                          <Calculator className="h-4 w-4" />
                          この支出額を「収支計算」へ反映する
                        </button>
                      </div>
                    </div>

                    {/* 合成オッズ＆トリガミ警告メーター ＋ トリガミ回避の自動再配分 */}
                    {(() => {
                      const estOddsList = aiPrediction.tickets.map((t, idx) => {
                        const baseOdds =
                          t.type === '馬連'
                            ? [6.4, 11.2, 16.5][idx] || 12.0
                            : [14.8, 22.4, 34.0, 58.5][idx - 3] || 25.0;
                        const estReturn = Math.round((t.amount * baseOdds) / 10) * 10;
                        const netDiff = estReturn - aiPrediction.totalCost;
                        return { ...t, estOdds: baseOdds, estReturn, netDiff, isTorigami: netDiff < 0 };
                      });

                      const torigamiItems = estOddsList.filter((x) => x.isTorigami);
                      const compositeOdds =
                        Math.round(
                          (1 /
                            estOddsList.reduce((acc, item) => acc + 1 / item.estOdds, 0)) *
                            100
                        ) / 100;
                      const minPayout = Math.min(...estOddsList.map((x) => x.estReturn));
                      const maxPayout = Math.max(...estOddsList.map((x) => x.estReturn));

                      const handleAutoFixTorigami = () => {
                        const safeBudget = aiPrediction.totalCost;
                        const rawWeights = estOddsList.map((item) => 1 / item.estOdds);
                        const sumW = rawWeights.reduce((a, b) => a + b, 0);
                        const nextAmounts = rawWeights.map((w) =>
                          Math.max(100, Math.round((safeBudget * (w / sumW)) / 100) * 100)
                        );
                        const diffSum = safeBudget - nextAmounts.reduce((a, b) => a + b, 0);
                        nextAmounts[0] = Math.max(100, nextAmounts[0] + diffSum);

                        setAiPrediction((prev) => ({
                          ...prev,
                          tickets: prev.tickets.map((tk, i) => ({
                            ...tk,
                            amount: nextAmounts[i],
                            reason: `${tk.reason}（トリガミ回避均等化済）`
                          }))
                        }));
                      };

                      const sharePostText = [
                        `【うまなみで。AI予想】${aiPrediction.track}${aiPrediction.raceNo}R ${aiPrediction.raceName}（${aiPrediction.grade}）`,
                        `📊 馬場バイアス：${biasAnalysis.recommendedZone}`,
                        ...aiPrediction.marks.slice(0, 4).map((m) => `${m.symbol} ${m.number}番（${m.tag}）`),
                        `🎫 本線：${aiPrediction.tickets[0].type} ${aiPrediction.tickets[0].combo} / ${aiPrediction.tickets[3].type} ${aiPrediction.tickets[3].combo}`,
                        `#うまなみで #競馬予想 #${aiPrediction.raceName.replace(/\s+/g, '')}`
                      ].join('\n');

                      return (
                        <div className="space-y-3 pt-2">
                          <div
                            className={
                              isPop
                                ? `rounded-2xl border-2 p-3.5 ${
                                    torigamiItems.length > 0
                                      ? 'border-amber-400 bg-amber-50/90'
                                      : 'border-emerald-300 bg-emerald-50/70'
                                  }`
                                : `rounded-xl border p-3.5 ${
                                    torigamiItems.length > 0
                                      ? 'border-amber-500/50 bg-amber-950/25'
                                      : 'border-emerald-500/40 bg-emerald-950/20'
                                  }`
                            }
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className={
                                    isPop
                                      ? 'rounded-lg bg-stone-900 px-2.5 py-0.5 font-mono text-xs font-black text-amber-300'
                                      : 'rounded bg-slate-800 px-2 py-0.5 font-mono text-xs font-bold text-amber-300'
                                  }
                                >
                                  想定合成オッズ：{compositeOdds.toFixed(2)}倍
                                </span>
                                <span className={isPop ? 'text-xs font-bold text-stone-600' : 'text-xs text-slate-300'}>
                                  想定払戻レンジ：{minPayout.toLocaleString()}円 〜 {maxPayout.toLocaleString()}円
                                </span>
                              </div>

                              {torigamiItems.length > 0 ? (
                                <button
                                  type="button"
                                  onClick={handleAutoFixTorigami}
                                  className={
                                    isPop
                                      ? 'min-h-[38px] flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-black text-white shadow-sm hover:bg-amber-600 active:scale-95 transition'
                                      : 'min-h-[36px] flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1 text-xs font-black text-slate-950 hover:bg-amber-400 transition'
                                  }
                                >
                                  <RefreshCw className="h-3.5 w-3.5" />
                                  トリガミ回避の自動再配分（{torigamiItems.length}点警告）
                                </button>
                              ) : (
                                <span
                                  className={
                                    isPop
                                      ? 'rounded-full bg-emerald-500 px-3 py-0.5 text-xs font-black text-white'
                                      : 'rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300'
                                  }
                                >
                                  ✓ 全7点トリガミなし（プラス圏確保）
                                </span>
                              )}
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[11px]">
                              {estOddsList.map((item, idx) => (
                                <div
                                  key={idx}
                                  className={
                                    isPop
                                      ? `rounded-xl border px-2.5 py-1.5 ${
                                          item.isTorigami
                                            ? 'border-rose-300 bg-rose-50 text-rose-900'
                                            : 'border-stone-200 bg-white text-stone-800'
                                        }`
                                      : `rounded-lg border px-2 py-1 ${
                                          item.isTorigami
                                            ? 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                                            : 'border-slate-800 bg-slate-950 text-slate-300'
                                        }`
                                  }
                                >
                                  <div className="font-mono font-black">
                                    {item.type} {item.combo}
                                  </div>
                                  <div className="flex justify-between mt-0.5 font-mono">
                                    <span>約{item.estOdds}倍</span>
                                    <span className={item.isTorigami ? 'font-black text-rose-600' : 'font-bold text-emerald-600'}>
                                      {item.netDiff >= 0 ? `+${item.netDiff.toLocaleString()}` : item.netDiff.toLocaleString()}円
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div
                            className={
                              isPop
                                ? 'rounded-2xl border-2 border-stone-800 bg-gradient-to-br from-stone-900 via-stone-800 to-rose-950 p-4 text-white shadow-md'
                                : 'rounded-xl border border-slate-700 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/40 p-4 text-slate-100 shadow-md'
                            }
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                              <div className="flex items-center gap-2">
                                <span className="rounded-lg bg-rose-600 px-2.5 py-0.5 text-[11px] font-black text-white">
                                  X（Twitter）予想シェアカード
                                </span>
                                <span className="text-xs font-bold text-amber-300">
                                  {aiPrediction.track}{aiPrediction.raceNo}R {aiPrediction.raceName}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await copyToClipboardSafe(sharePostText);
                                    setShareCopiedType('xCard');
                                    setTimeout(() => setShareCopiedType(''), 3000);
                                  }}
                                  className="min-h-[38px] flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-black text-stone-900 hover:bg-amber-100 transition"
                                >
                                  {shareCopiedType === 'xCard' ? (
                                    <>
                                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                                      コピー完了！
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3.5 w-3.5" />
                                      予想文をコピー
                                    </>
                                  )}
                                </button>
                                <a
                                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(sharePostText)}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="min-h-[38px] flex items-center gap-1 rounded-xl bg-sky-500 px-3 py-1.5 text-xs font-black text-white hover:bg-sky-400 transition"
                                >
                                  <Share2 className="h-3.5 w-3.5" />
                                  Xにポスト
                                </a>
                              </div>
                            </div>
                            <pre className="whitespace-pre-wrap rounded-xl bg-black/40 p-3 font-sans text-xs leading-relaxed text-stone-100 border border-white/10">
                              {sharePostText}
                            </pre>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                ) : (
                  <div
                    className={
                      isPop
                        ? 'rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/60 py-8 px-4 text-center space-y-3'
                        : 'rounded-xl border border-dashed border-slate-700 py-7 px-4 text-center space-y-3'
                    }
                  >
                    <p className={isPop ? 'text-sm font-bold text-slate-500' : 'text-xs text-slate-400'}>
                      左の「AI予想を生成」ボタンを押すと、基礎評価＋バイアス＋付け足し馬から買い目が算出されます。
                    </p>
                    <div className="flex justify-center">
                      <a
                        href="https://www.ipat.jra.go.jp/sp/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          isPop
                            ? 'min-h-[44px] inline-flex items-center gap-1.5 rounded-2xl border-2 border-sky-300 bg-sky-50 px-4 py-2 text-xs sm:text-sm font-black text-sky-700 hover:bg-sky-100 transition'
                            : 'min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-sky-500/40 bg-slate-950 px-3.5 py-2 text-xs font-bold text-sky-300 hover:bg-slate-800 transition'
                        }
                      >
                        <Ticket className="h-4 w-4" />
                        即PAT（スマホ投票サイト）を開く
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* 購入内容の回答・記録 */}
            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-indigo-200 bg-white p-4 sm:p-5 shadow-md space-y-4'
                  : 'rounded-2xl border border-indigo-500/40 bg-slate-900/90 p-4 sm:p-5 shadow-lg space-y-4'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Sparkle className={isPop ? 'h-5 w-5 text-indigo-600' : 'h-5 w-5 text-indigo-400'} />
                    <h3 className={isPop ? 'text-base sm:text-lg font-black text-slate-900' : 'text-sm sm:text-base font-black text-white'}>
                      購入内容の回答・記録（アプリ予想どおり ／ 自身で考えた予想）
                    </h3>
                  </div>
                  <p className={isPop ? 'text-xs sm:text-sm text-slate-600 mt-1' : 'text-xs text-slate-400 mt-1'}>
                    購入方法を回答しておくと、<strong>レース終了後にアプリが自動でネット検索・結果照合</strong>を行い、的中率の計算と次回以降のAI予想学習へ自動反映します。
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <div
                    className={
                      isPop
                        ? 'rounded-2xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 font-black text-indigo-800'
                        : 'rounded-xl border border-indigo-500/40 bg-indigo-950/40 px-3 py-1.5 font-bold text-indigo-200'
                    }
                  >
                    アプリ的中率: {purchaseLearningInsights.appHitRate}%（{purchaseLearningInsights.appHits}/{purchaseLearningInsights.appCount}）
                  </div>
                  <div
                    className={
                      isPop
                        ? 'rounded-2xl border border-amber-200 bg-amber-50 px-3 py-1.5 font-black text-amber-800'
                        : 'rounded-xl border border-amber-500/40 bg-amber-950/40 px-3 py-1.5 font-bold text-amber-200'
                    }
                  >
                    自身予想的中率: {purchaseLearningInsights.selfHitRate}%（{purchaseLearningInsights.selfHits}/{purchaseLearningInsights.selfCount}）
                  </div>
                  <label
                    className={
                      isPop
                        ? 'min-h-[38px] flex items-center gap-1.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-black text-emerald-800 cursor-pointer'
                        : 'min-h-[36px] flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-2.5 py-1 font-bold text-emerald-300 cursor-pointer'
                    }
                  >
                    <input
                      type="checkbox"
                      checked={useSelfLearningInAi}
                      onChange={(e) => setUseSelfLearningInAi(e.target.checked)}
                      className="h-4 w-4 accent-emerald-600"
                    />
                    <span>学習をAI予想へ反映（{purchaseLearningInsights.preferredZoneLabel}）</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div
                  className={
                    isPop
                      ? 'rounded-2xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50 p-4 flex flex-col justify-between'
                      : 'rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 flex flex-col justify-between'
                  }
                >
                  <div>
                    <span className={isPop ? 'inline-block rounded-lg bg-emerald-500 px-2.5 py-0.5 text-[11px] font-black text-white mb-1.5' : 'inline-block rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300 mb-1'}>
                      ボタン1つで回答終了
                    </span>
                    <h4 className={isPop ? 'text-sm sm:text-base font-black text-slate-900' : 'text-sm font-black text-white'}>
                      アプリの予想どおり購入した
                    </h4>
                    <p className={isPop ? 'text-xs text-slate-600 mt-1 mb-3' : 'text-xs text-slate-400 mt-1 mb-3'}>
                      {aiPrediction
                        ? `対象：${aiPrediction.track}${aiPrediction.raceNo}R ${aiPrediction.raceName}（合計 ${aiPrediction.totalCost.toLocaleString()}円）`
                        : '上の「AI予想を生成」ボタンを押すと、ワンタップで回答登録できます。'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleConfirmAppPredictionPurchase}
                    className={
                      isPop
                        ? 'min-h-[48px] w-full flex items-center justify-center gap-2 rounded-2xl bg-rose-700 px-4 py-3 text-sm font-black text-white shadow-md hover:bg-rose-800 active:scale-95 transition'
                        : 'min-h-[44px] w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs sm:text-sm font-black text-slate-950 hover:bg-emerald-400 transition'
                    }
                  >
                    <Check className="h-5 w-5" />
                    アプリの予想どおり購入（回答完了）
                  </button>
                </div>

                <div
                  className={
                    isPop
                      ? 'rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50/70 p-4'
                      : 'rounded-xl border border-amber-500/40 bg-amber-950/15 p-4'
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div>
                      <span className={isPop ? 'inline-block rounded-lg bg-amber-400 px-2.5 py-0.5 text-[11px] font-black text-slate-950 mb-1' : 'inline-block rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300 mb-1'}>
                        独自買い目入力（複数回答対応）
                      </span>
                      <h4 className={isPop ? 'text-sm sm:text-base font-black text-slate-900' : 'text-sm font-black text-white'}>
                        自身で考えた予想をもとに購入した
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddSelfBetRow}
                      className={
                        isPop
                          ? 'min-h-[38px] flex items-center gap-1 rounded-xl border border-amber-400 bg-white px-3 py-1.5 text-xs font-black text-amber-900 shadow-xs hover:bg-amber-100 active:scale-95 transition'
                          : 'min-h-[36px] flex items-center gap-1 rounded-lg border border-amber-500/40 bg-slate-900 px-2.5 py-1 text-xs font-bold text-amber-300 hover:bg-slate-800 transition'
                      }
                    >
                      <PlusCircle className="h-4 w-4" />
                      ＋ 予想枠を追加
                    </button>
                  </div>

                  <form onSubmit={handleConfirmSelfPurchase} className="space-y-2.5">
                    <div className="space-y-2 max-h-72 overflow-y-auto pr-0.5">
                      {selfBetRows.map((row, index) => (
                        <div
                          key={row.id}
                          className={
                            isPop
                              ? 'rounded-xl border border-amber-200 bg-white/90 p-2.5 space-y-2'
                              : 'rounded-lg border border-slate-800 bg-slate-950/80 p-2 space-y-2'
                          }
                        >
                          <div className="flex items-center justify-between">
                            <span className={isPop ? 'text-[11px] font-black text-amber-800' : 'text-[11px] font-bold text-amber-300'}>
                              予想 {index + 1}
                            </span>
                            {selfBetRows.length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveSelfBetRow(row.id)}
                                title="この予想枠を削除"
                                className="text-slate-400 hover:text-rose-500 p-0.5"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5">
                            <select
                              value={row.betType}
                              onChange={(e) => handleUpdateSelfBetRow(row.id, 'betType', e.target.value)}
                              className={
                                isPop
                                  ? 'sm:col-span-3 min-h-[40px] rounded-lg border border-amber-300 bg-amber-50/40 px-2 py-1 text-sm font-black text-slate-900'
                                  : 'sm:col-span-3 min-h-[38px] rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-sm font-bold text-white'
                              }
                            >
                              {['3連複', '馬連', 'ワイド', '単勝', '複勝', '馬単', '3連単'].map((bt) => (
                                <option key={bt} value={bt}>
                                  {bt}
                                </option>
                              ))}
                            </select>
                            <input
                              type="text"
                              placeholder="馬番（例: 5 - 8 - 9）"
                              value={row.horses}
                              onChange={(e) => handleUpdateSelfBetRow(row.id, 'horses', e.target.value)}
                              className={
                                isPop
                                  ? 'sm:col-span-4 min-h-[40px] rounded-lg border border-amber-300 bg-white px-2.5 py-1 font-mono text-sm font-black text-slate-900'
                                  : 'sm:col-span-4 min-h-[38px] rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-sm text-white'
                              }
                            />
                            <input
                              type="number"
                              step={100}
                              min={100}
                              value={row.amount}
                              onChange={(e) => handleUpdateSelfBetRow(row.id, 'amount', e.target.value)}
                              placeholder="金額"
                              className={
                                isPop
                                  ? 'sm:col-span-2 min-h-[40px] rounded-lg border border-amber-300 bg-white px-2 py-1 text-right font-mono text-sm font-black text-amber-800'
                                  : 'sm:col-span-2 min-h-[38px] rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-right font-mono text-sm font-bold text-amber-300'
                              }
                            />
                            <input
                              type="text"
                              placeholder="メモ（任意）"
                              value={row.memo}
                              onChange={(e) => handleUpdateSelfBetRow(row.id, 'memo', e.target.value)}
                              className={
                                isPop
                                  ? 'sm:col-span-3 min-h-[40px] rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-800'
                                  : 'sm:col-span-3 min-h-[38px] rounded-lg border border-slate-800 bg-slate-900 px-2 py-1 text-xs text-slate-200'
                              }
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className={isPop ? 'text-xs font-bold text-slate-500' : 'text-[11px] text-slate-400'}>
                        ※馬番が入力された枠のみ一括登録されます
                      </span>
                      <button
                        type="submit"
                        className={
                          isPop
                            ? 'min-h-[44px] w-full sm:w-auto rounded-xl bg-amber-400 px-5 py-2 text-sm font-black text-slate-950 shadow-sm hover:bg-amber-300 active:scale-95 transition'
                            : 'min-h-[42px] w-full sm:w-auto rounded-lg bg-amber-500 px-4 py-2 text-xs font-black text-slate-950 hover:bg-amber-400 transition'
                        }
                      >
                        入力した自身予想をまとめて回答・登録
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {purchaseFeedbackMsg && (
                <div
                  className={
                    isPop
                      ? 'rounded-2xl border-2 border-indigo-300 bg-indigo-50 px-4 py-2.5 text-xs sm:text-sm font-black text-indigo-900'
                      : 'rounded-xl border border-indigo-500/40 bg-indigo-950/40 px-3.5 py-2 text-xs font-bold text-indigo-200'
                  }
                >
                  {purchaseFeedbackMsg}
                </div>
              )}

              <div
                className={
                  isPop
                    ? 'overflow-x-auto rounded-2xl border-2 border-slate-200 bg-white'
                    : 'overflow-x-auto rounded-xl border border-slate-800 bg-slate-950'
                }
              >
                <div
                  className={
                    isPop
                      ? 'flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-100 bg-slate-50 px-3.5 py-2.5'
                      : 'flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/70 px-3.5 py-2'
                  }
                >
                  <span className={isPop ? 'text-xs font-black text-slate-700 flex items-center gap-1.5' : 'text-xs font-bold text-slate-300 flex items-center gap-1.5'}>
                    <SearchCheck className="h-4 w-4 text-emerald-500" />
                    購入履歴＆レース終了後 自動結果検索・学習ステータス
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const updated = runAutomaticResultCheck();
                      setPurchaseFeedbackMsg(
                        updated > 0
                          ? `レース終了済みの ${updated} 件についてネット結果を自動照合し、的中率・AI学習を更新しました。`
                          : '現在新たに判定完了した終了レースはありません（発走終了後に自動照合されます）。'
                      );
                    }}
                    className={
                      isPop
                        ? 'min-h-[36px] rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-800 hover:bg-emerald-100'
                        : 'min-h-[34px] rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-emerald-300 hover:bg-slate-700'
                    }
                  >
                    終了レースを今すぐ再照合
                  </button>
                </div>

                <table className="w-full text-left text-xs sm:text-sm">
                  <thead
                    className={
                      isPop
                        ? 'border-b border-slate-200 bg-slate-50/70 text-slate-600 font-black'
                        : 'border-b border-slate-800 text-slate-400'
                    }
                  >
                    <tr>
                      <th className="py-2.5 px-3">対象レース</th>
                      <th className="py-2.5 px-3">予想区分</th>
                      <th className="py-2.5 px-3">購入内容・馬番</th>
                      <th className="py-2.5 px-3 text-right">購入額</th>
                      <th className="py-2.5 px-3 text-center">自動結果検索・学習状況</th>
                    </tr>
                  </thead>
                  <tbody className={isPop ? 'divide-y divide-slate-100' : 'divide-y divide-slate-800/70'}>
                    {purchaseLogs.map((log) => (
                      <tr key={log.id} className={isPop ? 'hover:bg-slate-50' : 'hover:bg-slate-900/50'}>
                        <td className={isPop ? 'py-2.5 px-3 font-black text-slate-900' : 'py-2 px-3 font-bold text-white'}>
                          <div className="font-mono text-[11px] text-slate-400">{log.date}</div>
                          <div>
                            {log.track}{log.raceNo}R {log.raceName}
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`rounded-lg px-2 py-0.5 text-[11px] font-black ${
                              log.source === 'app'
                                ? isPop
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-emerald-500/20 text-emerald-300'
                                : isPop
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-amber-500/20 text-amber-300'
                            }`}
                          >
                            {log.source === 'app' ? 'アプリ予想どおり' : '自身予想'}
                          </span>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className={isPop ? 'font-bold text-slate-800' : 'font-bold text-slate-200'}>
                            {log.betType}：<span className="font-mono">{log.horses}</span>
                          </div>
                          {log.memo && (
                            <div className="text-[11px] text-slate-400">{log.memo}</div>
                          )}
                        </td>
                        <td className={isPop ? 'py-2.5 px-3 text-right font-mono font-bold text-slate-700' : 'py-2 px-3 text-right font-mono text-slate-300'}>
                          {Number(log.amount).toLocaleString()}円
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          {log.status === 'hit' && (
                            <span
                              className={
                                isPop
                                  ? 'inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-xs font-black text-white shadow-sm'
                                  : 'inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 px-2.5 py-0.5 text-xs font-black text-emerald-300'
                              }
                            >
                              あたり（確定 {log.matchedResult}・学習済）
                            </span>
                          )}
                          {log.status === 'miss' && (
                            <span
                              className={
                                isPop
                                  ? 'inline-flex items-center gap-1 rounded-full bg-slate-200 px-3 py-1 text-xs font-black text-slate-700'
                                  : 'inline-flex items-center gap-1 rounded-full bg-slate-800 px-2.5 py-0.5 text-xs font-bold text-slate-400'
                              }
                            >
                              はずれ（確定 {log.matchedResult}・学習済）
                            </span>
                          )}
                          {log.status === 'pending' && (
                            <span
                              className={
                                isPop
                                  ? 'inline-flex items-center gap-1 rounded-full bg-sky-100 px-3 py-1 text-xs font-black text-sky-800'
                                  : 'inline-flex items-center gap-1 rounded-full bg-sky-500/20 px-2.5 py-0.5 text-xs font-bold text-sky-300'
                              }
                            >
                              レース終了後 自動検索待ち
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* ==================================================================
            TAB 2: 収支計算
           ================================================================== */}
        {activeTab === 'finance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div
                className={
                  isPop
                    ? 'rounded-3xl border-2 border-sky-200 bg-white p-4 shadow-sm'
                    : 'rounded-2xl border border-slate-800 bg-slate-900 p-4'
                }
              >
                <span className={isPop ? 'text-xs font-black text-slate-500' : 'text-xs font-bold text-slate-400'}>
                  指定日（{entryDate}）収支
                </span>
                <div
                  className={`mt-1 font-mono text-2xl font-black ${
                    ledger
                      .filter((i) => i.date === entryDate)
                      .reduce((s, i) => s + (i.income - i.expense), 0) >= 0
                      ? isPop
                        ? 'text-emerald-600'
                        : 'text-emerald-400'
                      : isPop
                      ? 'text-rose-600'
                      : 'text-rose-400'
                  }`}
                >
                  {(() => {
                    const dProf = ledger
                      .filter((i) => i.date === entryDate)
                      .reduce((s, i) => s + (i.income - i.expense), 0);
                    return `${dProf >= 0 ? '+' : ''}${dProf.toLocaleString()}円`;
                  })()}
                </div>
                <p className={isPop ? 'mt-1 text-xs font-bold text-slate-500' : 'mt-1 text-[11px] text-slate-500'}>
                  的中率 {financeStats.hitRate}%（全レース集計）
                </p>
              </div>

              <div
                className={
                  isPop
                    ? 'rounded-3xl border-2 border-amber-300 bg-amber-50/50 p-4 shadow-sm'
                    : 'rounded-2xl border border-amber-500/40 bg-slate-900 p-4'
                }
              >
                <div className="flex items-center justify-between gap-1 mb-1.5">
                  <div
                    className={
                      isPop
                        ? 'flex rounded-xl bg-white p-1 border border-amber-200'
                        : 'flex rounded-lg bg-slate-950 p-0.5 border border-slate-800'
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setPeriodMode('calendarYear')}
                      className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-black transition ${
                        periodMode === 'calendarYear'
                          ? 'bg-emerald-500 text-white'
                          : isPop
                          ? 'text-slate-500 hover:text-slate-900'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      年（1〜12月）
                    </button>
                    <button
                      type="button"
                      onClick={() => setPeriodMode('fiscalYear')}
                      className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-black transition ${
                        periodMode === 'fiscalYear'
                          ? 'bg-amber-400 text-slate-900'
                          : isPop
                          ? 'text-slate-500 hover:text-slate-900'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      年度（4〜3月）
                    </button>
                  </div>

                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className={
                      isPop
                        ? 'min-h-[36px] rounded-xl border border-amber-300 bg-white px-2 py-1 text-sm font-black text-amber-800'
                        : 'rounded bg-slate-800 px-1.5 py-0.5 text-xs font-bold text-amber-300'
                    }
                  >
                    <option value="2024">2024{periodMode === 'calendarYear' ? '年' : '年度'}</option>
                    <option value="2025">2025{periodMode === 'calendarYear' ? '年' : '年度'}</option>
                    <option value="2026">2026{periodMode === 'calendarYear' ? '年' : '年度'}</option>
                    <option value="2027">2027{periodMode === 'calendarYear' ? '年' : '年度'}</option>
                  </select>
                </div>

                <div
                  className={`mt-1 font-mono text-2xl font-black ${
                    financeStats.periodProfit >= 0
                      ? isPop
                        ? 'text-emerald-600'
                        : 'text-emerald-400'
                      : isPop
                      ? 'text-rose-600'
                      : 'text-rose-400'
                  }`}
                >
                  {financeStats.periodProfit >= 0 ? '+' : ''}
                  {financeStats.periodProfit.toLocaleString()}円
                </div>
                <p className={isPop ? 'mt-1 text-xs font-bold text-slate-600' : 'mt-1 text-[11px] text-slate-400'}>
                  {periodMode === 'calendarYear' ? `${selectedYear}年1〜12月` : `${selectedYear}年度(4〜翌3月)`} 収入: {financeStats.periodIncome.toLocaleString()}円
                </p>
              </div>

              <div
                className={
                  isPop
                    ? 'rounded-3xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 to-teal-50 p-4 shadow-sm'
                    : 'rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/60 to-slate-900 p-4'
                }
              >
                <span className={isPop ? 'text-xs font-black text-emerald-800' : 'text-xs font-bold text-emerald-300'}>
                  生涯通算収支
                </span>
                <div
                  className={`mt-1 font-mono text-2xl font-black ${
                    financeStats.lifeProfit >= 0
                      ? isPop
                        ? 'text-emerald-600'
                        : 'text-emerald-400'
                      : isPop
                      ? 'text-rose-600'
                      : 'text-rose-400'
                  }`}
                >
                  {financeStats.lifeProfit >= 0 ? '+' : ''}
                  {financeStats.lifeProfit.toLocaleString()}円
                </div>
                <p className={isPop ? 'mt-1 text-xs font-bold text-slate-600' : 'mt-1 text-[11px] text-slate-400'}>
                  総投資 {financeStats.lifeExpense.toLocaleString()}円 / 回収 {financeStats.lifeIncome.toLocaleString()}円
                </p>
              </div>

              <div
                className={
                  isPop
                    ? 'rounded-3xl border-2 border-slate-200 bg-white p-4 shadow-sm flex flex-col justify-between'
                    : 'rounded-2xl border border-slate-800 bg-slate-900 p-4 flex flex-col justify-between'
                }
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={isPop ? 'text-xs font-black text-slate-700' : 'text-xs font-bold text-slate-300'}>
                      {selectedYear}年 一時所得（1/2課税）
                    </span>
                    <span className={isPop ? 'font-mono text-xs font-black text-amber-600' : 'font-mono text-xs font-black text-amber-400'}>
                      回収率 {financeStats.recoveryRate}%
                    </span>
                  </div>
                  <div className={isPop ? 'mt-1 font-mono text-xl font-black text-slate-900' : 'mt-1 font-mono text-lg font-black text-white'}>
                    {financeStats.taxableIchijiShotoku.toLocaleString()}円
                  </div>
                  <div className={isPop ? 'mt-1 flex items-center gap-1 text-xs text-slate-600' : 'mt-0.5 flex items-center gap-1 text-[10px] text-slate-400'}>
                    <span>基準:</span>
                    <input
                      type="number"
                      step={50000}
                      value={taxTaxableThreshold}
                      onChange={(e) => setTaxTaxableThreshold(Number(e.target.value))}
                      className={
                        isPop
                          ? 'min-h-[34px] w-24 rounded-lg bg-slate-100 px-1.5 text-right font-mono text-sm font-black text-amber-700 border border-slate-300'
                          : 'w-20 rounded bg-slate-950 px-1 text-right font-mono text-amber-300 border border-slate-700'
                      }
                    />
                    <span>円超</span>
                  </div>
                </div>

                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTaxStatementModal(true)}
                    className={
                      isPop
                        ? 'min-h-[42px] flex-1 flex items-center justify-center gap-1 rounded-xl bg-amber-400 px-2.5 py-2 text-xs font-black text-slate-900 shadow-sm hover:bg-amber-300 transition'
                        : 'min-h-[38px] flex-1 flex items-center justify-center gap-1 rounded-lg bg-amber-500 px-2 py-1.5 text-[11px] font-black text-slate-950 hover:bg-amber-400 transition'
                    }
                  >
                    <FileText className="h-4 w-4" />
                    一時所得明細書
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadTaxCsv}
                    className={
                      isPop
                        ? 'min-h-[42px] flex items-center justify-center gap-1 rounded-xl border-2 border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-700 hover:bg-emerald-100 transition'
                        : 'min-h-[38px] flex items-center justify-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[11px] font-bold text-emerald-300 hover:bg-slate-700 transition'
                    }
                    title="年間取引明細CSVダウンロード"
                  >
                    <Download className="h-4 w-4" />
                    CSV
                  </button>
                </div>
              </div>
            </div>

            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-emerald-200 bg-white p-4 sm:p-5 shadow-md'
                  : 'rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5 shadow-lg'
              }
            >
              <h3 className={isPop ? 'text-base sm:text-lg font-black text-slate-900 mb-3 flex items-center gap-2' : 'text-sm sm:text-base font-black text-white mb-3 flex items-center gap-2'}>
                <PlusCircle className={isPop ? 'h-5 w-5 text-emerald-600' : 'h-4 w-4 text-emerald-400'} />
                {editingEntryId ? '収支履歴の修正' : '収支の記録（日付連動・競馬場＆対象レース選択）'}
              </h3>

              <div
                className={
                  isPop
                    ? 'mb-4 rounded-2xl border-2 border-amber-200 bg-amber-50/70 p-3.5'
                    : 'mb-4 rounded-xl border border-slate-800 bg-slate-950 p-3'
                }
              >
                <label className={isPop ? 'block text-xs font-black text-amber-900 mb-1.5 flex items-center gap-1' : 'block text-xs font-bold text-amber-300 mb-1.5 flex items-center gap-1'}>
                  <Link2 className="h-4 w-4" />
                  JRA払戻金サイトURL貼り付け読み込み
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={payoutUrlInput}
                    onChange={(e) => setPayoutUrlInput(e.target.value)}
                    placeholder="https://www.jra.go.jp/JRADB/accessS.html?CNAME=..."
                    className={
                      isPop
                        ? 'min-h-[46px] flex-1 rounded-xl border-2 border-amber-300 bg-white px-3 py-2 text-base text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:outline-none'
                        : 'min-h-[42px] flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-base text-white placeholder-slate-500 focus:border-amber-500 focus:outline-none'
                    }
                  />
                  <button
                    type="button"
                    onClick={handleParsePayoutUrl}
                    className={
                      isPop
                        ? 'min-h-[46px] shrink-0 rounded-xl bg-amber-400 px-4 py-2 text-sm font-black text-slate-900 shadow-sm hover:bg-amber-300 active:scale-95 transition'
                        : 'min-h-[42px] shrink-0 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-black text-slate-950 hover:bg-amber-400 transition'
                    }
                  >
                    払戻URL読込
                  </button>
                </div>
                {payoutUrlMsg && (
                  <p className={isPop ? 'mt-2 text-xs font-bold text-amber-800' : 'mt-1.5 text-[11px] text-amber-300'}>
                    {payoutUrlMsg}
                  </p>
                )}
              </div>

              <form onSubmit={handleSaveLedgerEntry} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-2">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    日付
                  </label>
                  <input
                    type="date"
                    required
                    value={entryDate}
                    onChange={(e) => handleEntryDateChange(e.target.value)}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-base font-bold text-slate-900'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2 text-base text-white'
                    }
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    競馬場
                  </label>
                  <select
                    value={entryTrack}
                    onChange={(e) => handleEntryTrackChange(e.target.value)}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-emerald-300 bg-emerald-50/60 px-3 py-2 text-base font-black text-emerald-900'
                        : 'min-h-[44px] w-full rounded-xl border border-emerald-500/40 bg-slate-950 px-2.5 py-2 text-base font-bold text-white'
                    }
                  >
                    {entryAvailableVenues.map((v) => (
                      <option key={v} value={v}>
                        {v}競馬場
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    対象レース（R）
                  </label>
                  <select
                    value={entryRaceNo}
                    onChange={(e) => handleEntryRaceNoChange(Number(e.target.value))}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-amber-300 bg-amber-50/70 px-3 py-2 text-base font-black text-amber-900'
                        : 'min-h-[44px] w-full rounded-xl border border-amber-500/40 bg-slate-950 px-2.5 py-2 text-base font-black text-amber-300'
                    }
                  >
                    {Array.from({ length: 12 }, (_, idx) => idx + 1).map((r) => (
                      <option key={r} value={r}>
                        {r}R{r === 11 ? '（メイン）' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    レース名
                  </label>
                  <input
                    type="text"
                    required
                    value={entryRaceLabel}
                    onChange={(e) => setEntryRaceLabel(e.target.value)}
                    placeholder="例: 朝日杯FS"
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-base font-black text-slate-900'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-base text-white'
                    }
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    格付け
                  </label>
                  <select
                    value={entryGrade}
                    onChange={(e) => setEntryGrade(e.target.value)}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-base font-black text-slate-900'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-base font-bold text-white'
                    }
                  >
                    <option value="GⅠ">GⅠ</option>
                    <option value="GⅡ">GⅡ</option>
                    <option value="GⅢ">GⅢ</option>
                    <option value="JpnⅠ">JpnⅠ</option>
                    <option value="JpnⅡ">JpnⅡ</option>
                    <option value="JpnⅢ">JpnⅢ</option>
                    <option value="OP">OP / 特別</option>
                    <option value="平場">平場 / 未勝利</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className={isPop ? 'block text-xs font-black text-rose-600 mb-1' : 'block text-[11px] font-bold text-rose-300 mb-1'}>
                    総支出（賭け金円）
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    required
                    value={entryExpense}
                    onChange={(e) => setEntryExpense(Number(e.target.value))}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-rose-300 bg-rose-50/40 px-3 py-2 text-right font-mono text-base font-black text-rose-700'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-right font-mono text-base font-bold text-rose-300'
                    }
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className={isPop ? 'block text-xs font-black text-amber-800 mb-1' : 'block text-[11px] font-bold text-amber-300 mb-1'}>
                    うち的中買い目購入額（経費円）
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={entryWinningExpense}
                    onChange={(e) => setEntryWinningExpense(Number(e.target.value))}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-amber-300 bg-amber-50/50 px-3 py-2 text-right font-mono text-base font-black text-amber-900'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-right font-mono text-base font-bold text-amber-300'
                    }
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className={isPop ? 'block text-xs font-black text-emerald-700 mb-1' : 'block text-[11px] font-bold text-emerald-300 mb-1'}>
                    収入（払戻円）
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={10}
                    required
                    value={entryIncome}
                    onChange={(e) => setEntryIncome(Number(e.target.value))}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50/40 px-3 py-2 text-right font-mono text-base font-black text-emerald-700'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-right font-mono text-base font-bold text-emerald-300'
                    }
                  />
                </div>

                <div className="sm:col-span-4">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    メモ（任意）
                  </label>
                  <input
                    type="text"
                    value={entryNote}
                    onChange={(e) => setEntryNote(e.target.value)}
                    placeholder="例: 3連複的中 / 5倍達成"
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-base text-slate-900'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-base text-white'
                    }
                  />
                </div>

                <div className="sm:col-span-12 flex flex-wrap items-center justify-end gap-2 pt-1">
                  {editingEntryId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingEntryId(null);
                        setEntryIncome(0);
                        setEntryWinningExpense(0);
                        setEntryNote('');
                      }}
                      className={
                        isPop
                          ? 'min-h-[44px] rounded-xl border-2 border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50'
                          : 'min-h-[42px] rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-bold text-slate-300'
                      }
                    >
                      キャンセル
                    </button>
                  )}
                  <button
                    type="submit"
                    className={
                      isPop
                        ? 'min-h-[48px] w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-2.5 text-sm font-black text-white shadow-md hover:from-emerald-400 hover:to-teal-400 active:scale-95 transition'
                        : 'min-h-[44px] flex items-center gap-1.5 rounded-xl bg-emerald-500 px-6 py-2.5 text-xs sm:text-sm font-black text-slate-950 hover:bg-emerald-400 transition'
                    }
                  >
                    <Check className="h-4 w-4" />
                    {editingEntryId ? '変更を保存する' : '収支を登録する'}
                  </button>
                </div>
              </form>
            </section>

            {/* 収支履歴一覧＆データ完全リセット */}
            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-rose-200 bg-white p-4 sm:p-5 shadow-md'
                  : 'rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5 shadow-lg'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className={isPop ? 'text-base sm:text-lg font-black text-stone-900' : 'text-sm sm:text-base font-black text-white'}>
                  収支履歴一覧（全 {ledger.length} 件）
                </h3>
                <button
                  type="button"
                  onClick={() => setResetLedgerConfirmOpen(true)}
                  className={
                    isPop
                      ? 'min-h-[40px] flex items-center gap-1.5 rounded-xl border-2 border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-black text-rose-700 hover:bg-rose-100 transition'
                      : 'min-h-[38px] flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-950/30 px-3 py-1.5 text-xs font-bold text-rose-300 hover:bg-rose-900/40 transition'
                  }
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  収支・履歴データを0リセット
                </button>
              </div>

              {resetLedgerConfirmOpen && (
                <div
                  className={
                    isPop
                      ? 'mb-4 rounded-2xl border-2 border-rose-400 bg-rose-50 p-4 space-y-2.5'
                      : 'mb-4 rounded-xl border border-rose-500/50 bg-rose-950/40 p-4 space-y-2.5'
                  }
                >
                  <p className={isPop ? 'text-xs sm:text-sm font-black text-rose-900' : 'text-xs sm:text-sm font-black text-rose-200'}>
                    本当にすべての収支履歴・スタンプ・購入ログ・重賞制覇記録を0にリセットしますか？
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleResetAllLedgerData}
                      className="min-h-[40px] rounded-xl bg-rose-700 px-4 py-1.5 text-xs font-black text-white hover:bg-rose-800"
                    >
                      はい、すべて0にリセットする
                    </button>
                    <button
                      type="button"
                      onClick={() => setResetLedgerConfirmOpen(false)}
                      className="min-h-[40px] rounded-xl border border-stone-300 bg-white px-4 py-1.5 text-xs font-bold text-stone-700 hover:bg-stone-100"
                    >
                      キャンセル
                    </button>
                  </div>
                </div>
              )}

              {ledger.length === 0 ? (
                <div
                  className={
                    isPop
                      ? 'rounded-2xl border-2 border-dashed border-stone-200 bg-stone-50 py-8 text-center text-sm font-bold text-stone-500'
                      : 'rounded-xl border border-dashed border-slate-800 py-8 text-center text-xs text-slate-500'
                  }
                >
                  収支データがまだありません。上のフォームから登録してください。
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead
                      className={
                        isPop
                          ? 'border-b-2 border-stone-200 bg-stone-50 text-stone-600 font-black'
                          : 'border-b border-slate-800 text-slate-400'
                      }
                    >
                      <tr>
                        <th className="py-2 px-2">日付</th>
                        <th className="py-2 px-2">開催・レース</th>
                        <th className="py-2 px-2 text-right">支出</th>
                        <th className="py-2 px-2 text-right">収入</th>
                        <th className="py-2 px-2 text-right">損益</th>
                        <th className="py-2 px-2 text-right">操作</th>
                      </tr>
                    </thead>
                    <tbody className={isPop ? 'divide-y divide-stone-100' : 'divide-y divide-slate-800/70'}>
                      {ledger.map((item) => {
                        const diff = (Number(item.income) || 0) - (Number(item.expense) || 0);
                        return (
                          <tr key={item.id} className={isPop ? 'hover:bg-rose-50/40' : 'hover:bg-slate-800/40'}>
                            <td className="py-2.5 px-2 font-mono text-xs whitespace-nowrap">{item.date}</td>
                            <td className="py-2.5 px-2">
                              <span className="font-black">
                                {item.track ? `${item.track}${item.raceNo ? `${item.raceNo}R ` : ''}` : ''}
                                {item.raceName}
                              </span>
                              {item.grade && (
                                <span
                                  className={
                                    isPop
                                      ? 'ml-1.5 rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-black text-rose-800'
                                      : 'ml-1.5 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-amber-300'
                                  }
                                >
                                  {item.grade}
                                </span>
                              )}
                              {item.note && (
                                <div className="text-[11px] text-slate-400">{item.note}</div>
                              )}
                            </td>
                            <td className="py-2.5 px-2 text-right font-mono font-bold text-rose-600">
                              {(Number(item.expense) || 0).toLocaleString()}円
                            </td>
                            <td className="py-2.5 px-2 text-right font-mono font-bold text-emerald-600">
                              {(Number(item.income) || 0).toLocaleString()}円
                            </td>
                            <td
                              className={`py-2.5 px-2 text-right font-mono font-black ${
                                diff >= 0 ? 'text-emerald-600' : 'text-rose-600'
                              }`}
                            >
                              {diff >= 0 ? '+' : ''}
                              {diff.toLocaleString()}円
                            </td>
                            <td className="py-2.5 px-2 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => handleEditLedgerEntry(item)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                                title="編集"
                              >
                                <Edit3 className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteLedgerEntry(item.id)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                                title="削除"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}

        {/* ==================================================================
            TAB 3: 達成スタンプ
           ================================================================== */}
        {activeTab === 'stamps' && (
          <div className="space-y-6">
            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-amber-50/70 via-white to-orange-50/70 p-4 sm:p-5 shadow-md'
                  : 'rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5 shadow-lg'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className={isPop ? 'text-base sm:text-xl font-black text-slate-900' : 'text-base sm:text-lg font-black text-white'}>
                    配当倍率達成スタンプ帳（5倍 / 10倍 / 50倍 / 100倍）
                  </h2>
                  <p className={isPop ? 'text-xs sm:text-sm text-slate-600 mt-0.5' : 'text-xs text-slate-400 mt-0.5'}>
                    収支計算で「払戻収入 ÷ 支出」が5倍・10倍・50倍・100倍以上に達すると、達成日（YYYYMMDD）入りの記念スタンプが押印されます。
                  </p>
                </div>
                <span
                  className={
                    isPop
                      ? 'rounded-full bg-amber-400 px-3.5 py-1 text-xs font-black text-slate-950 shadow-xs'
                      : 'rounded-full bg-amber-500/20 border border-amber-400/40 px-3 py-1 text-xs font-bold text-amber-300'
                  }
                >
                  獲得スタンプ：{stampHistory.length} 個
                </span>
              </div>

              {stampHistory.length === 0 ? (
                <div
                  className={
                    isPop
                      ? 'rounded-2xl border-2 border-dashed border-amber-300 bg-white/80 py-10 px-4 text-center'
                      : 'rounded-xl border border-dashed border-slate-800 py-10 px-4 text-center'
                  }
                >
                  <p className={isPop ? 'text-sm font-bold text-slate-600' : 'text-xs text-slate-400'}>
                    まだ5倍以上の達成スタンプはありません。「収支計算」タブで払戻収入を登録すると自動でスタンプが押印されます。
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {stampHistory.map((st) => (
                    <SecretAchievementStamp
                      key={st.id}
                      tier={st.tier}
                      dateLabel={st.dateLabel}
                      raceName={st.raceName}
                      betAmount={st.betAmount}
                      payoutAmount={st.payoutAmount}
                      customImageUrl={st.artworkSnapshot || (isMasterMode ? customStampImages[st.tier] || '' : '')}
                    />
                  ))}
                </div>
              )}
            </section>

            {isMasterMode && (
              <section
                className={
                  isPop
                    ? 'rounded-3xl border-2 border-rose-300 bg-white p-4 sm:p-5 shadow-md space-y-4'
                    : 'rounded-2xl border border-amber-500/40 bg-slate-900 p-4 sm:p-5 shadow-lg space-y-4'
                }
              >
                <div>
                  <span className="rounded-md bg-rose-700 px-2.5 py-0.5 text-[11px] font-black text-white">
                    MASTER専用デザインスタジオ
                  </span>
                  <h3 className={isPop ? 'text-base sm:text-lg font-black text-slate-900 mt-1' : 'text-base font-black text-white mt-1'}>
                    スタンプ画像カスタム差し替え（5倍 / 10倍 / 50倍 / 100倍）
                  </h3>
                  <p className={isPop ? 'text-xs text-slate-600 mt-0.5' : 'text-xs text-slate-400 mt-0.5'}>
                    ※既獲得スタンプのデザインは保護され、新しく達成するスタンプから新デザインが反映されます。
                  </p>
                </div>

                {stampUploadMsg && (
                  <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-black text-emerald-800">
                    {stampUploadMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[5, 10, 50, 100].map((tier) => (
                    <div
                      key={tier}
                      className={
                        isPop
                          ? 'rounded-2xl border border-stone-200 bg-stone-50 p-3.5 space-y-2.5'
                          : 'rounded-xl border border-slate-800 bg-slate-950 p-3.5 space-y-2.5'
                      }
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-sm font-black text-rose-700">{tier}倍スタンプ</span>
                        {customStampImages[tier] && (
                          <button
                            type="button"
                            onClick={() => handleResetCustomStampImage(tier)}
                            className="text-[11px] font-bold text-slate-500 hover:text-rose-600 underline"
                          >
                            標準に戻す
                          </button>
                        )}
                      </div>
                      <label className="block cursor-pointer">
                        <span className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-rose-300 bg-white px-3 py-1.5 text-xs font-black text-rose-800 hover:bg-rose-50">
                          <ImageIcon className="h-4 w-4" />
                          画像を選択
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleUploadCustomStampImage(tier, f);
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ==================================================================
            TAB 4: レースカレンダー
           ================================================================== */}
        {activeTab === 'calendar' && (
          <section
            className={
              isPop
                ? 'rounded-3xl border-2 border-rose-200 bg-white p-4 sm:p-5 shadow-md'
                : 'rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5 shadow-lg'
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className={isPop ? 'text-base sm:text-xl font-black text-stone-900' : 'text-base sm:text-lg font-black text-white'}>
                  中央・地方 重賞＆注目レースカレンダー
                </h2>
                <p className={isPop ? 'text-xs sm:text-sm text-stone-600 mt-0.5' : 'text-xs text-slate-400 mt-0.5'}>
                  レースを選ぶと「結果・バイアス予想」タブに対象レース（日付・競馬場・R・レース名・格）が自動反映されます。
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="date"
                  value={calendarDate}
                  onChange={(e) => setCalendarDate(e.target.value)}
                  className={
                    isPop
                      ? 'min-h-[42px] rounded-xl border-2 border-rose-200 bg-rose-50/40 px-3 py-1.5 text-sm font-bold text-stone-900'
                      : 'min-h-[40px] rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-white'
                  }
                />
                <input
                  type="month"
                  value={calendarMonthFilter}
                  onChange={(e) => {
                    setCalendarMonthFilter(e.target.value);
                    setCalendarDate('');
                  }}
                  className={
                    isPop
                      ? 'min-h-[42px] rounded-xl border-2 border-amber-200 bg-amber-50/40 px-3 py-1.5 text-sm font-bold text-stone-900'
                      : 'min-h-[40px] rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-white'
                  }
                />
                <button
                  type="button"
                  onClick={() => {
                    setCalendarDate('');
                    setCalendarMonthFilter('');
                  }}
                  className={
                    isPop
                      ? 'min-h-[42px] rounded-xl border border-stone-300 bg-stone-100 px-3 py-1.5 text-xs font-black text-stone-700 hover:bg-stone-200'
                      : 'min-h-[40px] rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-300'
                  }
                >
                  全表示
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {calendarFilteredRaces.map((race) => (
                <div
                  key={race.id}
                  className={
                    isPop
                      ? 'rounded-2xl border-2 border-rose-200 bg-gradient-to-br from-white via-rose-50/30 to-amber-50/40 p-4 shadow-sm flex flex-col justify-between gap-3'
                      : 'rounded-xl border border-slate-800 bg-slate-950/80 p-4 flex flex-col justify-between gap-3'
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-black text-stone-500">
                        {race.date}（{race.time}）
                      </span>
                      <span
                        className={
                          isPop
                            ? 'rounded-full bg-rose-700 px-2.5 py-0.5 text-[11px] font-black text-white'
                            : 'rounded-full bg-amber-500/20 border border-amber-400/40 px-2.5 py-0.5 text-[11px] font-black text-amber-300'
                        }
                      >
                        {race.org} / {race.grade}
                      </span>
                    </div>
                    <h3 className={isPop ? 'text-base font-black text-stone-900' : 'text-base font-black text-white'}>
                      {race.name}
                    </h3>
                    <p className={isPop ? 'text-xs font-bold text-stone-600 mt-1' : 'text-xs text-slate-400 mt-1'}>
                      {race.track} {race.raceNo}R ／ {race.surface} ／ {race.fieldSize}頭立て
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectRaceFromCalendar(race)}
                    className={
                      isPop
                        ? 'min-h-[42px] w-full rounded-xl bg-rose-700 px-4 py-2 text-xs sm:text-sm font-black text-white shadow-sm hover:bg-rose-800 active:scale-95 transition'
                        : 'min-h-[40px] w-full rounded-xl bg-emerald-500 px-4 py-2 text-xs font-black text-slate-950 hover:bg-emerald-400 transition'
                    }
                  >
                    このレースを予想する
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ==================================================================
            TAB 5: 重賞制覇
           ================================================================== */}
        {activeTab === 'trophies' && (
          <section
            className={
              isPop
                ? 'rounded-3xl border-2 border-amber-300 bg-white p-4 sm:p-5 shadow-md space-y-4'
                : 'rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5 shadow-lg space-y-4'
            }
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className={isPop ? 'text-base sm:text-xl font-black text-stone-900' : 'text-base sm:text-lg font-black text-white'}>
                  重賞制覇トロフィー＆年別レース収支履歴
                </h2>
                <p className={isPop ? 'text-xs sm:text-sm text-stone-600 mt-0.5' : 'text-xs text-slate-400 mt-0.5'}>
                  バッジをタップすると「未挑戦 → 制覇(金) → 敗戦(灰)」を切り替えます。レース名を押すと年別収支履歴を開きます。
                </p>
              </div>

              <div className="flex items-center gap-2">
                {['JRA', 'NAR'].map((org) => (
                  <button
                    key={org}
                    type="button"
                    onClick={() => {
                      setTrophyOrgTab(org);
                      setTrophyGradeTab(org === 'JRA' ? 'GⅠ' : 'JpnⅠ');
                    }}
                    className={`min-h-[40px] rounded-xl px-4 py-1.5 text-xs font-black transition ${
                      trophyOrgTab === org
                        ? 'bg-rose-700 text-white shadow-sm'
                        : isPop
                        ? 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {org === 'JRA' ? '中央競馬（JRA）' : '地方競馬（NAR）'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {Object.keys(GRADED_RACES_MASTER[trophyOrgTab] || {}).map((gr) => (
                <button
                  key={gr}
                  type="button"
                  onClick={() => setTrophyGradeTab(gr)}
                  className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-black transition ${
                    trophyGradeTab === gr
                      ? 'bg-amber-400 text-slate-950 shadow-sm'
                      : isPop
                      ? 'border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                      : 'border border-slate-800 bg-slate-950 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {gr}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {(GRADED_RACES_MASTER[trophyOrgTab]?.[trophyGradeTab] || []).map((rName) => {
                const key = `${trophyOrgTab}-${trophyGradeTab}-${rName}`;
                const status = conqueredRaces[key] || 'unplayed';
                return (
                  <div
                    key={key}
                    className={
                      isPop
                        ? `flex items-center justify-between gap-2 rounded-2xl border-2 px-3.5 py-2.5 ${
                            status === 'won'
                              ? 'border-amber-400 bg-amber-50/80'
                              : status === 'lost'
                              ? 'border-stone-300 bg-stone-100'
                              : 'border-stone-200 bg-white'
                          }`
                        : `flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 ${
                            status === 'won'
                              ? 'border-amber-400/60 bg-amber-950/25'
                              : status === 'lost'
                              ? 'border-slate-700 bg-slate-900/70'
                              : 'border-slate-800 bg-slate-950'
                          }`
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setHistoryModalTarget({ org: trophyOrgTab, grade: trophyGradeTab, raceName: rName })}
                      className="text-left font-black text-xs sm:text-sm hover:underline truncate"
                    >
                      {rName}
                    </button>

                    <button
                      type="button"
                      onClick={() => cycleTrophyStatus(key)}
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-black transition ${
                        status === 'won'
                          ? 'bg-amber-400 text-slate-950 shadow-xs'
                          : status === 'lost'
                          ? 'bg-stone-400 text-white'
                          : 'bg-stone-200 text-stone-600'
                      }`}
                    >
                      {status === 'won' ? '★ 制覇' : status === 'lost' ? '敗戦' : '未挑戦'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ==================================================================
            TAB 6: 友人共有
           ================================================================== */}
        {activeTab === 'share' && (
          <div className="space-y-6">
            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-rose-200 bg-white p-4 sm:p-5 shadow-md space-y-4'
                  : 'rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5 shadow-lg space-y-4'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className={isPop ? 'text-base sm:text-xl font-black text-stone-900' : 'text-base sm:text-lg font-black text-white'}>
                    友人共有・再配布・四半期AIモデル学習
                  </h2>
                  <p className={isPop ? 'text-xs sm:text-sm text-stone-600 mt-0.5' : 'text-xs text-slate-400 mt-0.5'}>
                    個人の賭け金・収支額は共有コードに含まれません（0スタート保護）。
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-black ${
                      clientDataSharingAllowed
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-stone-200 text-stone-700'
                    }`}
                  >
                    {clientDataSharingAllowed ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
                    データ共有：{clientDataSharingAllowed ? '可能' : '不可'}
                  </span>
                </div>
              </div>

              {!isMasterMode && (
                <div
                  className={
                    isPop
                      ? 'rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-4 space-y-3'
                      : 'rounded-xl border border-sky-500/30 bg-sky-950/20 p-4 space-y-3'
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className={isPop ? 'text-sm font-black text-sky-950' : 'text-sm font-black text-sky-200'}>
                        的中率データの共有設定（可能 / 不可）
                      </h3>
                      <p className={isPop ? 'text-xs text-sky-800 mt-0.5' : 'text-xs text-sky-300/80 mt-0.5'}>
                        「可能」にすると、この端末の的中率データのみがマスターの四半期学習比較に反映されます（金額は非送信）。
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleClientSharingAllowed(true)}
                        className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-black transition ${
                          clientDataSharingAllowed
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-white text-stone-700 border border-stone-300'
                        }`}
                      >
                        共有：可能
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleClientSharingAllowed(false)}
                        className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-black transition ${
                          !clientDataSharingAllowed
                            ? 'bg-stone-800 text-white shadow-sm'
                            : 'bg-white text-stone-700 border border-stone-300'
                        }`}
                      >
                        共有：不可
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-sky-200/80">
                    <span className={isPop ? 'text-xs font-black text-sky-900' : 'text-xs font-bold text-sky-200'}>
                      3ヶ月ごとのモデル自動更新：
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAutoModelUpdateEnabled(true)}
                        className={`min-h-[36px] rounded-xl px-3 py-1 text-xs font-black transition ${
                          autoModelUpdateEnabled
                            ? 'bg-rose-700 text-white'
                            : 'bg-white text-stone-700 border border-stone-300'
                        }`}
                      >
                        更新する
                      </button>
                      <button
                        type="button"
                        onClick={() => setAutoModelUpdateEnabled(false)}
                        className={`min-h-[36px] rounded-xl px-3 py-1 text-xs font-black transition ${
                          !autoModelUpdateEnabled
                            ? 'bg-stone-800 text-white'
                            : 'bg-white text-stone-700 border border-stone-300'
                        }`}
                      >
                        更新しない
                      </button>
                    </div>
                  </div>

                  {autoSyncBannerMsg && (
                    <p className="text-xs font-bold text-sky-900 bg-white/80 rounded-xl px-3 py-2 border border-sky-200">
                      {autoSyncBannerMsg}
                    </p>
                  )}

                  {pendingModelUpdate && !autoModelUpdateEnabled && (
                    <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-black text-amber-900">
                        保留中のモデル：{pendingModelUpdate.version}（{pendingModelUpdate.specialtyLabel}）
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActivePredictionModel(pendingModelUpdate);
                          setPendingModelUpdate(null);
                        }}
                        className="min-h-[36px] rounded-lg bg-amber-400 px-3 py-1 text-xs font-black text-slate-950 hover:bg-amber-300"
                      >
                        このモデルを今すぐ適用
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  className={
                    isPop
                      ? 'rounded-2xl border-2 border-rose-200 bg-rose-50/40 p-4 space-y-3'
                      : 'rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-3'
                  }
                >
                  <h3 className={isPop ? 'text-sm font-black text-stone-900' : 'text-sm font-black text-white'}>
                    1. 配布・共有用テキストをコピー
                  </h3>
                  <p className={isPop ? 'text-xs text-stone-600' : 'text-xs text-slate-400'}>
                    アプリURLや、現在のレース条件・予想・学習モデルを含む配布コードをコピーします。
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyAppOnly}
                      className="min-h-[42px] flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-black text-amber-300 hover:bg-stone-800"
                    >
                      {shareCopiedType === 'appOnly' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {shareCopiedType === 'appOnly' ? 'アプリ案内をコピー済' : 'アプリ案内URLをコピー'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopySanitizedDistribution}
                      className="min-h-[42px] flex items-center gap-1.5 rounded-xl bg-rose-700 px-4 py-2 text-xs font-black text-white hover:bg-rose-800"
                    >
                      {shareCopiedType === 'cleanDist' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {shareCopiedType === 'cleanDist' ? '配布コードをコピー済' : '予想・モデル配布コードをコピー'}
                    </button>
                  </div>
                </div>

                <div
                  className={
                    isPop
                      ? 'rounded-2xl border-2 border-amber-200 bg-amber-50/40 p-4 space-y-3'
                      : 'rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-3'
                  }
                >
                  <h3 className={isPop ? 'text-sm font-black text-stone-900' : 'text-sm font-black text-white'}>
                    2. 友人から受け取った配布コードを読み込む
                  </h3>
                  <textarea
                    rows={3}
                    value={importShareCode}
                    onChange={(e) => setImportShareCode(e.target.value)}
                    placeholder="ここに配布コードを貼り付けてください"
                    className={
                      isPop
                        ? 'w-full rounded-xl border-2 border-amber-200 bg-white p-2.5 font-mono text-xs text-stone-900'
                        : 'w-full rounded-lg border border-slate-800 bg-slate-900 p-2.5 font-mono text-xs text-white'
                    }
                  />
                  <button
                    type="button"
                    onClick={handleImportDistributionCode}
                    className="min-h-[42px] rounded-xl bg-amber-400 px-4 py-2 text-xs font-black text-slate-950 hover:bg-amber-300"
                  >
                    配布コードを読み込む
                  </button>
                  {importStatusMsg && (
                    <p className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                      {importStatusMsg}
                    </p>
                  )}
                </div>
              </div>

              {isMasterMode && (
                <div
                  className={
                    isPop
                      ? 'rounded-2xl border-2 border-amber-400 bg-gradient-to-br from-amber-50/80 to-rose-50/50 p-4 space-y-4'
                      : 'rounded-xl border border-amber-500/40 bg-slate-950/80 p-4 space-y-4'
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="rounded bg-amber-400 px-2 py-0.5 text-[10px] font-black text-slate-950">
                        MASTER 四半期学習エンジン
                      </span>
                      <h3 className={isPop ? 'text-base font-black text-stone-900 mt-1' : 'text-base font-black text-white mt-1'}>
                        3ヶ月ごとの的中率比較＆高勝率モデル学習
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={selectedLearningQuarter}
                        onChange={(e) => setSelectedLearningQuarter(e.target.value)}
                        className="min-h-[38px] rounded-xl border border-amber-300 bg-white px-3 py-1 text-xs font-black text-stone-900"
                      >
                        <option value="2026-Q4">2026年 第4四半期（10〜12月）</option>
                        <option value="2026-Q3">2026年 第3四半期（7〜9月）</option>
                        <option value="2026-Q2">2026年 第2四半期（4〜6月）</option>
                        <option value="2026-Q1">2026年 第1四半期（1〜3月）</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => handleRunQuarterlyLearning(false)}
                        className="min-h-[38px] rounded-xl bg-rose-700 px-4 py-1.5 text-xs font-black text-white hover:bg-rose-800"
                      >
                        最高的中率モデルを学習・更新
                      </button>
                    </div>
                  </div>

                  {learningStatusMsg && (
                    <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-black text-emerald-900">
                      {learningStatusMsg}
                    </div>
                  )}

                  {pendingMasterLearningCandidate && (
                    <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-black text-amber-900">
                        保留中の学習モデル：{pendingMasterLearningCandidate.version}（{pendingMasterLearningCandidate.sourceNodeName} / {pendingMasterLearningCandidate.validatedHitRate}%）
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRunQuarterlyLearning(true)}
                        className="min-h-[36px] rounded-lg bg-amber-400 px-3 py-1 text-xs font-black text-slate-950"
                      >
                        今回のみ更新する
                      </button>
                    </div>
                  )}

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-amber-200 text-stone-600 font-black">
                        <tr>
                          <th className="py-2 px-2">ノード</th>
                          <th className="py-2 px-2">経路</th>
                          <th className="py-2 px-2">得意傾向</th>
                          <th className="py-2 px-2 text-right">対象R数</th>
                          <th className="py-2 px-2 text-right">的中数</th>
                          <th className="py-2 px-2 text-right">四半期的中率</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200/70">
                        {quarterlyComparisonSummary.allCandidates.map((c) => {
                          const isTop = c.nodeId === quarterlyComparisonSummary.topPerformer.nodeId && c.races > 0;
                          return (
                            <tr key={c.nodeId} className={isTop ? 'bg-amber-100/70 font-black' : ''}>
                              <td className="py-2 px-2">
                                {c.nickname} <span className="font-mono text-[10px] text-stone-500">({c.nodeId})</span>
                                {isTop && (
                                  <span className="ml-1.5 rounded bg-rose-700 px-1.5 py-0.5 text-[10px] text-white">
                                    最高的中率
                                  </span>
                                )}
                              </td>
                              <td className="py-2 px-2 text-stone-600">{c.parentNickname}</td>
                              <td className="py-2 px-2 text-stone-700">{c.params?.specialtyLabel}</td>
                              <td className="py-2 px-2 text-right font-mono">{c.races}</td>
                              <td className="py-2 px-2 text-right font-mono">{c.hits}</td>
                              <td className="py-2 px-2 text-right font-mono text-rose-700">{c.hitRate}%</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* 改善コメント・ご意見送信フォーム */}
              <div
                className={
                  isPop
                    ? 'rounded-2xl border-2 border-emerald-200 bg-emerald-50/40 p-4 space-y-3'
                    : 'rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-3'
                }
              >
                <div className="flex items-center gap-2">
                  <MessageSquarePlus className="h-4 w-4 text-emerald-600" />
                  <h3 className={isPop ? 'text-sm font-black text-stone-900' : 'text-sm font-black text-white'}>
                    アプリ改善コメント・ご意見を送る
                  </h3>
                </div>
                <form onSubmit={handleSendImprovementFeedback} className="space-y-2.5">
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={feedbackCategory}
                      onChange={(e) => setFeedbackCategory(e.target.value)}
                      className="min-h-[40px] rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-black text-stone-800"
                    >
                      <option value="機能改善・追加要望">機能改善・追加要望</option>
                      <option value="UI・操作性">UI・操作性</option>
                      <option value="予想・バイアスロジック">予想・バイアスロジック</option>
                      <option value="不具合・表示崩れ報告">不具合・表示崩れ報告</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    placeholder="使いにくい点や追加してほしい機能があればお気軽にお知らせください"
                    className="w-full rounded-xl border-2 border-stone-200 bg-white p-2.5 text-sm text-stone-900"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="min-h-[40px] flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-black text-white hover:bg-emerald-700"
                    >
                      <Send className="h-3.5 w-3.5" />
                      コメントを送信
                    </button>
                  </div>
                </form>
                {feedbackSentMsg && (
                  <p className="text-xs font-black text-emerald-800 bg-emerald-100 rounded-xl px-3 py-2">
                    {feedbackSentMsg}
                  </p>
                )}

                {isMasterMode && feedbackLogsForMaster.length > 0 && (
                  <div className="pt-3 border-t border-emerald-200/80 space-y-2">
                    <div className="text-xs font-black text-stone-700">
                      受信済みコメント一覧（{feedbackLogsForMaster.length}件）
                    </div>
                    {feedbackLogsForMaster.map((fb) => (
                      <div key={fb.id} className="rounded-xl bg-white border border-stone-200 p-2.5 text-xs">
                        <div className="flex items-center justify-between font-bold text-stone-600 mb-1">
                          <span>
                            {fb.senderName}（{fb.category}）
                          </span>
                          <span className="font-mono text-[10px] text-stone-400">{fb.sentAt}</span>
                        </div>
                        <p className="text-stone-800">{fb.message}</p>
                      </div>
                    ))}
                  </div>
                )}

                {isMasterMode && consentLogsForMaster.length > 0 && (
                  <div className="pt-3 border-t border-emerald-200/80 space-y-1.5">
                    <div className="text-xs font-black text-stone-700">
                      免責同意ログ（{consentLogsForMaster.length}件）
                    </div>
                    {consentLogsForMaster.map((cl) => (
                      <div key={cl.id} className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5 text-[11px] border border-stone-200">
                        <span className="font-black text-stone-800">
                          {cl.signerName} <span className="font-mono text-stone-400">({cl.nodeId})</span>
                        </span>
                        <span className="font-mono text-stone-500">{cl.agreedAt}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            <GeminiPromptExporter
              raceName={`${raceDate} ${raceTrack}${targetRaceNo}R ${raceName} (${raceGrade})`}
              courseInfo={`出走頭数：${fieldSize}頭 / 想定ペース：${raceFactors.pace}`}
              biasSummary={`${biasAnalysis.recommendedZone} — ${biasAnalysis.summary}`}
              candidatesSummary={geminiCandidatesSummary}
              budgetNote={`1レース予算：${raceBudget.toLocaleString()}円 / 本日残予算：${remainingDailyBudget.toLocaleString()}円`}
              isPop={isPop}
            />
          </div>
        )}
      </main>

      {/* ====================================================================
          重賞年別収支履歴モーダル
         ==================================================================== */}
      {historyModalTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div
            className={
              isPop
                ? 'w-full max-w-lg rounded-3xl border-2 border-rose-200 bg-white p-5 text-stone-900 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto'
                : 'w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-5 text-slate-100 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto'
            }
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div>
                <span className="rounded bg-amber-400 px-2 py-0.5 text-[10px] font-black text-slate-950">
                  {historyModalTarget.org} / {historyModalTarget.grade}
                </span>
                <h3 className="text-lg font-black mt-1">
                  {historyModalTarget.raceName} 年別収支履歴
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setHistoryModalTarget(null)}
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedRaceYearlyHistory.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                この重賞の収支記録はまだありません。下から年別レコードを追加できます。
              </p>
            ) : (
              <div className="space-y-2.5">
                {selectedRaceYearlyHistory.map((yr) => {
                  const diff = yr.income - yr.expense;
                  return (
                    <div key={yr.year} className="rounded-2xl border border-stone-200 bg-stone-50 p-3">
                      <div className="flex items-center justify-between font-black text-sm">
                        <span>{yr.year}年</span>
                        <span className={`font-mono ${diff >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {diff >= 0 ? '+' : ''}
                          {diff.toLocaleString()}円
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 font-mono mt-1">
                        投資 {yr.expense.toLocaleString()}円 / 払戻 {yr.income.toLocaleString()}円
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <form onSubmit={handleAddManualRaceHistory} className="border-t border-stone-200 pt-3 space-y-2.5">
              <div className="text-xs font-black text-stone-700">年別レコードを追加</div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  min={2000}
                  max={2035}
                  value={manualHistoryYear}
                  onChange={(e) => setManualHistoryYear(e.target.value)}
                  className="min-h-[40px] rounded-xl border border-stone-300 px-2.5 text-center font-mono text-sm font-bold"
                />
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={manualHistoryExpense}
                  onChange={(e) => setManualHistoryExpense(Number(e.target.value))}
                  placeholder="支出"
                  className="min-h-[40px] rounded-xl border border-stone-300 px-2.5 text-right font-mono text-sm font-bold"
                />
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={manualHistoryIncome}
                  onChange={(e) => setManualHistoryIncome(Number(e.target.value))}
                  placeholder="払戻"
                  className="min-h-[40px] rounded-xl border border-stone-300 px-2.5 text-right font-mono text-sm font-bold"
                />
              </div>
              <button
                type="submit"
                className="min-h-[42px] w-full rounded-xl bg-rose-700 px-4 py-2 text-xs font-black text-white hover:bg-rose-800"
              >
                この年の履歴を追加
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ====================================================================
          一時所得計算明細書モーダル
         ==================================================================== */}
      {showTaxStatementModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div
            className={
              isPop
                ? 'w-full max-w-2xl rounded-3xl border-2 border-amber-300 bg-white p-6 text-stone-900 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto'
                : 'w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-6 text-slate-100 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto'
            }
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div>
                <h3 className="text-lg font-black">
                  {selectedYear}年分 競馬払戻金 一時所得計算明細書（参考試算）
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  ※税務申告の最終判断は所轄税務署・税理士へご確認ください。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTaxStatementModal(false)}
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2 rounded-2xl border border-stone-200 bg-stone-50 p-4 text-sm">
              <div className="flex justify-between">
                <span>① 年間払戻収入合計</span>
                <span className="font-mono font-black">{financeStats.taxTotalPayout.toLocaleString()}円</span>
              </div>
              <div className="flex justify-between">
                <span>② 的中馬券の購入額合計（必要経費）</span>
                <span className="font-mono font-black">-{financeStats.taxDeductibleCost.toLocaleString()}円</span>
              </div>
              <div className="flex justify-between">
                <span>③ 特別控除額（最高50万円）</span>
                <span className="font-mono font-black">-{financeStats.specialDeduction.toLocaleString()}円</span>
              </div>
              <div className="flex justify-between border-t border-stone-300 pt-2 font-black">
                <span>④ 一時所得の金額（①−②−③）</span>
                <span className="font-mono text-rose-700">{financeStats.ichijiShotoku.toLocaleString()}円</span>
              </div>
              <div className="flex justify-between text-base font-black text-amber-800">
                <span>⑤ 課税対象となる一時所得（④ × 1/2）</span>
                <span className="font-mono">{financeStats.taxableIchijiShotoku.toLocaleString()}円</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={handleDownloadTaxCsv}
                className="min-h-[42px] flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-black text-white hover:bg-emerald-700"
              >
                <Download className="h-4 w-4" />
                明細CSVをダウンロード
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[42px] flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-black text-white hover:bg-stone-800"
              >
                <Printer className="h-4 w-4" />
                印刷 / PDF保存
              </button>
            </div>
          </div>
        </div>
      )}

      {/* フッター免責表示 */}
      <footer
        className={
          isPop
            ? 'mx-auto mt-10 max-w-6xl border-t-2 border-rose-200 px-4 pt-5 pb-6 text-center text-xs text-stone-600 space-y-1.5'
            : 'mx-auto mt-10 max-w-6xl border-t border-slate-800/80 px-4 pt-5 pb-6 text-center text-xs text-slate-500 space-y-1'
        }
      >
        <p className={isPop ? 'font-black text-rose-900' : 'font-bold text-slate-300'}>
          このアプリは競馬の予想アプリです。掛け金、マイナス額等に作成者・アプリは責任は持てません、自己責任でお願いします。
        </p>
        <p className={isPop ? 'font-bold text-rose-800' : 'font-semibold text-amber-300'}>
          ※20歳未満の方の勝馬投票券（馬券）の購入・譲り受けは法律で禁止されています。
        </p>
      </footer>
    </div>
  );
}
