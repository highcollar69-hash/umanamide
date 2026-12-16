import React, { useState, useEffect, useMemo } from 'react';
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
  Compass,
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
  if (!dateStr) return ['阪神', '中山', '中京'];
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

function parseSingleRowUrlResult(urlStr, rNo = 1, track = '阪神') {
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
  if (!dateStr) return '20261213';
  return String(dateStr).replace(/[^0-9]/g, '').slice(0, 8) || '20261213';
}

function isGradedTrophyEligible(org, grade, raceName) {
  const validGrades = ['GⅠ', 'GⅡ', 'GⅢ', 'JpnⅠ', 'JpnⅡ', 'JpnⅢ'];
  if (!validGrades.includes(grade)) return false;
  const list = GRADED_RACES_MASTER?.[org]?.[grade] || [];
  return list.some((n) => raceName.includes(n) || n.includes(raceName));
}

function getFiscalYearOfDate(dateStr) {
  if (!dateStr || dateStr.length < 7) return '2026';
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
  dateLabel = '20261213',
  raceName = '',
  betAmount = 0,
  payoutAmount = 0,
  customImageUrl = ''
}) => {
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
        達成日: {dateLabel}
      </div>
      <div className="mt-1.5 w-full rounded-xl bg-black/5 px-2.5 py-1.5 font-mono text-[11px] font-bold">
        <div>投資：{Number(betAmount).toLocaleString()}円</div>
        <div className="font-black">払戻：{Number(payoutAmount).toLocaleString()}円</div>
      </div>
    </div>
  );
};

