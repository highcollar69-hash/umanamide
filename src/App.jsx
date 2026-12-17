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
// 安全なストレージ＆クリップボード操作ユーティリティ
// ============================================================================

const safeStorage = {
  getItem(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // ストレージ制限時は無視
    }
  },
  removeItem(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ストレージ制限時は無視
    }
  }
};

async function copyTextSafe(text) {
  if (!text) return false;
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // フォールバックへ
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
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
  { id: 'cal-5', date: '2026-12