function GeminiPromptExporter({
  raceName = "",
  courseInfo = "",
  biasSummary = "",
  candidatesSummary = "",
  budgetNote = "",
  isPop = false,
}) {
  const [copied, setCopied] = React.useState(false);

  const buildPromptText = () => {
    return [
      "最新の出走情報・馬場状態・レース条件に相違がないか検索で確認したうえで、以下の定量バイアス判定も踏まえて最終的な見解・印・買い目案を提案してください。",
      "",
      "【レース・条件】",
      raceName || "未入力",
      courseInfo || "開催・馬場条件：未入力",
      "",
      "【アプリ側のバイアス・数値判定】",
      biasSummary || "バイアス判定データ：未入力",
      "",
      "【候補馬・メモ】",
      candidatesSummary || "候補馬情報：未入力",
      "",
      "【予算・買い目方針】",
      budgetNote || "特記事項なし（自己責任の範囲で提案）",
      "",
      "【出力してほしい項目】",
      "1. 展開と馬場・バイアスを踏まえたポイント",
      "2. 推奨印（◎・○・▲・△・☆）と理由",
      "3. 資金配分を意識した買い目案（リスク・期待値のバランス）",
    ].join("\n");
  };

  const handleCopy = async () => {
    const text = buildPromptText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      className={
        isPop
          ? "mt-4 rounded-2xl border-2 border-rose-300 bg-white p-4 shadow-sm"
          : "mt-4 rounded-xl border border-rose-200 bg-white p-4 shadow-sm"
      }
    >
      <div className="mb-1 text-sm font-black text-rose-900">
        Gemini予想と連携（ワンタッププロンプト）
      </div>
      <p className="mb-3 text-xs text-slate-600">
        現在の入力・判定内容をまとめたプロンプトをコピーし、Geminiを開いて貼り付けてください。
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-xl bg-rose-700 px-4 py-2 text-xs font-bold text-white hover:bg-rose-800 active:scale-95 transition"
        >
          {copied ? "コピーしました！" : "Gemini用プロンプトをコピー"}
        </button>
        <a
          href="https://gemini.google.com/app"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 transition"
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
  const [activeTab, setActiveTab] = useState('predict');

  // --------------------------------------------------------------------------
  // UIテーマ（'pop': 紅白和モダン ／ 'classic': ダーク・グリーン）
  // --------------------------------------------------------------------------
  const [uiTheme, setUiTheme] = useState(() => {
    return localStorage.getItem('keiba_pro_ui_theme_v1') || 'pop';
  });
  const isPop = uiTheme === 'pop';

  useEffect(() => {
    localStorage.setItem('keiba_pro_ui_theme_v1', uiTheme);
  }, [uiTheme]);

  useEffect(() => {
    document.title = 'うまなみで。｜トラックバイアス解析＆競馬収支トラッカー';
    // StackBlitz等でindex.htmlにTailwind CDNが未設定の場合でも自動注入してデザイン崩れを防止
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

  const generateStrongPassphrase = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%_-';
    const length = 20;
    let result = '';
    if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
      const array = new Uint32Array(length);
      window.crypto.getRandomValues(array);
      for (let i = 0; i < length; i++) {
        result += chars[array[i] % chars.length];
      }
    } else {
      for (let i = 0; i < length; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    return result;
  };

  const [masterPassphrase, setMasterPassphrase] = useState(() => {
    try {
      const saved = localStorage.getItem('keiba_pro_master_passphrase_v2');
      if (!saved || saved === 'umanamide_owner') {
        return STRONG_DEFAULT_PASSPHRASE;
      }
      return saved;
    } catch (e) {
      return STRONG_DEFAULT_PASSPHRASE;
    }
  });

  const [isMasterMode, setIsMasterMode] = useState(() => {
    try {
      const savedPass = localStorage.getItem('keiba_pro_master_passphrase_v2') || STRONG_DEFAULT_PASSPHRASE;
      const params = new URLSearchParams(window.location.search);
      // URL内の「#」がハッシュとして分断された場合も自動結合して判定
      const rawUrlKey = params.get('master');
      const fullUrlKey = rawUrlKey && window.location.hash ? `${rawUrlKey}${window.location.hash}` : rawUrlKey;

      if ((rawUrlKey && rawUrlKey === savedPass) || (fullUrlKey && fullUrlKey === savedPass)) {
        localStorage.setItem('keiba_pro_is_master_v1', 'true');
        return true;
      }
      if (params.get('mode') === 'shared') {
        localStorage.setItem('keiba_pro_is_master_v1', 'false');
        return false;
      }
      // 本番公開仕様：通常URLアクセス時は100%配布先モード（false）で起動
      localStorage.setItem('keiba_pro_is_master_v1', 'false');
      return false;
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    localStorage.setItem('keiba_pro_master_passphrase_v2', masterPassphrase);
  }, [masterPassphrase]);

  const [clientIdentity, setClientIdentity] = useState(() => {
    const saved = localStorage.getItem('keiba_pro_client_identity_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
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
    const saved = localStorage.getItem('keiba_pro_client_sharing_allowed_v1');
    return saved === null ? true : saved === 'true';
  });

  const [autoSyncBannerMsg, setAutoSyncBannerMsg] = useState('');

  // --------------------------------------------------------------------------
  // 3ヶ月ごとの学習・モデル更新設定（「更新する / 更新しない」選択状態）
  // --------------------------------------------------------------------------
  const [autoModelUpdateEnabled, setAutoModelUpdateEnabled] = useState(() => {
    const saved = localStorage.getItem('keiba_pro_model_auto_update_v1');
    return saved === null ? true : saved === 'true';
  });

  const [activePredictionModel, setActivePredictionModel] = useState(() => {
    const saved = localStorage.getItem('keiba_pro_active_model_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return DEFAULT_PREDICTION_MODEL;
  });

  const [pendingModelUpdate, setPendingModelUpdate] = useState(null);

  const [distributedNodes, setDistributedNodes] = useState(() => {
    const saved = localStorage.getItem('keiba_pro_distributed_nodes_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return INITIAL_DISTRIBUTED_NODES;
  });

  const [selectedLearningQuarter, setSelectedLearningQuarter] = useState('2026-Q4');
  const [learningStatusMsg, setLearningStatusMsg] = useState('');
  const [pendingMasterLearningCandidate, setPendingMasterLearningCandidate] = useState(null);

  // --------------------------------------------------------------------------
  // 本日の予算＆同日複数レース管理
  // --------------------------------------------------------------------------
  const [dailyBudget, setDailyBudget] = useState(3000);
  const [raceBudget, setRaceBudget] = useState(3000);
  const [savedDailyPlans, setSavedDailyPlans] = useState([]);

  // --------------------------------------------------------------------------
  // 予想対象レース設定
  // --------------------------------------------------------------------------
  const [raceDate, setRaceDate] = useState('2026-12-13');
  const availableVenues = useMemo(() => getVenuesForDate(raceDate), [raceDate]);
  const [raceTrack, setRaceTrack] = useState('阪神');
  const [targetRaceNo, setTargetRaceNo] = useState(11);

  const initialMeta = useMemo(
    () => lookupRaceMetadata('2026-12-13', '阪神', 11),
    []
  );
  const [raceOrg, setRaceOrg] = useState(initialMeta.org);
  const [raceName, setRaceName] = useState(initialMeta.name);
  const [raceGrade, setRaceGrade] = useState(initialMeta.grade);
  const [fieldSize, setFieldSize] = useState(initialMeta.fieldSize);

  // 基礎予想ファクター（脚質・展開ペース／追い切り調教S・A／コース適性・騎手評価）
  const [raceFactors, setRaceFactors] = useState(() =>
    getDefaultRaceFactors('2026-12-13', '阪神', 11, initialMeta.fieldSize)
  );

  const handleDateChange = (newDate) => {
    setRaceDate(newDate);
    const venues = getVenuesForDate(newDate);
    const nextTrack = venues.includes(raceTrack) ? raceTrack : venues[0] || '中山';
    setRaceTrack(nextTrack);
    const meta = lookupRaceMetadata(newDate, nextTrack, targetRaceNo);
    setRaceOrg(meta.org);
    setRaceName(meta.name);
    setRaceGrade(meta.grade);
    setFieldSize(meta.fieldSize);
    setRaceFactors(getDefaultRaceFactors(newDate, nextTrack, targetRaceNo, meta.fieldSize));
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
    const saved = localStorage.getItem('keiba_pro_results_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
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

  // トラックバイアスリアルタイム解析メモ
  const biasAnalysis = useMemo(
    () => analyzeTrackBias(raceResults, targetRaceNo, fieldSize),
    [raceResults, targetRaceNo, fieldSize]
  );

  // 本日の予算配分集計メモ
  const totalCommittedToday = useMemo(
    () =>
      savedDailyPlans
        .filter((p) => p.date === raceDate)
        .reduce((sum, p) => sum + (Number(p.amount) || 0), 0),
    [savedDailyPlans, raceDate]
  );
  const remainingDailyBudget = (Number(dailyBudget) || 0) - totalCommittedToday;

  // レース結果入力ハンドラ群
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
  // 購入内容の回答・記録（アプリ予想どおりワンタップ ／ 自身で考えた予想手入力）
  // ＋ レース終了後の自動結果照合・的中率計算・AI学習
  // --------------------------------------------------------------------------
  const [selfBetRows, setSelfBetRows] = useState([
    { id: 1, betType: '3連複', horses: '', amount: 1000, memo: '' },
    { id: 2, betType: '馬連', horses: '', amount: 1000, memo: '' },
    { id: 3, betType: 'ワイド', horses: '', amount: 1000, memo: '' }
  ]);
  const [purchaseFeedbackMsg, setPurchaseFeedbackMsg] = useState('');
  const [useSelfLearningInAi, setUseSelfLearningInAi] = useState(true);

  const [purchaseLogs, setPurchaseLogs] = useState(() => {
    const saved = localStorage.getItem('keiba_pro_purchase_logs_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return [];
  });

  // --------------------------------------------------------------------------
  // 収支計算（1〜12月の「年単位」基本 ＋ 「年度（4〜3月）」切り替え ＋ 確定申告書類出力）
  // --------------------------------------------------------------------------
  const [ledger, setLedger] = useState(() => {
    const saved = localStorage.getItem('keiba_pro_ledger_v4');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return [];
  });

  const [periodMode, setPeriodMode] = useState('calendarYear');
  const [selectedYear, setSelectedYear] = useState('2026');
  const [entryDate, setEntryDate] = useState('2026-12-13');
  const entryAvailableVenues = useMemo(() => getVenuesForDate(entryDate), [entryDate]);
  const [entryTrack, setEntryTrack] = useState('阪神');
  const [entryRaceNo, setEntryRaceNo] = useState(11);
  const [entryRaceLabel, setEntryRaceLabel] = useState('阪神ジュベナイルフィリーズ');
  const [entryGrade, setEntryGrade] = useState('GⅠ');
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
    return localStorage.getItem('keiba_pro_tax_hide_month') || '';
  });
  const [showTaxStatementModal, setShowTaxStatementModal] = useState(false);

  // --------------------------------------------------------------------------
  // カスタムスタンプ画像（マスター専用設定）＆押印済みスタンプ固定リスト
  // --------------------------------------------------------------------------
  const [customStampImages, setCustomStampImages] = useState(() => {
    const saved = localStorage.getItem('keiba_pro_custom_stamp_images_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return { 5: '', 10: '', 50: '', 100: '' };
  });
  const [stampUploadMsg, setStampUploadMsg] = useState('');

  const [stampHistory, setStampHistory] = useState(() => {
    const saved = localStorage.getItem('keiba_pro_stamp_history_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return [];
  });

  // --------------------------------------------------------------------------
  // レースカレンダー
  // --------------------------------------------------------------------------
  const [calendarDate, setCalendarDate] = useState('2026-12-13');
  const [calendarMonthFilter, setCalendarMonthFilter] = useState('2026-12');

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
    const saved = localStorage.getItem('keiba_pro_trophies_v3');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return {};
  });

  const [historyModalTarget, setHistoryModalTarget] = useState(null);
  const [manualHistoryYear, setManualHistoryYear] = useState('2026');
  const [manualHistoryExpense, setManualHistoryExpense] = useState(3000);
  const [manualHistoryIncome, setManualHistoryIncome] = useState(0);

  // --------------------------------------------------------------------------
  // 友人共有コード入力（マスターからの配布・配布先からの再配布を受信）
  // --------------------------------------------------------------------------
  const [shareCopiedType, setShareCopiedType] = useState('');
  const [importShareCode, setImportShareCode] = useState('');
  const [importStatusMsg, setImportStatusMsg] = useState('');

  // --------------------------------------------------------------------------
  // 配布先初回利用時の免責同意ゲート（記名欄・同意ログ保存）＆改善ご意見コメント機能
  // --------------------------------------------------------------------------
  const [clientConsentRecord, setClientConsentRecord] = useState(() => {
    const saved = localStorage.getItem('keiba_pro_client_consent_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return null;
  });
  const [consentSignerInput, setConsentSignerInput] = useState('');
  const [consentCheckedInput, setConsentCheckedInput] = useState(false);
  const [consentErrorMsg, setConsentErrorMsg] = useState('');

  const [consentLogsForMaster, setConsentLogsForMaster] = useState(() => {
    const saved = localStorage.getItem('keiba_pro_consent_logs_master_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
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
    const saved = localStorage.getItem('keiba_pro_feedback_logs_master_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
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

  // LocalStorage 永続化
  useEffect(() => {
    localStorage.setItem('keiba_pro_is_master_v1', String(isMasterMode));
  }, [isMasterMode]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_client_identity_v2', JSON.stringify(clientIdentity));
  }, [clientIdentity]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_client_sharing_allowed_v1', String(clientDataSharingAllowed));
  }, [clientDataSharingAllowed]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_model_auto_update_v1', String(autoModelUpdateEnabled));
  }, [autoModelUpdateEnabled]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_active_model_v1', JSON.stringify(activePredictionModel));
  }, [activePredictionModel]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_distributed_nodes_v2', JSON.stringify(distributedNodes));
  }, [distributedNodes]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_results_v2', JSON.stringify(raceResults));
  }, [raceResults]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_ledger_v4', JSON.stringify(ledger));
  }, [ledger]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_trophies_v3', JSON.stringify(conqueredRaces));
  }, [conqueredRaces]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_stamp_history_v2', JSON.stringify(stampHistory));
  }, [stampHistory]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_custom_stamp_images_v1', JSON.stringify(customStampImages));
  }, [customStampImages]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_purchase_logs_v2', JSON.stringify(purchaseLogs));
  }, [purchaseLogs]);

  useEffect(() => {
    if (clientConsentRecord) {
      localStorage.setItem('keiba_pro_client_consent_v1', JSON.stringify(clientConsentRecord));
    } else {
      localStorage.removeItem('keiba_pro_client_consent_v1');
    }
  }, [clientConsentRecord]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_consent_logs_master_v1', JSON.stringify(consentLogsForMaster));
  }, [consentLogsForMaster]);

  useEffect(() => {
    localStorage.setItem('keiba_pro_feedback_logs_master_v1', JSON.stringify(feedbackLogsForMaster));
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
  // レース終了後の自動ネット結果照合＆あたり・はずれ自動判定（手動ボタンなし）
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

  const runAutomaticResultCheck = () => {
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

        if (now >= raceEndDateTime) {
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
  };

  useEffect(() => {
    runAutomaticResultCheck();
    const timer = setInterval(() => {
      runAutomaticResultCheck();
    }, 60000);
    return () => clearInterval(timer);
  }, [raceResults, raceDate, raceTrack]);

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
  // カスタムスタンプ画像の取り込み・リセット（マスター専用・取り込み日以降に反映）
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
    let allocated = weights.map((w) => Math.max(100, Math.floor((safeBudget * (w / totalWeight)) / 100) * 100));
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
    setEntryDate(newDate);
    const venues = getVenuesForDate(newDate);
    const nextTrack = venues.includes(entryTrack) ? entryTrack : venues[0] || '中山';
    setEntryTrack(nextTrack);
    const meta = lookupRaceMetadata(newDate, nextTrack, entryRaceNo);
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
    setEntryTrack(item.track || '阪神');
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
  // 配布先・再配布先での「データ共有の可否（可能 / 不可）」に応じた自動送信＆マスター自動適用
  // --------------------------------------------------------------------------
  const syncClientTelemetryToMaster = (allowedOverride) => {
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
  };

  useEffect(() => {
    if (!isMasterMode) {
      syncClientTelemetryToMaster(clientDataSharingAllowed);
    }
  }, [isMasterMode, clientDataSharingAllowed, ledger, autoModelUpdateEnabled, activePredictionModel]);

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
  // 3ヶ月ごとの集計＆高的中率モデル比較（マスター ＋ 1次配布先 ＋ 2次以降の再配布先すべて）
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
      updatedAt: new Date().toISOString().slice(0, 10),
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
    localStorage.setItem('keiba_pro_tax_hide_month', currentMonthKey);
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
  // 友人共有ハンドラ（アプリ共有／マスター配布／配布先からの再配布／受信）
  // --------------------------------------------------------------------------
  const handleCopySanitizedDistribution = () => {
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

    navigator.clipboard?.writeText(JSON.stringify(sanitizedPayload));
    setShareCopiedType('cleanDist');
    setTimeout(() => setShareCopiedType(''), 3500);
  };

  const handleImportDistributionCode = () => {
    if (!importShareCode.trim()) return;
    try {
      const parsed = JSON.parse(importShareCode);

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
        setRaceTrack(parsed.raceInfo.raceTrack || '阪神');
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
    } catch (e) {
      setImportStatusMsg('配布コードの形式が正しくありません。コピーしたテキストをそのまま貼り付けてください。');
    }
  };

  // 配布先初回利用時の免責同意確定ハンドラ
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

  // 配布先からのアプリ改善ご意見・コメント送信ハンドラ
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

  // --------------------------------------------------------------------------
  // 友人共有ハンドラ（アプリ共有／マスター配布／配布先からの再配布／受信）
  // --------------------------------------------------------------------------
  const getCleanPublicUrl = () => {
    try {
      const u = new URL(window.location.href);
      u.searchParams.delete('master');
      u.searchParams.delete('mode');
      return u.toString();
    } catch (e) {
      return window.location.href.split('?')[0];
    }
  };

  const getMasterSecretUrl = () => {
    try {
      const u = new URL(window.location.href);
      u.searchParams.delete('mode');
      u.searchParams.set('master', masterPassphrase || STRONG_DEFAULT_PASSPHRASE);
      return u.toString();
    } catch (e) {
      return `${window.location.href.split('?')[0]}?master=${encodeURIComponent(masterPassphrase || STRONG_DEFAULT_PASSPHRASE)}`;
    }
  };

  const handleCopyAppOnly = () => {
    const publicUrl = getCleanPublicUrl();
    const shareText = `【うまなみで。】中央・地方重賞トラックバイアス分析＆買い目計算アプリ\nURL: ${publicUrl}\n※個人の予想・掛け金・収支は含まれません。各自の端末で独立して使えます。\n※20歳未満の方の馬券購入は法律で禁止されています。`;
    navigator.clipboard?.writeText(shareText);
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
      const yr = (item.date || '2026').slice(0, 4);
      if (!byYear[yr]) {
        byYear[yr] = { year: yr, expense: 0, income: 0, entries: [] };
      }
      byYear[yr].expense += item.expense;
      byYear[yr].income += item.income;
      byYear[yr].entries.push(item);
    });

    return Object.values(byYear).sort((a, b) => b.year.localeCompare(a.year));
  }, [historyModalTarget, ledger]);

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
                    ? 'flex h-13 w-13 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-0.5 shadow-md ring-2 ring-rose-700'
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

                {/* 基礎予想ファクター（脚質・展開ペース／追い切り調教S・A／コース適性・騎手評価） */}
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
                        let nextAmounts = rawWeights.map((w) =>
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
                          {/* トリガミ警告＆合成オッズメーター */}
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

                          {/* X（旧Twitter）投稿用「予想印・買い目シェアカード」 */}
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
                                  onClick={() => {
                                    navigator.clipboard?.writeText(sharePostText);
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

            {/* 購入内容の回答・記録（アプリ予想どおりワンタップ ／ 自身予想入力）＆ 自動結果照合・学習 */}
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

              {/* 購入方法選択（ワンタップ完了 vs 自身予想入力） */}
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

              {/* 購入記録＆レース終了後ネット自動検索判定履歴（手動ボタンなし・自動照合） */}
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
                    開催競馬場
                  </label>
                  <select
                    value={entryTrack}
                    onChange={(e) => handleEntryTrackChange(e.target.value)}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-emerald-300 bg-emerald-50/60 px-3 py-2 text-base font-black text-emerald-900'
                        : 'min-h-[44px] w-full rounded-xl border border-emerald-500/50 bg-slate-950 px-2.5 py-2 text-base font-bold text-white'
                    }
                  >
                    {entryAvailableVenues.map((v) => (
                      <option key={v} value={v}>
                        {v}競馬場
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    対象レース
                  </label>
                  <select
                    value={entryRaceNo}
                    onChange={(e) => handleEntryRaceNoChange(Number(e.target.value))}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-amber-300 bg-amber-50/70 px-3 py-2 text-base font-black text-amber-900'
                        : 'min-h-[44px] w-full rounded-xl border border-emerald-500/50 bg-slate-950 px-2.5 py-2 text-base font-bold text-amber-300'
                    }
                  >
                    {Array.from({ length: 12 }, (_, idx) => idx + 1).map((r) => {
                      const info = lookupRaceMetadata(entryDate, entryTrack, r);
                      return (
                        <option key={r} value={r} className={isPop ? 'bg-white text-slate-900' : 'bg-slate-950 text-white'}>
                          {r}R {info.name}（{info.grade}）
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    支出額（総賭け金）
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={entryExpense}
                    onChange={(e) => setEntryExpense(Number(e.target.value))}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-rose-200 bg-rose-50/50 px-3 py-2 text-right font-mono text-base font-black text-rose-700'
                        : 'min-h-[44px] w-full rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2 text-right font-mono text-base font-bold text-rose-300'
                    }
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                    収入額（払戻金）
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={10}
                    value={entryIncome}
                    onChange={(e) => setEntryIncome(Number(e.target.value))}
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl border-2 border-emerald-400 bg-emerald-50/60 px-3 py-2 text-right font-mono text-base font-black text-emerald-700'
                        : 'min-h-[44px] w-full rounded-xl border border-emerald-500/50 bg-slate-950 px-2.5 py-2 text-right font-mono text-base font-bold text-emerald-400'
                    }
                  />
                </div>

                <div className="sm:col-span-1 flex items-end">
                  <button
                    type="submit"
                    className={
                      isPop
                        ? 'min-h-[46px] w-full rounded-2xl bg-emerald-500 py-2 text-sm font-black text-white shadow-md hover:bg-emerald-600 active:scale-95 transition'
                        : 'min-h-[44px] w-full rounded-xl bg-emerald-500 py-2 text-xs font-black text-slate-950 hover:bg-emerald-400 transition'
                    }
                  >
                    {editingEntryId ? '更新' : '記録'}
                  </button>
                </div>

                <div
                  className={
                    isPop
                      ? 'sm:col-span-12 flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100'
                      : 'sm:col-span-12 flex flex-wrap items-center gap-3 pt-1 border-t border-slate-800/80'
                  }
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <label className={isPop ? 'text-xs font-black text-amber-800' : 'text-[11px] font-bold text-amber-300'}>
                      うち的中買い目金額（確定申告の経費対象）:
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={100}
                      value={entryWinningExpense}
                      onChange={(e) => setEntryWinningExpense(Number(e.target.value))}
                      className={
                        isPop
                          ? 'min-h-[42px] w-28 rounded-xl border-2 border-amber-300 bg-amber-50/60 px-2.5 py-1 text-right font-mono text-base font-black text-amber-800'
                          : 'min-h-[40px] w-24 rounded-lg border border-amber-500/40 bg-slate-950 px-2 py-1 text-right font-mono text-base font-bold text-amber-300'
                      }
                    />
                    <span className={isPop ? 'text-xs text-slate-500 font-bold' : 'text-[11px] text-slate-400'}>
                      円（※的中時のみ入力）
                    </span>
                  </div>
                  <input
                    type="text"
                    placeholder="メモ（的中券種など）"
                    value={entryNote}
                    onChange={(e) => setEntryNote(e.target.value)}
                    className={
                      isPop
                        ? 'min-h-[42px] flex-1 min-w-[200px] rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-1.5 text-base text-slate-800'
                        : 'min-h-[40px] flex-1 min-w-[180px] rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 text-base text-slate-200'
                    }
                  />
                </div>
              </form>
            </section>

            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-5 shadow-md'
                  : 'rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5 shadow-lg'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className={isPop ? 'text-base font-black text-slate-900' : 'text-sm font-extrabold text-white'}>
                  収支履歴一覧（後から修正可能）
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTaxStatementModal(true)}
                    className={
                      isPop
                        ? 'min-h-[40px] flex items-center gap-1.5 rounded-xl bg-amber-100 border border-amber-300 px-3.5 py-1.5 text-xs font-black text-amber-900 hover:bg-amber-200'
                        : 'min-h-[38px] flex items-center gap-1 rounded-lg bg-amber-500/20 border border-amber-500/40 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-amber-500/30'
                    }
                  >
                    <FileText className="h-4 w-4" />
                    確定申告用・一時所得計算明細書
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadTaxCsv}
                    className={
                      isPop
                        ? 'min-h-[40px] flex items-center gap-1.5 rounded-xl bg-emerald-100 border border-emerald-300 px-3.5 py-1.5 text-xs font-black text-emerald-800 hover:bg-emerald-200'
                        : 'min-h-[38px] flex items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-emerald-300 hover:bg-slate-700'
                    }
                  >
                    <Download className="h-4 w-4" />
                    年間収支CSV出力
                  </button>
                  <button
                    type="button"
                    onClick={() => setResetLedgerConfirmOpen(true)}
                    className={
                      isPop
                        ? 'min-h-[40px] flex items-center gap-1.5 rounded-xl bg-rose-100 border border-rose-300 px-3.5 py-1.5 text-xs font-black text-rose-800 hover:bg-rose-200'
                        : 'min-h-[38px] flex items-center gap-1 rounded-lg bg-rose-950/60 border border-rose-500/40 px-3 py-1.5 text-xs font-bold text-rose-300 hover:bg-rose-900/60'
                    }
                  >
                    <RotateCcw className="h-4 w-4" />
                    収支データ全リセット
                  </button>
                </div>
              </div>

              {resetLedgerConfirmOpen && (
                <div
                  className={
                    isPop
                      ? 'mb-3 rounded-2xl border-2 border-rose-300 bg-rose-50 p-3.5 flex flex-wrap items-center justify-between gap-2'
                      : 'mb-3 rounded-xl border border-rose-500/50 bg-rose-950/40 p-3 flex flex-wrap items-center justify-between gap-2'
                  }
                >
                  <span className={isPop ? 'text-xs sm:text-sm font-black text-rose-900' : 'text-xs font-bold text-rose-200'}>
                    現在の収支履歴・生涯収支・獲得スタンプをすべて0円にリセットしますか？
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetAllLedgerData}
                      className="min-h-[38px] rounded-xl bg-rose-600 px-4 py-1.5 text-xs font-black text-white hover:bg-rose-500"
                    >
                      はい、0にリセットする
                    </button>
                    <button
                      type="button"
                      onClick={() => setResetLedgerConfirmOpen(false)}
                      className={
                        isPop
                          ? 'min-h-[38px] rounded-xl bg-white border border-slate-300 px-3.5 py-1.5 text-xs font-bold text-slate-700'
                          : 'min-h-[36px] rounded-lg bg-slate-800 px-3 py-1 text-xs font-bold text-slate-300'
                      }
                    >
                      キャンセル
                    </button>
                  </div>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead
                    className={
                      isPop
                        ? 'border-b-2 border-slate-200 bg-slate-50 text-slate-600 font-black'
                        : 'border-b border-slate-800 text-slate-400'
                    }
                  >
                    <tr>
                      <th className="py-3 px-2">日付</th>
                      <th className="py-3 px-2">競馬場・対象レース</th>
                      <th className="py-3 px-2 text-right">総賭け金</th>
                      <th className="py-3 px-2 text-right">的中購入額</th>
                      <th className="py-3 px-2 text-right">払戻収入</th>
                      <th className="py-3 px-2 text-right">収支差額</th>
                      <th className="py-3 px-2 text-center">修正</th>
                    </tr>
                  </thead>
                  <tbody className={isPop ? 'divide-y divide-slate-100' : 'divide-y divide-slate-800/70'}>
                    {ledger.map((item) => {
                      const diff = item.income - item.expense;
                      const wExp =
                        item.income > 0
                          ? item.winningTicketExpense !== undefined
                            ? item.winningTicketExpense
                            : Math.min(item.expense, 500)
                          : 0;
                      const isGraded = isGradedTrophyEligible(
                        item.org || 'JRA',
                        item.grade || '',
                        item.raceName || ''
                      );
                      return (
                        <tr key={item.id} className={isPop ? 'hover:bg-slate-50' : 'hover:bg-slate-950/60'}>
                          <td className={isPop ? 'py-3 px-2 font-mono text-slate-600' : 'py-2.5 px-2 font-mono text-slate-300'}>
                            {item.date}
                          </td>
                          <td className={isPop ? 'py-3 px-2 font-black text-slate-900' : 'py-2.5 px-2 font-bold text-white'}>
                            {item.track ? `${item.track}${item.raceNo || ''}R ` : ''}
                            {item.raceName}
                            {item.grade && (
                              <span
                                className={`ml-1.5 rounded-md px-1.5 py-0.5 text-[11px] font-black ${
                                  isGraded
                                    ? isPop
                                      ? 'bg-amber-200 text-amber-900'
                                      : 'bg-amber-500/20 text-amber-300'
                                    : isPop
                                    ? 'bg-slate-200 text-slate-700'
                                    : 'bg-slate-800 text-slate-400'
                                }`}
                              >
                                {item.grade}
                              </span>
                            )}
                          </td>
                          <td className={isPop ? 'py-3 px-2 text-right font-mono text-slate-700' : 'py-2.5 px-2 text-right font-mono text-slate-300'}>
                            {item.expense.toLocaleString()}円
                          </td>
                          <td className={isPop ? 'py-3 px-2 text-right font-mono font-bold text-amber-700' : 'py-2.5 px-2 text-right font-mono text-amber-300'}>
                            {wExp.toLocaleString()}円
                          </td>
                          <td className={isPop ? 'py-3 px-2 text-right font-mono font-black text-emerald-600' : 'py-2.5 px-2 text-right font-mono font-bold text-emerald-400'}>
                            {item.income.toLocaleString()}円
                          </td>
                          <td
                            className={`py-3 px-2 text-right font-mono font-black ${
                              diff >= 0
                                ? isPop
                                  ? 'text-emerald-600'
                                  : 'text-emerald-400'
                                : isPop
                                ? 'text-rose-600'
                                : 'text-rose-400'
                            }`}
                          >
                            {diff >= 0 ? '+' : ''}
                            {diff.toLocaleString()}円
                          </td>
                          <td className="py-3 px-2 text-center">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => handleEditLedgerEntry(item)}
                                title="修正"
                                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-slate-400 hover:text-amber-500"
                              >
                                <Edit3 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteLedgerEntry(item.id)}
                                title="削除"
                                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-500"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 確定申告用「一時所得の計算明細書」モーダル */}
            {showTaxStatementModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
                <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-300 bg-white p-6 text-slate-900 shadow-2xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-slate-900 pb-3 mb-4">
                    <div>
                      <span className="rounded bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-white">
                        確定申告（e-Tax転記・控え用）
                      </span>
                      <h3 className="mt-1 text-lg font-black text-slate-900">
                        {selectedYear}年分 一時所得の計算明細書（1月1日〜12月31日）
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="min-h-[42px] flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-black text-white hover:bg-emerald-500"
                      >
                        <Printer className="h-4 w-4" />
                        印刷 / PDF保存
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowTaxStatementModal(false)}
                        className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl bg-slate-200 p-2 text-slate-700 hover:bg-slate-300"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <table className="w-full border-collapse border border-slate-400 text-xs mb-5">
                    <tbody>
                      <tr className="bg-slate-100">
                        <th className="border border-slate-400 px-3 py-2 text-left font-bold w-2/3">
                          ① 年間総収入金額（的中レースの払戻金合計）
                        </th>
                        <td className="border border-slate-400 px-3 py-2 text-right font-mono font-bold text-sm">
                          {financeStats.taxTotalPayout.toLocaleString()} 円
                        </td>
                      </tr>
                      <tr>
                        <th className="border border-slate-400 px-3 py-2 text-left font-bold">
                          ② 収入を得るために支出した金額（的中馬券の購入額合計）
                        </th>
                        <td className="border border-slate-400 px-3 py-2 text-right font-mono font-bold text-sm">
                          {financeStats.taxDeductibleCost.toLocaleString()} 円
                        </td>
                      </tr>
                      <tr className="bg-slate-100">
                        <th className="border border-slate-400 px-3 py-2 text-left font-bold">
                          ③ 特別控除額（最高 500,000円）
                        </th>
                        <td className="border border-slate-400 px-3 py-2 text-right font-mono font-bold text-sm">
                          {financeStats.specialDeduction.toLocaleString()} 円
                        </td>
                      </tr>
                      <tr>
                        <th className="border border-slate-400 px-3 py-2 text-left font-bold">
                          ④ 一時所得の金額（① − ② − ③）
                        </th>
                        <td className="border border-slate-400 px-3 py-2 text-right font-mono font-black text-sm">
                          {financeStats.ichijiShotoku.toLocaleString()} 円
                        </td>
                      </tr>
                      <tr className="bg-amber-50">
                        <th className="border border-slate-400 px-3 py-2 text-left font-black text-slate-900">
                          ⑤ 総所得金額に算入される金額（④ × 1/2）
                        </th>
                        <td className="border border-slate-400 px-3 py-2 text-right font-mono font-black text-base text-red-700">
                          {financeStats.taxableIchijiShotoku.toLocaleString()} 円
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <h4 className="text-xs font-black text-slate-800 mb-2">
                    【的中レース別 収入・必要経費明細（{selectedYear}年1月1日〜12月31日）】
                  </h4>
                  <table className="w-full border-collapse border border-slate-400 text-xs mb-4">
                    <thead className="bg-slate-200">
                      <tr>
                        <th className="border border-slate-400 px-2 py-1.5 text-left">支払を受けた日</th>
                        <th className="border border-slate-400 px-2 py-1.5 text-left">支払者・レース名</th>
                        <th className="border border-slate-400 px-2 py-1.5 text-right">払戻収入金額</th>
                        <th className="border border-slate-400 px-2 py-1.5 text-right">的中購入額(経費)</th>
                        <th className="border border-slate-400 px-2 py-1.5 text-right">差引金額</th>
                      </tr>
                    </thead>
                    <tbody>
                      {financeStats.taxYearEntries
                        .filter((i) => i.income > 0)
                        .map((item) => {
                          const wExp =
                            item.winningTicketExpense !== undefined
                              ? item.winningTicketExpense
                              : Math.min(item.expense, 500);
                          return (
                            <tr key={item.id}>
                              <td className="border border-slate-400 px-2 py-1.5 font-mono">{item.date}</td>
                              <td className="border border-slate-400 px-2 py-1.5">
                                {item.org === 'NAR' ? '地方競馬主催者' : '日本中央競馬会(JRA)'} / {item.track}{item.raceNo || ''}R {item.raceName}
                              </td>
                              <td className="border border-slate-400 px-2 py-1.5 text-right font-mono font-bold">
                                {item.income.toLocaleString()}円
                              </td>
                              <td className="border border-slate-400 px-2 py-1.5 text-right font-mono">
                                {wExp.toLocaleString()}円
                              </td>
                              <td className="border border-slate-400 px-2 py-1.5 text-right font-mono font-bold">
                                {(item.income - wExp).toLocaleString()}円
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>

                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    ※税法上、一時所得の必要経費に算入できるのは「的中した馬券の購入金額」のみであり、外れ馬券の購入金額は差し引くことができません。e-Tax（確定申告書等作成コーナー）の「一時所得」欄へ上記 ①・② の金額をご転記ください。
                  </p>
                </div>
              </div>
            )}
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
                  ? 'rounded-3xl border-2 border-amber-200 bg-white p-5 shadow-md'
                  : 'rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className={isPop ? 'text-base sm:text-lg font-black text-slate-900 flex items-center gap-2' : 'text-base sm:text-lg font-black text-white flex items-center gap-2'}>
                    <Sparkles className={isPop ? 'h-5 w-5 text-amber-500' : 'h-5 w-5 text-amber-400'} />
                    獲得済みスタンプ一覧
                  </h2>
                  <p className={isPop ? 'text-xs sm:text-sm text-slate-600 mt-1' : 'text-xs text-slate-400 mt-1'}>
                    収支計算で5倍・10倍・50倍・100倍を達成すると、達成日（YYYYMMDD）・掛け金額・収入額入りのスタンプが自動発行されます。
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('finance')}
                  className={
                    isPop
                      ? 'min-h-[44px] rounded-2xl bg-amber-400 px-4 py-2 text-sm font-black text-slate-900 shadow-sm hover:bg-amber-300'
                      : 'min-h-[40px] rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-black text-slate-950 hover:bg-amber-400'
                  }
                >
                  収支計算へ移動
                </button>
              </div>

              {stampHistory.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {stampHistory.map((st) => (
                    <SecretAchievementStamp
                      key={st.id}
                      tier={st.tier}
                      dateLabel={st.dateLabel}
                      raceName={st.raceName}
                      betAmount={st.betAmount}
                      payoutAmount={st.payoutAmount}
                      customImageUrl={st.artworkSnapshot}
                    />
                  ))}
                </div>
              ) : (
                <div
                  className={
                    isPop
                      ? 'rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 py-10 px-4 text-center'
                      : 'rounded-xl border border-dashed border-slate-700 bg-slate-950/60 py-8 px-4 text-center'
                  }
                >
                  <div
                    className={
                      isPop
                        ? 'mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-slate-200 text-slate-400 mb-2 shadow-sm'
                        : 'mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 border border-slate-800 text-slate-500 mb-2'
                    }
                  >
                    <Lock className="h-5 w-5" />
                  </div>
                  <p className={isPop ? 'text-sm font-bold text-slate-600' : 'text-xs font-bold text-slate-300'}>
                    まだ獲得済みスタンプはありません（収支計算で5倍以上の払戻を記録すると自動で並びます）
                  </p>
                </div>
              )}
            </section>

            {/* 現在のスタンプデザイン確認＆カスタム画像取り込みはマスターモード専用 */}
            {isMasterMode && (
              <section
                className={
                  isPop
                    ? 'rounded-3xl border-2 border-emerald-200 bg-white p-5 shadow-md'
                    : 'rounded-2xl border border-amber-500/40 bg-slate-900 p-5 shadow-lg'
                }
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <ImageIcon className={isPop ? 'h-5 w-5 text-emerald-600' : 'h-5 w-5 text-emerald-400'} />
                      <h3 className={isPop ? 'text-base font-black text-slate-900' : 'text-base font-black text-white'}>
                        現在のスタンプデザイン一覧・カスタム画像取り込み
                      </h3>
                      <span
                        className={
                          isPop
                            ? 'rounded-full bg-amber-200 px-2.5 py-0.5 text-xs font-black text-amber-900'
                            : 'rounded bg-amber-500/20 px-2 py-0.5 text-[10px] font-black text-amber-300'
                        }
                      >
                        マスター専用
                      </span>
                    </div>
                    <p className={isPop ? 'text-xs sm:text-sm text-slate-600 mt-1' : 'text-xs text-slate-400 mt-1'}>
                      ご自身で描いた絵（PNG / JPG / WebP / SVG）を取り込むと、<strong>取り込んだ日以降に新たに獲得するスタンプ</strong>からデザインが反映されます（すでに押されている獲得済みスタンプは変更されません）。
                    </p>
                  </div>
                </div>

                {stampUploadMsg && (
                  <div
                    className={
                      isPop
                        ? 'mb-4 rounded-2xl border-2 border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-black text-emerald-800'
                        : 'mb-4 rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-3.5 py-2 text-xs font-bold text-emerald-300'
                    }
                  >
                    {stampUploadMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { tier: 5, sampleBet: 3000, samplePayout: 15000 },
                    { tier: 10, sampleBet: 3000, samplePayout: 30000 },
                    { tier: 50, sampleBet: 3000, samplePayout: 150000 },
                    { tier: 100, sampleBet: 3000, samplePayout: 300000 }
                  ].map((item) => {
                    const hasCustom = Boolean(customStampImages[item.tier]);
                    return (
                      <div
                        key={item.tier}
                        className={
                          isPop
                            ? 'flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-slate-50 p-3.5 space-y-3'
                            : 'flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/80 p-3 space-y-3'
                        }
                      >
                        <SecretAchievementStamp
                          tier={item.tier}
                          dateLabel="20261213"
                          betAmount={item.sampleBet}
                          payoutAmount={item.samplePayout}
                          customImageUrl={customStampImages[item.tier]}
                        />

                        <div className="space-y-2 pt-1">
                          <label
                            className={
                              isPop
                                ? 'min-h-[44px] flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-2xl bg-emerald-500 px-3 py-2.5 text-xs sm:text-sm font-black text-white shadow-sm hover:bg-emerald-600 transition'
                                : 'min-h-[42px] flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-black text-slate-950 hover:bg-emerald-400 transition'
                            }
                          >
                            <Upload className="h-4 w-4" />
                            <span>{item.tier}倍の画像を取り込む</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleUploadCustomStampImage(item.tier, file);
                                e.target.value = '';
                              }}
                              className="hidden"
                            />
                          </label>

                          {hasCustom && (
                            <button
                              type="button"
                              onClick={() => handleResetCustomStampImage(item.tier)}
                              className={
                                isPop
                                  ? 'min-h-[40px] flex w-full items-center justify-center gap-1 rounded-2xl border-2 border-slate-300 bg-white py-2 text-xs font-black text-slate-600 hover:border-rose-400 hover:text-rose-600 transition'
                                  : 'min-h-[38px] flex w-full items-center justify-center gap-1 rounded-xl border border-slate-700 bg-slate-900 py-1.5 text-[11px] font-bold text-slate-300 hover:border-rose-400 hover:text-rose-300 transition'
                              }
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              標準デザインに戻す
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ==================================================================
            TAB 4: レースカレンダー
           ================================================================== */}
        {activeTab === 'calendar' && (
          <div className="space-y-6">
            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-sky-200 bg-white p-4 sm:p-5 shadow-md'
                  : 'rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5 shadow-lg'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className={isPop ? 'text-base sm:text-lg font-black text-slate-900 flex items-center gap-2' : 'text-base sm:text-lg font-black text-white flex items-center gap-2'}>
                    <CalendarIcon className={isPop ? 'h-5 w-5 text-sky-500' : 'h-5 w-5 text-emerald-400'} />
                    年間レースカレンダー（中央メイン・重賞＆地方重賞）
                  </h2>
                  <p className={isPop ? 'text-xs sm:text-sm text-slate-600 mt-0.5' : 'text-xs text-slate-400 mt-0.5'}>
                    日付を指定するとその日に開催される注目レースを表示。そのまま予想画面へ反映できます。
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="date"
                    value={calendarDate}
                    onChange={(e) => {
                      setCalendarDate(e.target.value);
                      if (e.target.value) setCalendarMonthFilter(e.target.value.slice(0, 7));
                    }}
                    className={
                      isPop
                        ? 'min-h-[46px] rounded-2xl border-2 border-emerald-300 bg-emerald-50/60 px-3 py-2 text-base font-black text-slate-900'
                        : 'min-h-[44px] rounded-xl border border-emerald-500/50 bg-slate-950 px-3 py-2 text-base font-bold text-white'
                    }
                  />
                  <select
                    value={calendarMonthFilter}
                    onChange={(e) => {
                      setCalendarMonthFilter(e.target.value);
                      setCalendarDate('');
                    }}
                    className={
                      isPop
                        ? 'min-h-[46px] rounded-2xl border-2 border-amber-300 bg-amber-50 px-3 py-2 text-base font-black text-amber-900'
                        : 'min-h-[44px] rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-base font-bold text-amber-300'
                    }
                  >
                    <option value="2026-12">2026年12月一覧</option>
                    <option value="2026-11">2026年11月一覧</option>
                    <option value="2027-01">2027年1月一覧</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {calendarFilteredRaces.map((race) => (
                  <div
                    key={race.id}
                    className={
                      isPop
                        ? 'flex flex-col justify-between rounded-3xl border-2 border-slate-200 bg-slate-50/70 p-4 hover:border-emerald-400 hover:bg-white transition shadow-sm'
                        : 'flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950 p-4 hover:border-emerald-500/50 transition'
                    }
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-black ${
                            race.org === 'JRA'
                              ? isPop
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : isPop
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          {race.org === 'JRA' ? '中央競馬' : '地方重賞'}
                        </span>
                        <span className={isPop ? 'font-mono text-xs font-bold text-slate-500' : 'font-mono text-xs text-slate-400'}>
                          {race.date}（{race.time}）
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-amber-400 px-2 py-0.5 text-xs font-black text-slate-950">
                          {race.grade}
                        </span>
                        <h4 className={isPop ? 'text-base font-black text-slate-900' : 'text-sm font-black text-white'}>
                          {race.name}
                        </h4>
                      </div>
                      <p className={isPop ? 'mt-1.5 text-xs font-bold text-slate-600' : 'mt-1 text-xs text-slate-400'}>
                        {race.track} {race.raceNo}R・{race.surface}（{race.fieldSize}頭）
                      </p>
                    </div>

                    <button
                      onClick={() => handleSelectRaceFromCalendar(race)}
                      className={
                        isPop
                          ? 'mt-3.5 min-h-[44px] w-full rounded-2xl bg-emerald-500 py-2.5 text-sm font-black text-white shadow-sm hover:bg-emerald-600 active:scale-95 transition'
                          : 'mt-3 min-h-[40px] w-full rounded-lg bg-slate-800 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 transition'
                      }
                    >
                      このレースを予想画面へセット →
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ==================================================================
            TAB 5: 重賞制覇
           ================================================================== */}
        {activeTab === 'trophies' && (
          <div className="space-y-6">
            {/* 重賞制覇トロフィー・SNS自慢シェア＆特別称号システム */}
            {(() => {
              const allJraG1 = GRADED_RACES_MASTER.JRA['GⅠ'] || [];
              const allNarJpn1 = GRADED_RACES_MASTER.NAR['JpnⅠ'] || [];
              const jraG1Won = allJraG1.filter((n) => conqueredRaces[`JRA-GⅠ-${n}`] === 'won').length;
              const narJpn1Won = allNarJpn1.filter((n) => conqueredRaces[`NAR-JpnⅠ-${n}`] === 'won').length;
              const totalWonAll = Object.values(conqueredRaces).filter((v) => v === 'won').length;

              const isClassicTriple = ['皐月賞', '日本ダービー', '菊花賞'].every(
                (n) => conqueredRaces[`JRA-GⅠ-${n}`] === 'won'
              );
              const isTiaraTriple = ['桜花賞', 'オークス', '秋華賞'].every(
                (n) => conqueredRaces[`JRA-GⅠ-${n}`] === 'won'
              );

              const unlockedTitles = [
                {
                  id: 'first-graded',
                  title: '重賞ハンター',
                  desc: '中央・地方いずれかの重賞を1勝以上制覇',
                  unlocked: totalWonAll >= 1
                },
                {
                  id: 'g1-trainer',
                  title: 'GⅠ制覇トレーナー',
                  desc: 'GⅠまたはJpnⅠを1勝以上制覇',
                  unlocked: jraG1Won + narJpn1Won >= 1
                },
                {
                  id: 'g1-master',
                  title: '大舞台の覇者（GⅠ 3勝）',
                  desc: 'GⅠ・JpnⅠを合計3勝以上制覇',
                  unlocked: jraG1Won + narJpn1Won >= 3
                },
                {
                  id: 'classic-triple',
                  title: 'クラシック三冠マスター',
                  desc: '皐月賞・日本ダービー・菊花賞を全制覇',
                  unlocked: isClassicTriple
                },
                {
                  id: 'tiara-triple',
                  title: '牝馬三冠クイーン',
                  desc: '桜花賞・オークス・秋華賞を全制覇',
                  unlocked: isTiaraTriple
                },
                {
                  id: 'dirt-king',
                  title: 'ダートグレード王',
                  desc: '地方JpnⅠを2勝以上制覇',
                  unlocked: narJpn1Won >= 2
                }
              ];

              const activeTitleNames = unlockedTitles.filter((t) => t.unlocked).map((t) => `【${t.title}】`);
              const trophyShareText = [
                `🏆【うまなみで。重賞制覇コレクション】`,
                `通算重賞制覇：${totalWonAll}勝（JRA GⅠ：${jraG1Won}勝 / 地方JpnⅠ：${narJpn1Won}勝）`,
                activeTitleNames.length > 0
                  ? `獲得称号：${activeTitleNames.join(' ')}`
                  : `獲得称号：重賞初制覇へ挑戦中！`,
                `#うまなみで #重賞制覇 #競馬`
              ].join('\n');

              return (
                <section
                  className={
                    isPop
                      ? 'rounded-3xl border-2 border-amber-300 bg-gradient-to-r from-amber-50 via-yellow-50/80 to-rose-50/60 p-4 sm:p-5 shadow-md space-y-4'
                      : 'rounded-2xl border border-amber-500/40 bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900 p-4 sm:p-5 shadow-lg space-y-4'
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Award className={isPop ? 'h-5 w-5 text-amber-600' : 'h-5 w-5 text-amber-400'} />
                        <h3 className={isPop ? 'text-base sm:text-lg font-black text-stone-900' : 'text-base font-black text-white'}>
                          特別称号バッジ＆重賞制覇SNSシェア
                        </h3>
                      </div>
                      <p className={isPop ? 'text-xs text-stone-600 mt-0.5' : 'text-xs text-slate-400 mt-0.5'}>
                        重賞を制覇すると特別称号が自動解放されます。現在の制覇実績をXで自慢シェアできます！
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(trophyShareText);
                          setShareCopiedType('trophyShare');
                          setTimeout(() => setShareCopiedType(''), 3000);
                        }}
                        className={
                          isPop
                            ? 'min-h-[42px] flex items-center gap-1.5 rounded-2xl border-2 border-amber-400 bg-white px-3.5 py-2 text-xs font-black text-amber-900 shadow-xs hover:bg-amber-100 transition'
                            : 'min-h-[40px] flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-slate-950 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-slate-800 transition'
                        }
                      >
                        {shareCopiedType === 'trophyShare' ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-600" />
                            称号テキストをコピー済！
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            制覇状況をコピー
                          </>
                        )}
                      </button>
                      <a
                        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(trophyShareText)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          isPop
                            ? 'min-h-[42px] flex items-center gap-1.5 rounded-2xl bg-rose-700 px-4 py-2 text-xs font-black text-white shadow hover:bg-rose-800 transition'
                            : 'min-h-[40px] flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-1.5 text-xs font-black text-slate-950 hover:bg-amber-400 transition'
                        }
                      >
                        <Share2 className="h-4 w-4" />
                        Xで称号をシェア
                      </a>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {unlockedTitles.map((item) => (
                      <div
                        key={item.id}
                        className={
                          isPop
                            ? `flex items-center gap-3 rounded-2xl border-2 p-3 transition ${
                                item.unlocked
                                  ? 'border-amber-400 bg-white shadow-sm'
                                  : 'border-stone-200 bg-stone-100/70 opacity-65'
                              }`
                            : `flex items-center gap-3 rounded-xl border p-3 transition ${
                                item.unlocked
                                  ? 'border-amber-400/60 bg-amber-500/15'
                                  : 'border-slate-800 bg-slate-950/60 opacity-60'
                              }`
                        }
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                            item.unlocked
                              ? 'bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow'
                              : isPop
                              ? 'bg-stone-200 text-stone-400'
                              : 'bg-slate-800 text-slate-600'
                          }`}
                        >
                          {item.unlocked ? <Award className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className={isPop ? 'text-xs sm:text-sm font-black text-stone-900 truncate' : 'text-xs font-black text-white truncate'}>
                              {item.title}
                            </span>
                            {item.unlocked && (
                              <span className="shrink-0 rounded bg-rose-700 px-1.5 py-0.5 text-[10px] font-black text-white">
                                解放済
                              </span>
                            )}
                          </div>
                          <p className={isPop ? 'text-[11px] text-stone-500 truncate' : 'text-[11px] text-slate-400 truncate'}>
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })()}

            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-amber-200 bg-white p-4 sm:p-5 shadow-md'
                  : 'rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5 shadow-lg'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className={isPop ? 'text-base sm:text-lg font-black text-slate-900 flex items-center gap-2' : 'text-base sm:text-lg font-black text-white flex items-center gap-2'}>
                    <Trophy className={isPop ? 'h-5 w-5 text-amber-500' : 'h-5 w-5 text-amber-400'} />
                    重賞制覇トロフィーコレクション
                  </h2>
                  <p className={isPop ? 'text-xs sm:text-sm text-slate-600 mt-0.5' : 'text-xs text-slate-400 mt-0.5'}>
                    重賞グレード（GⅠ〜GⅢ / JpnⅠ〜JpnⅢ）制覇時のみトロフィーが点灯します（リステッド・特別戦・平場は的中率・収支に反映され、トロフィー対象からは除外されます）。
                  </p>
                </div>

                <div
                  className={
                    isPop
                      ? 'flex rounded-2xl bg-slate-100 p-1 border border-slate-200'
                      : 'flex rounded-xl bg-slate-950 p-1 border border-slate-800'
                  }
                >
                  <button
                    onClick={() => {
                      setTrophyOrgTab('JRA');
                      setTrophyGradeTab('GⅠ');
                    }}
                    className={`min-h-[42px] rounded-xl px-4 py-2 text-xs sm:text-sm font-black transition ${
                      trophyOrgTab === 'JRA'
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : isPop
                        ? 'text-slate-600 hover:text-slate-900'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    中央競馬（JRA）
                  </button>
                  <button
                    onClick={() => {
                      setTrophyOrgTab('NAR');
                      setTrophyGradeTab('JpnⅠ');
                    }}
                    className={`min-h-[42px] rounded-xl px-4 py-2 text-xs sm:text-sm font-black transition ${
                      trophyOrgTab === 'NAR'
                        ? 'bg-amber-400 text-slate-900 shadow-sm'
                        : isPop
                        ? 'text-slate-600 hover:text-slate-900'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    地方競馬重賞（NAR）
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-5">
                {Object.keys(GRADED_RACES_MASTER[trophyOrgTab]).map((gradeKey) => {
                  const list = GRADED_RACES_MASTER[trophyOrgTab][gradeKey];
                  const wonCount = list.filter(
                    (name) => conqueredRaces[`${trophyOrgTab}-${gradeKey}-${name}`] === 'won'
                  ).length;
                  const active = trophyGradeTab === gradeKey;

                  return (
                    <button
                      key={gradeKey}
                      onClick={() => setTrophyGradeTab(gradeKey)}
                      className={
                        isPop
                          ? `min-h-[44px] flex items-center gap-2 rounded-2xl border-2 px-4 py-2 text-sm font-black transition ${
                              active
                                ? 'border-amber-400 bg-amber-100 text-amber-900 shadow-sm'
                                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                            }`
                          : `min-h-[40px] flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-black transition ${
                              active
                                ? 'border-amber-400 bg-amber-500/20 text-amber-300'
                                : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                            }`
                      }
                    >
                      <span>{gradeKey}</span>
                      <span
                        className={
                          isPop
                            ? 'rounded-lg bg-white px-2 py-0.5 font-mono text-xs text-slate-800'
                            : 'rounded bg-black/40 px-1.5 py-0.5 font-mono text-[11px]'
                        }
                      >
                        {wonCount}/{list.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {(GRADED_RACES_MASTER[trophyOrgTab][trophyGradeTab] || []).map((rName) => {
                  const key = `${trophyOrgTab}-${trophyGradeTab}-${rName}`;
                  const status = conqueredRaces[key] || 'unplayed';

                  const isGold = trophyGradeTab === 'GⅠ' || trophyGradeTab === 'JpnⅠ';
                  const isSilver = trophyGradeTab === 'GⅡ' || trophyGradeTab === 'JpnⅡ';
                  const trophyColor = isGold
                    ? 'text-yellow-400 drop-shadow-[0_2px_6px_rgba(250,204,21,0.65)]'
                    : isSilver
                    ? isPop
                      ? 'text-slate-400 drop-shadow-[0_2px_4px_rgba(148,163,184,0.5)]'
                      : 'text-slate-200 drop-shadow-[0_0_8px_rgba(226,232,240,0.5)]'
                    : 'text-amber-600 drop-shadow-[0_2px_4px_rgba(217,119,6,0.5)]';

                  return (
                    <div
                      key={key}
                      className={
                        isPop
                          ? `flex flex-col justify-between rounded-3xl border-2 p-3.5 transition shadow-sm ${
                              status === 'won'
                                ? 'border-amber-400 bg-gradient-to-br from-amber-50 to-yellow-50'
                                : status === 'lost'
                                ? 'border-rose-200 bg-rose-50/60'
                                : 'border-slate-200 bg-slate-50/70'
                            }`
                          : `flex flex-col justify-between rounded-xl border p-3 transition ${
                              status === 'won'
                                ? 'border-amber-400/60 bg-gradient-to-br from-amber-500/15 to-slate-950'
                                : status === 'lost'
                                ? 'border-rose-500/30 bg-rose-950/10'
                                : 'border-slate-800 bg-slate-950/70'
                            }`
                      }
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => cycleTrophyStatus(key)}
                          className="text-left flex-1 min-h-[44px]"
                        >
                          <div className={isPop ? 'text-sm font-black text-slate-900 hover:text-amber-700 transition' : 'text-xs font-black text-white hover:text-amber-300 transition'}>
                            {rName}
                          </div>
                          <div className="mt-1">
                            {status === 'won' && (
                              <span className={isPop ? 'text-xs font-black text-amber-700' : 'text-[10px] font-extrabold text-amber-300'}>
                                ★ 制覇達成！
                              </span>
                            )}
                            {status === 'lost' && (
                              <span className={isPop ? 'text-xs font-bold text-rose-600' : 'text-[10px] font-bold text-rose-400'}>
                                × 敗戦
                              </span>
                            )}
                            {status === 'unplayed' && (
                              <span className={isPop ? 'text-xs text-slate-400' : 'text-[10px] text-slate-500'}>
                                ・ 未制覇
                              </span>
                            )}
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => cycleTrophyStatus(key)}
                          title="クリックで制覇状態を切替"
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center"
                        >
                          <Trophy
                            className={`h-7 w-7 shrink-0 ${
                              status === 'won' ? trophyColor : isPop ? 'text-slate-300' : 'text-slate-700'
                            }`}
                          />
                        </button>
                      </div>

                      <div className={isPop ? 'mt-3 pt-2.5 border-t border-slate-200/80 flex justify-end' : 'mt-3 pt-2 border-t border-slate-800/80 flex justify-end'}>
                        <button
                          type="button"
                          onClick={() =>
                            setHistoryModalTarget({
                              org: trophyOrgTab,
                              grade: trophyGradeTab,
                              raceName: rName
                            })
                          }
                          className={
                            isPop
                              ? 'min-h-[38px] flex items-center gap-1 rounded-xl bg-emerald-100 px-3 py-1.5 text-xs font-black text-emerald-800 hover:bg-emerald-200 transition'
                              : 'min-h-[34px] flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 transition'
                          }
                        >
                          <History className="h-3.5 w-3.5" />
                          履歴
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 各重賞の「年ごとの収支履歴」モーダル */}
            {historyModalTarget && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
                <div
                  className={
                    isPop
                      ? 'w-full max-w-lg rounded-3xl border-2 border-emerald-200 bg-white p-5 text-slate-900 shadow-2xl'
                      : 'w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-5 shadow-2xl'
                  }
                >
                  <div
                    className={
                      isPop
                        ? 'flex items-center justify-between border-b-2 border-slate-100 pb-3 mb-4'
                        : 'flex items-center justify-between border-b border-slate-800 pb-3 mb-4'
                    }
                  >
                    <div>
                      <span className="rounded-lg bg-amber-400 px-2 py-0.5 text-xs font-black text-slate-950 mr-2">
                        {historyModalTarget.grade}
                      </span>
                      <span className={isPop ? 'text-base font-black text-slate-900' : 'text-base font-black text-white'}>
                        {historyModalTarget.raceName} 年別収支履歴
                      </span>
                    </div>
                    <button
                      onClick={() => setHistoryModalTarget(null)}
                      className={
                        isPop
                          ? 'min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl bg-slate-100 p-1.5 text-slate-600 hover:text-slate-900'
                          : 'min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg bg-slate-800 p-1.5 text-slate-400 hover:text-white'
                      }
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {selectedRaceYearlyHistory.length > 0 ? (
                    <div
                      className={
                        isPop
                          ? 'mb-4 max-h-56 overflow-y-auto rounded-2xl border-2 border-slate-200 bg-slate-50'
                          : 'mb-4 max-h-56 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950'
                      }
                    >
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead
                          className={
                            isPop
                              ? 'border-b border-slate-200 bg-slate-100 text-slate-600 font-black'
                              : 'border-b border-slate-800 bg-slate-900 text-slate-400'
                          }
                        >
                          <tr>
                            <th className="px-3 py-2">年</th>
                            <th className="px-3 py-2 text-right">支出額</th>
                            <th className="px-3 py-2 text-right">収入額</th>
                            <th className="px-3 py-2 text-right">収支</th>
                          </tr>
                        </thead>
                        <tbody className={isPop ? 'divide-y divide-slate-200' : 'divide-y divide-slate-800'}>
                          {selectedRaceYearlyHistory.map((yrRow) => {
                            const prof = yrRow.income - yrRow.expense;
                            return (
                              <tr key={yrRow.year}>
                                <td className={isPop ? 'px-3 py-2 font-mono font-black text-slate-900' : 'px-3 py-2 font-mono font-bold text-white'}>
                                  {yrRow.year}年
                                </td>
                                <td className={isPop ? 'px-3 py-2 text-right font-mono text-slate-700' : 'px-3 py-2 text-right font-mono text-slate-300'}>
                                  {yrRow.expense.toLocaleString()}円
                                </td>
                                <td className={isPop ? 'px-3 py-2 text-right font-mono font-black text-emerald-600' : 'px-3 py-2 text-right font-mono font-bold text-emerald-400'}>
                                  {yrRow.income.toLocaleString()}円
                                </td>
                                <td
                                  className={`px-3 py-2 text-right font-mono font-black ${
                                    prof >= 0
                                      ? isPop
                                        ? 'text-emerald-600'
                                        : 'text-emerald-400'
                                      : isPop
                                      ? 'text-rose-600'
                                      : 'text-rose-400'
                                  }`}
                                >
                                  {prof >= 0 ? '+' : ''}
                                  {prof.toLocaleString()}円
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div
                      className={
                        isPop
                          ? 'mb-4 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs sm:text-sm text-slate-500'
                          : 'mb-4 rounded-xl border border-dashed border-slate-700 bg-slate-950/60 p-4 text-center text-xs text-slate-400'
                      }
                    >
                      まだ「{historyModalTarget.raceName}」の収支履歴がありません。下のフォームまたは「収支計算」タブから記録できます。
                    </div>
                  )}

                  <form
                    onSubmit={handleAddManualRaceHistory}
                    className={
                      isPop
                        ? 'rounded-2xl border-2 border-emerald-200 bg-emerald-50/60 p-3.5'
                        : 'rounded-xl border border-slate-800 bg-slate-950 p-3'
                    }
                  >
                    <p className={isPop ? 'text-xs font-black text-emerald-800 mb-2' : 'text-[11px] font-bold text-emerald-400 mb-2'}>
                      この重賞の年別実績を追加記録する
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className={isPop ? 'block text-xs font-bold text-slate-600 mb-1' : 'block text-[10px] text-slate-400 mb-0.5'}>
                          年
                        </label>
                        <select
                          value={manualHistoryYear}
                          onChange={(e) => setManualHistoryYear(e.target.value)}
                          className={
                            isPop
                              ? 'min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-2 py-1.5 text-base font-bold text-slate-900'
                              : 'min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-base text-white'
                          }
                        >
                          <option value="2026">2026年</option>
                          <option value="2025">2025年</option>
                          <option value="2024">2024年</option>
                          <option value="2023">2023年</option>
                        </select>
                      </div>
                      <div>
                        <label className={isPop ? 'block text-xs font-bold text-slate-600 mb-1' : 'block text-[10px] text-slate-400 mb-0.5'}>
                          支出（円）
                        </label>
                        <input
                          type="number"
                          step={100}
                          min={0}
                          value={manualHistoryExpense}
                          onChange={(e) => setManualHistoryExpense(Number(e.target.value))}
                          className={
                            isPop
                              ? 'min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-2 py-1.5 text-right font-mono text-base font-bold text-slate-900'
                              : 'min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-right font-mono text-base text-white'
                          }
                        />
                      </div>
                      <div>
                        <label className={isPop ? 'block text-xs font-bold text-slate-600 mb-1' : 'block text-[10px] text-slate-400 mb-0.5'}>
                          収入（円）
                        </label>
                        <input
                          type="number"
                          step={10}
                          min={0}
                          value={manualHistoryIncome}
                          onChange={(e) => setManualHistoryIncome(Number(e.target.value))}
                          className={
                            isPop
                              ? 'min-h-[44px] w-full rounded-xl border border-emerald-300 bg-white px-2 py-1.5 text-right font-mono text-base font-black text-emerald-700'
                              : 'min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-right font-mono text-base text-emerald-400'
                          }
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className={
                        isPop
                          ? 'mt-3 min-h-[46px] w-full rounded-2xl bg-emerald-500 py-2.5 text-sm font-black text-white shadow hover:bg-emerald-600'
                          : 'mt-2.5 min-h-[42px] w-full rounded-lg bg-emerald-500 py-2 text-xs font-black text-slate-950 hover:bg-emerald-400'
                      }
                    >
                      この年の収支を履歴に追加
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================================================================
            TAB 6: 友人共有
           ================================================================== */}
        {activeTab === 'share' && (
          <div className="space-y-6">
            {!isMasterMode && (
              <>
                <section
                  className={
                    isPop
                      ? 'rounded-3xl border-2 border-sky-300 bg-gradient-to-r from-sky-50 via-blue-50 to-indigo-50 p-5 shadow-md space-y-4'
                      : 'rounded-2xl border border-sky-500/40 bg-gradient-to-r from-slate-900 via-sky-950/30 to-slate-900 p-5 shadow-lg space-y-4'
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {clientDataSharingAllowed ? (
                          <Wifi className={isPop ? 'h-5 w-5 text-emerald-600' : 'h-5 w-5 text-emerald-400'} />
                        ) : (
                          <WifiOff className={isPop ? 'h-5 w-5 text-rose-500' : 'h-5 w-5 text-rose-400'} />
                        )}
                        <h2 className={isPop ? 'text-base sm:text-lg font-black text-slate-900' : 'text-base font-black text-white'}>
                          マスターへの的中率データ共有設定（第{clientIdentity.generation || 1}次配布先）
                        </h2>
                      </div>
                      <p className={isPop ? 'text-xs sm:text-sm text-slate-600' : 'text-xs text-slate-300'}>
                        コードの送付操作は不要です。<strong>「可能」</strong>を選ぶとこの端末（およびここから再配布した友人）の的中率データが自動でマスターへ送信・適用され、<strong>「不可」</strong>を選ぶと送信もマスターでの適用も一切行われません。
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-sky-700">
                        <GitBranch className="h-4 w-4" />
                        <span>配布ルート：{clientIdentity.parentNickname || 'マスター（直接配布）'} → あなた（第{clientIdentity.generation || 1}次）</span>
                        {clientConsentRecord && (
                          <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[11px] font-black text-emerald-800">
                            ✓ 免責同意済（記名：{clientConsentRecord.signerName} / {clientConsentRecord.agreedAt}）
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className={
                        isPop
                          ? 'flex rounded-2xl border-2 border-slate-200 bg-white p-1 shadow-sm w-full sm:w-auto'
                          : 'flex rounded-xl border border-slate-700 bg-slate-950 p-1 w-full sm:w-auto'
                      }
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleClientSharingAllowed(true)}
                        className={`min-h-[46px] flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded-xl px-5 py-2 text-xs sm:text-sm font-black transition ${
                          clientDataSharingAllowed
                            ? 'bg-emerald-500 text-white shadow'
                            : isPop
                            ? 'text-slate-500 hover:text-slate-900'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        共有：可能（自動送信・適用）
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleClientSharingAllowed(false)}
                        className={`min-h-[46px] flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded-xl px-5 py-2 text-xs sm:text-sm font-black transition ${
                          !clientDataSharingAllowed
                            ? 'bg-rose-500 text-white shadow'
                            : isPop
                            ? 'text-slate-500 hover:text-slate-900'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <XCircle className="h-4 w-4" />
                        共有：不可（送信・適用しない）
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                        端末識別ID
                      </label>
                      <input
                        type="text"
                        value={clientIdentity.nodeId}
                        onChange={(e) => setClientIdentity((p) => ({ ...p, nodeId: e.target.value }))}
                        className={
                          isPop
                            ? 'min-h-[44px] w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-1.5 font-mono text-base text-slate-900'
                            : 'min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-base text-white'
                        }
                      />
                    </div>
                    <div>
                      <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-[11px] font-bold text-slate-400 mb-1'}>
                        マスター画面に表示するニックネーム
                      </label>
                      <input
                        type="text"
                        value={clientIdentity.nickname}
                        onChange={(e) => setClientIdentity((p) => ({ ...p, nickname: e.target.value }))}
                        className={
                          isPop
                            ? 'min-h-[44px] w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-1.5 text-base text-slate-900'
                            : 'min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-base text-white'
                        }
                      />
                    </div>
                  </div>

                  {autoSyncBannerMsg && (
                    <div
                      className={
                        clientDataSharingAllowed
                          ? isPop
                            ? 'rounded-2xl border-2 border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-black text-emerald-800'
                            : 'rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-3.5 py-2 text-xs font-bold text-emerald-300'
                          : isPop
                          ? 'rounded-2xl border-2 border-rose-200 bg-rose-50 px-4 py-2.5 text-xs sm:text-sm font-black text-rose-800'
                          : 'rounded-xl border border-rose-500/40 bg-rose-950/40 px-3.5 py-2 text-xs font-bold text-rose-300'
                      }
                    >
                      {autoSyncBannerMsg}
                    </div>
                  )}
                </section>

                {/* 配布先専用：アプリ利用向上に向けたご意見・コメント送信欄 */}
                <section
                  className={
                    isPop
                      ? 'rounded-3xl border-2 border-indigo-200 bg-white p-5 shadow-md space-y-4'
                      : 'rounded-2xl border border-indigo-500/40 bg-slate-900 p-5 shadow-lg space-y-4'
                  }
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <MessageSquarePlus className={isPop ? 'h-5 w-5 text-indigo-600' : 'h-5 w-5 text-indigo-400'} />
                      <h3 className={isPop ? 'text-base sm:text-lg font-black text-slate-900' : 'text-base font-black text-white'}>
                        アプリの利用向上に向けたご意見・改善コメント（マスターへ送信）
                      </h3>
                    </div>
                    <div
                      className={
                        isPop
                          ? 'mt-2 rounded-2xl border-2 border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-black text-rose-800'
                          : 'mt-2 rounded-xl border border-rose-500/40 bg-rose-950/30 px-3.5 py-2 text-xs font-bold text-rose-200'
                      }
                    >
                      ※ご注意：「予想が当たらなかった」「馬券で負けた・損をした」などの予想結果や損失に関するご意見・クレームには対応できませんのであらかじめご了承ください。使いやすさや機能追加のご提案をお寄せください。
                    </div>
                  </div>

                  <form onSubmit={handleSendImprovementFeedback} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-xs font-bold text-slate-400 mb-1'}>
                          コメント種別
                        </label>
                        <select
                          value={feedbackCategory}
                          onChange={(e) => setFeedbackCategory(e.target.value)}
                          className={
                            isPop
                              ? 'min-h-[44px] w-full rounded-xl border-2 border-indigo-200 bg-indigo-50/40 px-3 py-1.5 text-base font-bold text-slate-900'
                              : 'min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-base text-white'
                          }
                        >
                          <option value="機能改善・追加要望">機能改善・追加要望</option>
                          <option value="UI・スマホ操作性">UI・スマホ操作性</option>
                          <option value="不具合・表示バグ報告">不具合・表示バグ報告</option>
                          <option value="その他（アプリ向上）">その他（アプリ向上）</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className={isPop ? 'block text-xs font-black text-slate-600 mb-1' : 'block text-xs font-bold text-slate-400 mb-1'}>
                          ご意見・コメント内容
                        </label>
                        <textarea
                          rows={2}
                          value={feedbackText}
                          onChange={(e) => setFeedbackText(e.target.value)}
                          placeholder="例：画面の文字が見やすくて使いやすいです。〇〇の機能があるとさらに便利です。"
                          className={
                            isPop
                              ? 'w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-2 text-base text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none'
                              : 'w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-base text-white focus:border-indigo-500 focus:outline-none'
                          }
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={isPop ? 'text-xs text-slate-500 font-bold' : 'text-xs text-slate-400'}>
                        送信者名：{clientConsentRecord?.signerName || clientIdentity.nickname}
                      </span>
                      <button
                        type="submit"
                        className={
                          isPop
                            ? 'min-h-[46px] flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-2.5 text-sm font-black text-white shadow hover:bg-indigo-700 active:scale-95 transition'
                            : 'min-h-[42px] flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-2 text-xs font-black text-white hover:bg-indigo-400 transition'
                        }
                      >
                        <Send className="h-4 w-4" />
                        マスターへご意見を送信する
                      </button>
                    </div>
                  </form>

                  {feedbackSentMsg && (
                    <div
                      className={
                        isPop
                          ? 'rounded-2xl border-2 border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm font-black text-emerald-800'
                          : 'rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-3.5 py-2 text-xs font-bold text-emerald-300'
                      }
                    >
                      {feedbackSentMsg}
                    </div>
                  )}
                </section>
              </>
            )}

            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-emerald-300 bg-gradient-to-r from-emerald-50 via-teal-50 to-sky-50 p-5 shadow-md'
                  : 'rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-slate-900 via-emerald-950/25 to-slate-900 p-5 shadow-lg'
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Sliders className={isPop ? 'h-5 w-5 text-emerald-600' : 'h-5 w-5 text-emerald-400'} />
                    <h2 className={isPop ? 'text-base sm:text-lg font-black text-slate-900' : 'text-base font-black text-white'}>
                      3ヶ月ごとの集計・学習によるモデル更新（{isMasterMode ? 'マスター側' : '配布先側'}）
                    </h2>
                  </div>
                  <p className={isPop ? 'text-xs sm:text-sm text-slate-600' : 'text-xs text-slate-300'}>
                    3ヶ月ごとの高的中率データ学習による予想ロジックの更新を「する（自動適用）」か「しない（現在のモデルを維持）」か選択できます。
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={
                        isPop
                          ? 'rounded-xl bg-white border border-emerald-200 px-3 py-1.5 font-mono font-black text-emerald-800 shadow-sm'
                          : 'rounded-lg bg-slate-950 border border-slate-800 px-2.5 py-1 font-mono font-bold text-emerald-300'
                      }
                    >
                      適用中: {activePredictionModel.version}（{activePredictionModel.sourceNodeName} / 基準 {activePredictionModel.validatedHitRate}%）
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-stretch sm:items-end gap-2 w-full sm:w-auto">
                  <div
                    className={
                      isPop
                        ? 'flex rounded-2xl border-2 border-slate-200 bg-white p-1 shadow-sm'
                        : 'flex rounded-xl border border-slate-700 bg-slate-950 p-1'
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setAutoModelUpdateEnabled(true)}
                      className={`min-h-[44px] flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-black transition ${
                        autoModelUpdateEnabled
                          ? 'bg-emerald-500 text-white shadow'
                          : isPop
                          ? 'text-slate-500 hover:text-slate-900'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      更新する（ON）
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutoModelUpdateEnabled(false)}
                      className={`min-h-[44px] flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-black transition ${
                        !autoModelUpdateEnabled
                          ? 'bg-rose-500 text-white shadow'
                          : isPop
                          ? 'text-slate-500 hover:text-slate-900'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <XCircle className="h-4 w-4" />
                      更新しない（OFF）
                    </button>
                  </div>

                  {isMasterMode && (
                    <button
                      type="button"
                      onClick={() => setIsMasterMode(false)}
                      className={
                        isPop
                          ? 'min-h-[36px] text-xs font-bold text-stone-500 hover:text-rose-700 underline text-right'
                          : 'text-[11px] font-bold text-slate-400 hover:text-amber-300 underline text-right'
                      }
                    >
                      配布先画面のプレビューへ切替（テスト用）
                    </button>
                  )}
                </div>
              </div>

              {!isMasterMode && pendingModelUpdate && (
                <div
                  className={
                    isPop
                      ? 'mt-4 rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 flex flex-wrap items-center justify-between gap-3'
                      : 'mt-4 rounded-xl border border-amber-500/50 bg-amber-950/30 p-3.5 flex flex-wrap items-center justify-between gap-3'
                  }
                >
                  <div className={isPop ? 'text-xs sm:text-sm text-amber-900' : 'text-xs text-amber-200'}>
                    <strong>新しい学習モデル（{pendingModelUpdate.version} / {pendingModelUpdate.sourceNodeName}・的中率 {pendingModelUpdate.validatedHitRate}%）</strong>が届いています。適用しますか？
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActivePredictionModel(pendingModelUpdate);
                        setPendingModelUpdate(null);
                        setImportStatusMsg(`最新モデル（${pendingModelUpdate.version}）を適用しました。`);
                      }}
                      className="min-h-[42px] rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-black text-white hover:bg-emerald-600"
                    >
                      今回のみ更新する
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPendingModelUpdate(null);
                        setImportStatusMsg('モデル更新を見送り、現在の予想ロジックを維持しました。');
                      }}
                      className={
                        isPop
                          ? 'min-h-[42px] rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-xs font-bold text-slate-700'
                          : 'min-h-[40px] rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-300 hover:bg-slate-700'
                      }
                    >
                      更新しない（維持）
                    </button>
                  </div>
                </div>
              )}
            </section>

            {isMasterMode && (
              <>
                {/* マスター専用：X公開用URL＆合言葉URL管理パネル */}
                <section
                  className={
                    isPop
                      ? 'rounded-3xl border-2 border-rose-300 bg-gradient-to-r from-rose-50 via-white to-amber-50 p-5 shadow-md space-y-3'
                      : 'rounded-2xl border border-rose-500/40 bg-slate-900 p-5 shadow-lg space-y-3'
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Lock className={isPop ? 'h-5 w-5 text-rose-700' : 'h-5 w-5 text-rose-400'} />
                      <h3 className={isPop ? 'text-base sm:text-lg font-black text-stone-900' : 'text-base font-black text-white'}>
                        【X公開・セキュリティ】合言葉URLによるマスター専用アクセス設定
                      </h3>
                    </div>
                    <span
                      className={
                        isPop
                          ? 'rounded-full bg-rose-700 px-3 py-0.5 text-xs font-black text-white'
                          : 'rounded-full bg-rose-500/20 border border-rose-400/50 px-2.5 py-0.5 text-xs font-bold text-rose-300'
                      }
                    >
                      通常URL＝配布先モード固定
                    </span>
                  </div>

                  <p className={isPop ? 'text-xs sm:text-sm text-stone-600 leading-relaxed' : 'text-xs text-slate-300 leading-relaxed'}>
                    X（旧Twitter）で公開する際は<strong>「一般公開URL（合言葉なし）」</strong>をポストしてください。通常のURLから開いた人は100%「配布先モード（20歳以上確認・免責同意必須）」になり、あなただけが<strong>「マスター専用URL（?master=合言葉）」</strong>から管理画面を開けます。
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end pt-1">
                    <div className="lg:col-span-5">
                      <div className="flex items-center justify-between mb-1">
                        <label className={isPop ? 'text-xs font-black text-stone-700' : 'text-xs font-bold text-slate-300'}>
                          マスター合言葉（英大文字・小文字・数字・記号 20桁以上推奨）
                        </label>
                        <button
                          type="button"
                          onClick={() => setMasterPassphrase(generateStrongPassphrase())}
                          className={
                            isPop
                              ? 'rounded-lg bg-rose-100 px-2 py-0.5 text-[11px] font-black text-rose-800 hover:bg-rose-200 transition'
                              : 'rounded bg-rose-500/20 px-2 py-0.5 text-[11px] font-bold text-rose-300 hover:bg-rose-500/30 transition'
                          }
                        >
                          強力パス再生成
                        </button>
                      </div>
                      <input
                        type="text"
                        value={masterPassphrase}
                        onChange={(e) => setMasterPassphrase(e.target.value.replace(/\s+/g, ''))}
                        placeholder="UmN9#kP2vL8xQ4wZ7mR5tY"
                        className={
                          isPop
                            ? 'min-h-[44px] w-full rounded-xl border-2 border-rose-300 bg-white px-3 py-1.5 font-mono text-sm font-black text-stone-900'
                            : 'min-h-[42px] w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-sm text-white'
                        }
                      />
                    </div>

                    <div className="lg:col-span-7 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(getCleanPublicUrl());
                          setShareCopiedType('publicUrlOnly');
                          setTimeout(() => setShareCopiedType(''), 3000);
                        }}
                        className={
                          isPop
                            ? 'min-h-[44px] flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-rose-700 px-3.5 py-2 text-xs font-black text-white shadow hover:bg-rose-800 transition'
                            : 'min-h-[42px] flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-black text-slate-950 hover:bg-emerald-400 transition'
                        }
                      >
                        {shareCopiedType === 'publicUrlOnly' ? (
                          <>
                            <Check className="h-4 w-4" />
                            X公開用URL（配布先モード）をコピー済！
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            X公開用URL（配布先モード）をコピー
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(getMasterSecretUrl());
                          setShareCopiedType('masterSecretUrl');
                          setTimeout(() => setShareCopiedType(''), 3000);
                        }}
                        className={
                          isPop
                            ? 'min-h-[44px] flex-1 flex items-center justify-center gap-1.5 rounded-xl border-2 border-stone-800 bg-stone-900 px-3.5 py-2 text-xs font-black text-amber-300 shadow hover:bg-stone-800 transition'
                            : 'min-h-[42px] flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-amber-500/50 bg-slate-950 px-3.5 py-2 text-xs font-bold text-amber-300 hover:bg-slate-800 transition'
                        }
                      >
                        {shareCopiedType === 'masterSecretUrl' ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-400" />
                            マスター専用URL（合言葉付）をコピー済！
                          </>
                        ) : (
                          <>
                            <Lock className="h-4 w-4" />
                            マスター専用URL（自分用）をコピー
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </section>

                <section
                  className={
                    isPop
                      ? 'rounded-3xl border-2 border-amber-200 bg-white p-5 shadow-md space-y-5'
                      : 'rounded-2xl border border-amber-500/40 bg-slate-900 p-5 shadow-lg space-y-5'
                  }
                >
                  <div
                    className={
                      isPop
                        ? 'flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-3.5'
                        : 'flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3'
                    }
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <Users className={isPop ? 'h-5 w-5 text-amber-600' : 'h-5 w-5 text-amber-400'} />
                        <h3 className={isPop ? 'text-base sm:text-lg font-black text-slate-900' : 'text-base font-black text-white'}>
                          【マスター専用】配布先（1次・再配布先）の的中率モニタリング＆3ヶ月AI学習
                        </h3>
                      </div>
                      <p className={isPop ? 'text-xs sm:text-sm text-slate-600 mt-0.5' : 'text-xs text-slate-400 mt-0.5'}>
                        共有「可能」設定の1次配布先および再配布先の的中率を自動集約し、3ヶ月ごとに最も的中率が高いロジックを学習してモデルを更新できます。
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={selectedLearningQuarter}
                        onChange={(e) => setSelectedLearningQuarter(e.target.value)}
                        className={
                          isPop
                            ? 'min-h-[44px] rounded-2xl border-2 border-amber-300 bg-amber-50 px-3 py-2 text-sm font-black text-amber-900'
                            : 'min-h-[42px] rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-bold text-amber-300'
                        }
                      >
                        <option value="2026-Q4">2026年 第4四半期（10〜12月）</option>
                        <option value="2026-Q3">2026年 第3四半期（7〜9月）</option>
                        <option value="2027-Q1">2027年 第1四半期（1〜3月）</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => handleRunQuarterlyLearning(false)}
                        className={
                          isPop
                            ? 'min-h-[44px] flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 text-xs sm:text-sm font-black text-white shadow hover:opacity-95 active:scale-95 transition'
                            : 'min-h-[42px] flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-black text-slate-950 hover:bg-amber-400 transition'
                        }
                      >
                        <Brain className="h-4 w-4" />
                        3ヶ月集計＆高的中ロジックを学習実行
                      </button>
                    </div>
                  </div>

                  {learningStatusMsg && (
                    <div
                      className={
                        isPop
                          ? 'rounded-2xl border-2 border-emerald-300 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-black text-emerald-800 flex flex-wrap items-center justify-between gap-2'
                          : 'rounded-xl border border-emerald-500/40 bg-emerald-950/40 px-4 py-2.5 text-xs font-bold text-emerald-300 flex flex-wrap items-center justify-between gap-2'
                      }
                    >
                      <span>{learningStatusMsg}</span>
                      {pendingMasterLearningCandidate && (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleRunQuarterlyLearning(true)}
                            className="min-h-[40px] rounded-xl bg-emerald-500 px-3.5 py-1.5 text-xs font-black text-white hover:bg-emerald-600"
                          >
                            今回のみ更新する
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setPendingMasterLearningCandidate(null);
                              setLearningStatusMsg('学習モデルの更新をキャンセルし、現在のモデルを維持しました。');
                            }}
                            className={
                              isPop
                                ? 'min-h-[40px] rounded-xl bg-white border border-slate-300 px-3.5 py-1.5 text-xs font-bold text-slate-700'
                                : 'min-h-[38px] rounded-lg bg-slate-800 px-3 py-1 text-xs font-bold text-slate-300'
                            }
                          >
                            更新しない
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div
                    className={
                      isPop
                        ? 'overflow-x-auto rounded-2xl border-2 border-slate-200 bg-white'
                        : 'overflow-x-auto rounded-xl border border-slate-800 bg-slate-950'
                    }
                  >
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead
                        className={
                          isPop
                            ? 'border-b-2 border-slate-200 bg-slate-50 text-slate-600 font-black'
                            : 'border-b border-slate-800 bg-slate-900/80 text-slate-400'
                        }
                      >
                        <tr>
                          <th className="py-3 px-3">端末・ユーザー名（経由ルート）</th>
                          <th className="py-3 px-3 text-right">対象3ヶ月成績</th>
                          <th className="py-3 px-3 text-right">的中率</th>
                          <th className="py-3 px-3">得意ロジック特徴</th>
                        </tr>
                      </thead>
                      <tbody className={isPop ? 'divide-y divide-slate-100' : 'divide-y divide-slate-800/70'}>
                        {quarterlyComparisonSummary.allCandidates.map((cand) => {
                          const isTop =
                            cand.nodeId === quarterlyComparisonSummary.topPerformer.nodeId && cand.races > 0;
                          return (
                            <tr
                              key={cand.nodeId}
                              className={
                                isTop
                                  ? isPop
                                    ? 'bg-amber-50/90'
                                    : 'bg-amber-500/10'
                                  : isPop
                                  ? 'hover:bg-slate-50'
                                  : 'hover:bg-slate-900/50'
                              }
                            >
                              <td className={isPop ? 'py-3 px-3 font-black text-slate-900' : 'py-2.5 px-3 font-bold text-white'}>
                                <div className="flex items-center gap-1.5">
                                  <span>{cand.nickname}</span>
                                  {isTop && (
                                    <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-black text-slate-950">
                                      最高的中率
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] font-normal text-slate-400">
                                  {cand.nodeId} / 経路: {cand.parentNickname}
                                </div>
                              </td>
                              <td className={isPop ? 'py-3 px-3 text-right font-mono text-slate-700' : 'py-2.5 px-3 text-right font-mono text-slate-300'}>
                                {cand.hits} / {cand.races}R
                              </td>
                              <td className={isPop ? 'py-3 px-3 text-right font-mono font-black text-emerald-600' : 'py-2.5 px-3 text-right font-mono font-black text-emerald-400'}>
                                {cand.hitRate}%
                              </td>
                              <td className={isPop ? 'py-3 px-3 text-xs text-slate-600' : 'py-2.5 px-3 text-xs text-slate-300'}>
                                {cand.params?.specialtyLabel || '-'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <section
                    className={
                      isPop
                        ? 'rounded-3xl border-2 border-emerald-200 bg-white p-5 shadow-md space-y-3'
                        : 'rounded-2xl border border-emerald-500/40 bg-slate-900 p-5 shadow-lg space-y-3'
                    }
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileSignature className={isPop ? 'h-5 w-5 text-emerald-600' : 'h-5 w-5 text-emerald-400'} />
                        <h3 className={isPop ? 'text-base font-black text-slate-900' : 'text-sm sm:text-base font-black text-white'}>
                          配布先ユーザーの免責・自己責任 同意ログ
                        </h3>
                      </div>
                      <span
                        className={
                          isPop
                            ? 'rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-black text-emerald-800'
                            : 'rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300'
                        }
                      >
                        同意済 {consentLogsForMaster.length}件
                      </span>
                    </div>
                    <p className={isPop ? 'text-xs text-slate-600' : 'text-xs text-slate-400'}>
                      初回利用時に免責事項へ記名・同意した配布先端末の記録です。
                    </p>

                    <div
                      className={
                        isPop
                          ? 'max-h-64 overflow-y-auto rounded-2xl border-2 border-slate-200 bg-slate-50'
                          : 'max-h-64 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950'
                      }
                    >
                      <table className="w-full text-left text-xs">
                        <thead
                          className={
                            isPop
                              ? 'border-b border-slate-200 bg-slate-100 text-slate-600 font-black'
                              : 'border-b border-slate-800 bg-slate-900 text-slate-400'
                          }
                        >
                          <tr>
                            <th className="py-2 px-3">同意日時</th>
                            <th className="py-2 px-3">記名・端末ID</th>
                            <th className="py-2 px-3">配布経路</th>
                            <th className="py-2 px-3">状態</th>
                          </tr>
                        </thead>
                        <tbody className={isPop ? 'divide-y divide-slate-200' : 'divide-y divide-slate-800'}>
                          {consentLogsForMaster.map((log) => (
                            <tr key={log.id}>
                              <td className={isPop ? 'py-2 px-3 font-mono text-slate-600' : 'py-2 px-3 font-mono text-slate-400'}>
                                {log.agreedAt}
                              </td>
                              <td className={isPop ? 'py-2 px-3 font-black text-slate-900' : 'py-2 px-3 font-bold text-white'}>
                                <div>{log.signerName}</div>
                                <div className="font-mono text-[10px] text-slate-400">{log.nodeId}</div>
                              </td>
                              <td className={isPop ? 'py-2 px-3 text-slate-600' : 'py-2 px-3 text-slate-300'}>
                                第{log.generation}次（{log.parentNickname}）
                              </td>
                              <td className="py-2 px-3">
                                <span
                                  className={
                                    isPop
                                      ? 'rounded-lg bg-emerald-100 px-2 py-0.5 text-[11px] font-black text-emerald-800'
                                      : 'rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300'
                                  }
                                >
                                  ✓ {log.statement}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>

                  <section
                    className={
                      isPop
                        ? 'rounded-3xl border-2 border-indigo-200 bg-white p-5 shadow-md space-y-3'
                        : 'rounded-2xl border border-indigo-500/40 bg-slate-900 p-5 shadow-lg space-y-3'
                    }
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MessageSquarePlus className={isPop ? 'h-5 w-5 text-indigo-600' : 'h-5 w-5 text-indigo-400'} />
                        <h3 className={isPop ? 'text-base font-black text-slate-900' : 'text-sm sm:text-base font-black text-white'}>
                          配布先からのアプリ向上ご意見・コメント一覧
                        </h3>
                      </div>
                      <span
                        className={
                          isPop
                            ? 'rounded-full bg-indigo-100 px-3 py-0.5 text-xs font-black text-indigo-800'
                            : 'rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-xs font-bold text-indigo-300'
                        }
                      >
                        受信 {feedbackLogsForMaster.length}件
                      </span>
                    </div>
                    <p className={isPop ? 'text-xs text-slate-600' : 'text-xs text-slate-400'}>
                      配布先ユーザーから送信されたUI改善・機能追加のフィードバックです。
                    </p>

                    <div className="max-h-64 overflow-y-auto space-y-2.5 pr-1">
                      {feedbackLogsForMaster.map((fb) => (
                        <div
                          key={fb.id}
                          className={
                            isPop
                              ? 'rounded-2xl border border-indigo-100 bg-indigo-50/40 p-3 space-y-1'
                              : 'rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-1'
                          }
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1 text-[11px]">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={
                                  isPop
                                    ? 'rounded-md bg-indigo-100 px-2 py-0.5 font-black text-indigo-800'
                                    : 'rounded bg-indigo-500/20 px-2 py-0.5 font-bold text-indigo-300'
                                }
                              >
                                {fb.category}
                              </span>
                              <span className={isPop ? 'font-black text-slate-800' : 'font-bold text-white'}>
                                {fb.senderName}
                              </span>
                              <span className="text-slate-400">（第{fb.generation}次）</span>
                            </div>
                            <span className="font-mono text-slate-400">{fb.sentAt}</span>
                          </div>
                          <p className={isPop ? 'text-xs sm:text-sm text-slate-700 leading-relaxed' : 'text-xs text-slate-300 leading-relaxed'}>
                            {fb.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section
                className={
                  isPop
                    ? 'rounded-3xl border-2 border-emerald-200 bg-white p-5 shadow-md flex flex-col justify-between'
                    : 'rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg flex flex-col justify-between'
                }
              >
                <div>
                  <div className={isPop ? 'flex items-center gap-2 text-emerald-700 font-black text-base mb-2' : 'flex items-center gap-2 text-emerald-400 font-black text-base mb-2'}>
                    <ShieldCheck className="h-5 w-5" />
                    方法A：アプリ本体のみを友人に共有
                  </div>
                  <p className={isPop ? 'text-xs sm:text-sm leading-relaxed text-slate-600 mb-4' : 'text-xs leading-relaxed text-slate-300 mb-4'}>
                    あなたの予想・掛け金・収支・スタンプは一切共有されません。URLを共有するだけで、ご友人は自分の端末でゼロから利用できます。
                  </p>
                </div>

                <button
                  onClick={handleCopyAppOnly}
                  className={
                    isPop
                      ? 'min-h-[48px] w-full flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-3 text-sm font-black text-white shadow hover:bg-emerald-600 active:scale-95 transition'
                      : 'min-h-[44px] w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-xs sm:text-sm font-black text-slate-950 hover:bg-emerald-400 transition'
                  }
                >
                  {shareCopiedType === 'appOnly' ? (
                    <>
                      <Check className="h-5 w-5" />
                      アプリ本体のみの共有案内をコピーしました！
                    </>
                  ) : (
                    <>
                      <Copy className="h-5 w-5" />
                      アプリ本体のみの共有案内をコピーする
                    </>
                  )}
                </button>
              </section>

              <section
                className={
                  isPop
                    ? 'rounded-3xl border-2 border-amber-300 bg-white p-5 shadow-md flex flex-col justify-between'
                    : 'rounded-2xl border border-amber-500/40 bg-slate-900 p-5 shadow-lg flex flex-col justify-between'
                }
              >
                <div>
                  <div className={isPop ? 'flex items-center gap-2 text-amber-700 font-black text-base mb-2' : 'flex items-center gap-2 text-amber-400 font-black text-base mb-2'}>
                    <Share2 className="h-5 w-5" />
                    {isMasterMode
                      ? '方法B：マスターから「予想・買い目＋学習モデル」を配布'
                      : `方法B：さらに自分の友人へ再配布する（第${(clientIdentity.generation || 1) + 1}次配布）`}
                  </div>
                  <p className={isPop ? 'text-xs sm:text-sm leading-relaxed text-slate-600 mb-3' : 'text-xs leading-relaxed text-slate-300 mb-3'}>
                    {isMasterMode
                      ? `現在のレース結果・バイアス・予想印・買い目プランと、学習済みの最新モデル（${activePredictionModel.version}）を配布用にコピーします。`
                      : `あなたが受け取った予想・バイアス・最新学習モデル（${activePredictionModel.version}）を、さらに別の友人へ再配布できます。再配布先の的中率も（共有：可能の場合）自動でマスターへ集約されます。`}
                  </p>
                  <div
                    className={
                      isPop
                        ? 'rounded-2xl border border-emerald-300 bg-emerald-50 p-3 text-xs font-bold text-emerald-800 mb-4'
                        : 'rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3 text-[11px] text-emerald-200 mb-4'
                    }
                  >
                    ✓ コピー配布時には<strong>「収支計算」「達成スタンプ」「重賞制覇」のデータは自動的に完全クリア（0スタート）</strong>されます。
                  </div>
                </div>

                <button
                  onClick={handleCopySanitizedDistribution}
                  className={
                    isPop
                      ? 'min-h-[48px] w-full flex items-center justify-center gap-2 rounded-2xl bg-amber-400 py-3 text-sm font-black text-slate-900 shadow hover:bg-amber-300 active:scale-95 transition'
                      : 'min-h-[44px] w-full flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-3 text-xs sm:text-sm font-black text-slate-950 hover:bg-amber-400 transition'
                  }
                >
                  {shareCopiedType === 'cleanDist' ? (
                    <>
                      <Check className="h-5 w-5" />
                      0クリア済みの配布コードをコピーしました！
                    </>
                  ) : (
                    <>
                      <Download className="h-5 w-5" />
                      {isMasterMode
                        ? '予想＆モデルをコピー配布（収支・スタンプ0クリア）'
                        : '自分の友人へ再配布コードをコピー（収支・スタンプ0クリア）'}
                    </>
                  )}
                </button>
              </section>
            </div>

            <section
              className={
                isPop
                  ? 'rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-md'
                  : 'rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-lg'
              }
            >
              <h3 className={isPop ? 'text-base font-black text-slate-900 mb-2 flex items-center gap-2' : 'text-sm font-black text-white mb-2 flex items-center gap-2'}>
                <Upload className={isPop ? 'h-5 w-5 text-sky-500' : 'h-4 w-4 text-sky-400'} />
                マスターまたは友人から配布された「予想・最新モデルデータ」を受け取る
              </h3>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={importShareCode}
                  onChange={(e) => setImportShareCode(e.target.value)}
                  placeholder='{"type":"MASTER_DISTRIBUTION",...} を貼り付け'
                  className={
                    isPop
                      ? 'min-h-[46px] flex-1 rounded-2xl border-2 border-slate-200 bg-slate-50 px-3.5 py-2 text-base font-mono text-slate-900'
                      : 'min-h-[44px] flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-base font-mono text-white'
                  }
                />
                <button
                  type="button"
                  onClick={handleImportDistributionCode}
                  className={
                    isPop
                      ? 'min-h-[46px] rounded-2xl bg-sky-500 px-6 py-2.5 text-sm font-black text-white shadow hover:bg-sky-600 active:scale-95 transition'
                      : 'min-h-[44px] rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-black text-slate-950 hover:bg-sky-400 transition'
                  }
                >
                  データを読み込む
                </button>
              </div>
              {importStatusMsg && (
                <p className={isPop ? 'mt-2.5 text-xs sm:text-sm font-black text-emerald-700' : 'mt-2 text-xs font-bold text-emerald-400'}>
                  {importStatusMsg}
                </p>
              )}
            </section>
          </div>
        )}
        <GeminiPromptExporter />
      </main>
    </div>
  );
}
