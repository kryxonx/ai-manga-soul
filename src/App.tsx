import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import {
  QUESTIONS, CHARACTERS, CHAR_VISUALS, DEFAULT_VISUAL,
} from './data/generated'
import type {
  Dimension, Pole, Stage, DramaCharacter, CharVisual, ScoreResult,
} from './data/generated'

/* ============================================================
 * 四、计分逻辑（平局取 E / S / T / J）
 * ========================================================== */
const DIM_META: Record<Dimension, { first: Pole; second: Pole }> = {
  EI: { first: 'E', second: 'I' },
  SN: { first: 'S', second: 'N' },
  TF: { first: 'T', second: 'F' },
  JP: { first: 'J', second: 'P' },
}
const DIMS: Dimension[] = ['EI', 'SN', 'TF', 'JP']

function calculateScore(answers: number[]): ScoreResult {
  const count: Record<Dimension, [number, number]> = {
    EI: [0, 0], SN: [0, 0], TF: [0, 0], JP: [0, 0],
  }
  answers.forEach((choice, i) => {
    const q = QUESTIONS[i]
    const opt = q?.options[choice]
    if (!q || !opt) return
    const meta = DIM_META[q.dimension]
    if (opt.pole === meta.first) count[q.dimension][0] += 1
    else if (opt.pole === meta.second) count[q.dimension][1] += 1
  })
  const scores = {} as ScoreResult['scores']
  let type = ''
  DIMS.forEach((dim) => {
    const [a, b] = count[dim]
    const winner = a >= b ? DIM_META[dim].first : DIM_META[dim].second
    scores[dim] = { positive: a, negative: b, winner }
    type += winner
  })
  return { type, scores }
}

const clamp = (n: number) => Math.max(58, Math.min(98, n))

function getAttributes(score: ScoreResult) {
  const { scores } = score
  return [
    { name: '战斗力', value: clamp(66 + (scores.TF.positive - scores.TF.negative) * 4 + (scores.EI.positive - scores.EI.negative) * 2), icon: '⚔️' },
    { name: '智力', value: clamp(70 + (scores.SN.positive - scores.SN.negative) * 4), icon: '📘' },
    { name: '魅力', value: clamp(68 + (scores.EI.positive - scores.EI.negative) * 4 + (scores.TF.negative - scores.TF.positive) * 2), icon: '✨' },
    { name: '幸运', value: clamp(64 + (scores.JP.positive - scores.JP.negative) * 4 + (scores.SN.negative - scores.SN.positive) * 2), icon: '🍀' },
  ]
}

/* ============================================================
 * 五、共用视觉零件
 * ========================================================== */
function HeroSilhouette({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 320" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="heroHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b2b3a" />
          <stop offset="100%" stopColor="#4a3a72" />
        </linearGradient>
      </defs>
      <path d="M120 32C58 32 44 92 50 168L38 268C36 284 58 296 78 282L92 196H148L162 282C182 296 204 284 202 268L190 168C196 92 182 32 120 32Z" fill="url(#heroHair)" />
      <path d="M62 214Q120 186 178 214L214 320H26Z" fill="#2b2b3a" />
      <ellipse cx="120" cy="112" rx="47" ry="54" fill="#fff1e6" stroke="#2b2b3a" strokeWidth="3" />
      <path d="M73 104Q68 50 120 46Q172 50 167 104Q152 82 140 96Q120 72 100 96Q88 82 73 104Z" fill="url(#heroHair)" />
      <ellipse cx="102" cy="120" rx="8" ry="11" fill="#2b2b3a" />
      <ellipse cx="138" cy="120" rx="8" ry="11" fill="#2b2b3a" />
      <circle cx="105" cy="116" r="3" fill="#fff" />
      <circle cx="141" cy="116" r="3" fill="#fff" />
      <path d="M113 144Q120 150 127 144" stroke="#2b2b3a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="90" cy="134" rx="8" ry="4" fill="#ff9eb5" opacity=".55" />
      <ellipse cx="150" cy="134" rx="8" ry="4" fill="#ff9eb5" opacity=".55" />
    </svg>
  )
}

/* 按角色人设参数绘制的卡通形象：发型 / 发色 / 表情 / 服装 / 配饰各不同 */
function CharacterAvatar({ v, className = '' }: { v: CharVisual; className?: string }) {
  const backHair: Record<CharVisual['hair'], ReactNode> = {
    long: <path d="M100 32 C56 32 48 70 50 114 L44 182 Q66 194 84 178 L88 112 L112 112 L116 178 Q134 194 156 182 L150 114 C152 70 144 32 100 32 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    wavy: <path d="M100 32 C56 32 46 72 50 116 Q40 138 52 158 Q44 178 60 188 Q74 196 86 180 L90 112 L110 112 L114 180 Q126 196 140 188 Q156 178 148 158 Q160 138 150 116 C154 72 144 32 100 32 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    bob: <path d="M100 34 C60 34 52 68 54 106 L52 136 Q70 144 88 134 L90 104 L110 104 L112 134 Q130 144 148 136 L146 106 C148 68 140 34 100 34 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    short: <path d="M100 36 C62 36 54 68 56 102 L54 122 Q72 130 86 120 L88 96 L112 96 L114 120 Q128 130 146 122 L144 102 C146 68 138 36 100 36 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    messy: <path d="M100 36 C62 36 52 70 56 104 L54 124 Q72 132 86 122 L88 96 L112 96 L114 122 Q128 132 146 124 L144 104 C148 70 138 36 100 36 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    spiky: <path d="M100 36 C64 36 56 70 58 104 L56 122 Q74 130 88 120 L90 96 L110 96 L112 120 Q126 130 144 122 L142 104 C144 70 136 36 100 36 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    ponytail: <path d="M100 36 C62 36 54 68 56 104 L54 124 Q72 132 86 122 L88 96 L112 96 L114 122 Q128 132 146 124 L144 104 C146 68 138 36 100 36 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    twin: <path d="M100 36 C62 36 54 68 56 104 L54 124 Q72 132 86 122 L88 96 L112 96 L114 122 Q128 132 146 124 L144 104 C146 68 138 36 100 36 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    buzz: <path d="M100 40 C68 40 60 68 62 96 L62 88 Q80 74 100 76 Q120 74 138 88 L138 96 C140 68 132 40 100 40 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
    topknot: <path d="M100 38 C62 38 54 70 56 104 L54 124 Q72 132 86 122 L88 96 L112 96 L114 122 Q128 132 146 124 L144 104 C146 70 138 38 100 38 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />,
  }

  const bangPath =
    v.hair === 'buzz'
      ? 'M64 84 Q74 62 100 60 Q126 62 136 84 Q116 74 100 78 Q84 74 64 84 Z'
      : v.hair === 'spiky'
        ? 'M58 92 L64 68 L76 80 L82 54 L94 76 L100 48 L108 76 L120 54 L126 80 L138 68 L142 92 Q124 74 100 82 Q76 74 58 92 Z'
        : v.hair === 'messy'
          ? 'M60 90 Q62 54 84 58 Q92 44 106 56 Q128 46 138 90 Q122 70 110 84 Q98 66 86 86 Q74 74 60 90 Z'
          : v.gender === 'male'
            ? 'M62 90 Q68 54 100 50 Q132 54 138 90 Q120 74 100 80 Q80 74 62 90 Z'
            : 'M62 92 Q64 52 100 48 Q136 52 138 92 Q124 72 112 84 Q100 66 88 84 Q76 72 62 92 Z'

  return (
    <svg viewBox="0 0 200 210" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* 身体与衣领 */}
      <path d="M44 210 Q46 158 100 150 Q154 158 156 210 Z" fill={v.outfit} stroke="#2b2b3a" strokeWidth="3" strokeLinejoin="round" />
      <path d="M82 152 L100 174 L118 152" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M92 162 L100 174 L108 162 Z" fill={v.accent} stroke="#2b2b3a" strokeWidth="1.5" />

      {/* 后发与马尾 / 双马尾 */}
      {backHair[v.hair]}
      {v.hair === 'ponytail' && <path d="M136 74 Q168 88 162 132 Q158 152 144 148 Q154 120 140 94 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />}
      {v.hair === 'twin' && (
        <>
          <path d="M60 74 Q32 90 38 134 Q42 154 56 148 Q46 120 62 94 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M140 74 Q168 90 162 134 Q158 154 144 148 Q154 120 138 94 Z" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />
        </>
      )}

      {/* 脸与耳朵 */}
      <ellipse cx="100" cy="94" rx="38" ry="43" fill={v.skin} stroke="#2b2b3a" strokeWidth="2.5" />
      <ellipse cx="63" cy="98" rx="6" ry="9" fill={v.skin} stroke="#2b2b3a" strokeWidth="2" />
      <ellipse cx="137" cy="98" rx="6" ry="9" fill={v.skin} stroke="#2b2b3a" strokeWidth="2" />
      {v.hair === 'topknot' && <circle cx="100" cy="30" r="16" fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" />}

      {/* 刘海 */}
      <path d={bangPath} fill={v.hairColor} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />

      {/* 眉毛 */}
      {v.expression === 'serious' || v.expression === 'flat' ? (
        <>
          <path d="M76 86 L93 90" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M124 86 L107 90" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M77 88 Q85 84 93 88" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M107 88 Q115 84 123 88" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {/* 眼睛 */}
      <ellipse cx="85" cy="100" rx="6" ry="8" fill={v.eyeColor} stroke="#2b2b3a" strokeWidth="2" />
      {v.expression !== 'wink' && <ellipse cx="115" cy="100" rx="6" ry="8" fill={v.eyeColor} stroke="#2b2b3a" strokeWidth="2" />}
      {v.expression === 'wink' ? (
        <path d="M109 100 Q116 93 123 100" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <>
          <circle cx="87" cy="97" r="2" fill="#fff" />
          <circle cx="117" cy="97" r="2" fill="#fff" />
        </>
      )}

      {/* 腮红 */}
      {(v.gender === 'female' || v.expression === 'cheer') && (
        <>
          <ellipse cx="74" cy="110" rx="7" ry="3.5" fill="#ff7a99" opacity=".45" />
          <ellipse cx="126" cy="110" rx="7" ry="3.5" fill="#ff7a99" opacity=".45" />
        </>
      )}

      {/* 嘴 */}
      {v.expression === 'cheer' ? (
        <path d="M88 116 Q100 132 112 116 Z" fill="#2b2b3a" />
      ) : v.expression === 'smile' || v.expression === 'wink' ? (
        <path d="M90 116 Q100 124 110 116" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
      ) : v.expression === 'serious' ? (
        <path d="M92 118 L108 118" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <path d="M95 118 Q100 121 105 118" fill="none" stroke="#2b2b3a" strokeWidth="2.5" strokeLinecap="round" />
      )}

      {/* 配饰 */}
      {v.accessory === 'glasses' && (
        <g fill="none" stroke="#2b2b3a" strokeWidth="2.5">
          <rect x="70" y="93" width="26" height="18" rx="5" />
          <rect x="104" y="93" width="26" height="18" rx="5" />
          <path d="M96 100 L104 100" />
        </g>
      )}
      {v.accessory === 'headband' && <path d="M62 80 Q100 60 138 80" fill="none" stroke={v.accent} strokeWidth="7" strokeLinecap="round" />}
      {v.accessory === 'headphones' && (
        <>
          <path d="M58 100 Q58 56 100 56 Q142 56 142 100" fill="none" stroke="#2b2b3a" strokeWidth="6" />
          <rect x="50" y="94" width="16" height="26" rx="5" fill={v.accent} stroke="#2b2b3a" strokeWidth="2.5" />
          <rect x="134" y="94" width="16" height="26" rx="5" fill={v.accent} stroke="#2b2b3a" strokeWidth="2.5" />
        </>
      )}
      {v.accessory === 'scar' && <path d="M120 110 L132 122" stroke="#e8438a" strokeWidth="2.5" strokeLinecap="round" />}
      {v.accessory === 'hairpin' && (
        <>
          <circle cx="130" cy="72" r="6" fill={v.accent} stroke="#2b2b3a" strokeWidth="2" />
          <circle cx="130" cy="72" r="2" fill="#fff" />
        </>
      )}
      {v.accessory === 'cap' && (
        <>
          <path d="M58 84 Q100 48 142 84 Z" fill={v.accent} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M56 84 Q100 94 144 84 L150 94 Q100 104 50 94 Z" fill={v.accent} stroke="#2b2b3a" strokeWidth="2.5" strokeLinejoin="round" />
        </>
      )}
    </svg>
  )
}

function Sparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <span className="twinkle absolute left-[8%] top-[16%] font-comic text-3xl text-white">✦</span>
      <span className="twinkle absolute right-[12%] top-[24%] font-comic text-2xl text-gold" style={{ animationDelay: '.5s' }}>✧</span>
      <span className="twinkle absolute left-[16%] bottom-[22%] font-comic text-2xl text-white" style={{ animationDelay: '1s' }}>★</span>
      <span className="twinkle absolute right-[18%] bottom-[14%] font-comic text-3xl text-sakura" style={{ animationDelay: '1.4s' }}>♡</span>
    </div>
  )
}

/* ============================================================
 * 六、首页：开场动画画面
 * ========================================================== */
function Home({ onStart }: { onStart: () => void }) {
  return (
    <div className="anime-bg relative flex min-h-[100dvh] flex-col items-center overflow-hidden px-5 pb-10 pt-[8vh]">
      <div className="conic-lines absolute left-1/2 top-[38%] h-[135vw] w-[135vw] -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
      <div className="speed-lines absolute inset-x-0 top-0 h-24 opacity-70" aria-hidden="true" />
      <Sparkles />

      <div className="relative z-10 mb-4 flex items-center gap-2 rounded-full border-2 border-ink bg-gold px-4 py-1 font-comic text-sm text-ink shadow-manga-sm">
        <span>✦</span> 第 1 话 · 命运的起点 <span>✦</span>
      </div>

      <div className="relative z-10 flex h-[42vh] max-h-[380px] w-full items-end justify-center">
        <div className="conic-lines-soft absolute inset-0" aria-hidden="true" />
        <HeroSilhouette className="relative h-full w-auto max-w-[70%] drop-shadow-[6px_6px_0_rgba(43,43,58,.25)]" />
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-white/85 px-3 py-1 font-comic text-xs text-ink shadow-manga-sm">
          「你的主角光环，正在加载…」
        </div>
      </div>

      <div className="relative z-10 mt-5 w-full max-w-sm">
        <div className="relative mx-auto mb-7 w-fit px-6 py-5 text-center">
          <div className="absolute inset-0 rotate-[7deg] border-[3px] border-ink bg-gold shadow-manga" aria-hidden="true" />
          <div className="absolute inset-0 -rotate-[5deg] border-[3px] border-ink bg-white shadow-manga-sm" aria-hidden="true" />
          <h1 className="relative font-comic text-[30px] leading-tight text-ink drop-shadow-[2px_2px_0_#fff]">
            AI漫剧主角<br /><span className="text-[36px] text-[#e8438a]">灵魂测试</span>
          </h1>
          <span className="twinkle absolute -right-3 -top-4 font-comic text-3xl text-white">✦</span>
        </div>

        <p className="mb-7 text-center font-body text-sm leading-relaxed text-ink/80">
          如果人生是一部番剧，<br />你就是哪个主角？<br />
          <span className="font-comic text-sakura">50 道灵魂拷问 · 30 部漫剧主角</span>
        </p>

        <button
          onClick={onStart}
          className="pressable mx-auto flex w-full items-center justify-center gap-3 rounded-2xl border-[3px] border-ink bg-gradient-to-b from-gold to-[#ffab3d] px-6 py-4 font-comic text-2xl text-ink shadow-manga-lg animate-float"
        >
          <span className="text-xl">⚔️</span> 开始冒险 <span className="text-xl">→</span>
        </button>
        <div className="mt-3 text-center font-comic text-xs text-ink/60">✨ 凭第一直觉作答，约需 3 分钟 ✨</div>
      </div>
    </div>
  )
}

/* ============================================================
 * 七、答题页：HP 条 + 对话气泡 + 技能卡
 * ========================================================== */
function Quiz({
  current, picked, onPick, onBack,
}: {
  current: number
  picked: number | null
  onPick: (i: number) => void
  onBack: () => void
}) {
  const q = QUESTIONS[current]
  const progress = Math.round((current / QUESTIONS.length) * 100)
  const locked = picked !== null

  return (
    <div className="anime-bg relative flex min-h-[100dvh] flex-col overflow-hidden px-5 pb-8 pt-6">
      <div className="speed-lines absolute inset-x-0 top-0 h-16 opacity-50" aria-hidden="true" />
      <Sparkles />

      <div className="relative z-10 mb-5 flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-gold font-comic text-lg shadow-manga">✦</div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-baseline justify-between font-comic text-xs text-ink">
            <span>LV.{String(current + 1).padStart(2, '0')} · 灵魂检定中</span>
            <span>{progress}%</span>
          </div>
          <div className="hp-track h-4">
            <div className="hp-fill h-full" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div key={current} className="animate-popin relative z-10 mt-16">
        <div className="mb-3 flex items-center gap-2 font-comic text-sm text-ink">
          <span className="rounded-md border-2 border-ink bg-white px-2 py-0.5 shadow-manga-sm">第 {current + 1} 话</span>
          <span className="text-xs text-ink/60">/ 共 50 话</span>
        </div>

        <div className="speech-bubble mb-12">
          <div className="mb-2 font-comic text-xs text-[#e8438a]">???</div>
          <p className="font-comic text-[21px] leading-relaxed text-ink">{q.text}</p>
        </div>

        <div className="flex flex-col gap-4">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => onPick(i)}
              disabled={locked}
              className={`pressable group relative overflow-hidden rounded-2xl border-[3px] border-ink px-4 py-4 text-left shadow-manga animate-popin ${
                picked === i ? 'choice-picked bg-gold' : 'bg-white hover:bg-[#fff0c2]'
              }`}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <div className="speed-lines pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100" aria-hidden="true" />
              <div className="relative flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-gold font-comic text-lg text-ink shadow-manga-sm">
                  {i === 0 ? 'A' : 'B'}
                </span>
                <span className="font-body text-[15px] font-medium leading-snug text-ink">{opt.label}</span>
              </div>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 font-comic text-lg text-ink/30 transition-transform group-hover:translate-x-1">»</span>
            </button>
          ))}
        </div>
      </div>

      {current > 0 && (
        <button
          onClick={onBack}
          disabled={locked}
          className="pressable relative z-10 mt-7 self-start rounded-xl border-2 border-ink bg-white/80 px-4 py-2 font-comic text-sm text-ink shadow-manga-sm disabled:opacity-50"
        >
          ← 回上一话
        </button>
      )}

      {locked && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
          <div className="animate-decide font-comic text-[64px] text-gold drop-shadow-[4px_4px_0_#2b2b3a]">决定！</div>
        </div>
      )}
      <div className="mt-auto pt-6 text-center font-comic text-[11px] text-ink/50">ANSWER WITH YOUR INSTINCT ✦</div>
    </div>
  )
}

/* ============================================================
 * 八、结果页：SSR 角色卡
 * ========================================================== */
function Result({
  score, main, others, onRestart, onPoster,
}: {
  score: ScoreResult
  main: DramaCharacter
  others: DramaCharacter[]
  onRestart: () => void
  onPoster: () => void
}) {
  const attrs = getAttributes(score)
  const visual = CHAR_VISUALS[main.id] ?? DEFAULT_VISUAL
  const [copied, setCopied] = useState(false)

  const shareText = `我在《AI漫剧主角灵魂测试》里觉醒成了 ${main.mbti} · ${main.character}！\n你的专属番剧是哪部？快来测测 →`

  const copyShare = async () => {
    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="anime-bg relative min-h-[100dvh] overflow-hidden px-5 pb-12 pt-8">
      <div className="speed-lines-v absolute inset-0 opacity-40" aria-hidden="true" />
      <Sparkles />

      <div className="relative z-10 mb-4 text-center">
        <div className="mb-2 inline-block rotate-[-3deg] rounded-full border-2 border-ink bg-gold px-4 py-1 font-comic text-sm text-ink shadow-manga-sm">🎉 觉醒成功！</div>
        <h2 className="font-comic text-2xl text-ink drop-shadow-[2px_2px_0_#fff]">你的主角人设是——</h2>
      </div>

      <div className="ssr-shine relative z-10 mx-auto max-w-sm overflow-hidden rounded-[28px] border-[4px] border-ink bg-gradient-to-b from-[#fff3b0] via-[#ffd98a] to-[#ffb8d0] shadow-manga-lg">
        <div className="m-2 rounded-[20px] border-2 border-ink/70 bg-white/40 p-3">
          <div className="mb-3 flex items-center justify-between">
            <span className="rounded-md border-2 border-ink bg-gold px-2 py-0.5 font-comic text-xs text-ink shadow-manga-sm">SSR</span>
            <span className="font-comic text-xs text-ink/70">CHARACTER AWAKENED ✦</span>
          </div>

          <div className="relative mb-3 h-52 overflow-hidden rounded-2xl border-[3px] border-ink bg-gradient-to-b from-[#a8d8ea] to-[#ffc0d4]">
            <div className="conic-lines absolute inset-0" aria-hidden="true" />
            <CharacterAvatar v={visual} className="absolute bottom-0 left-1/2 h-[94%] w-auto -translate-x-1/2 drop-shadow-[4px_4px_0_rgba(43,43,58,.2)]" />
            <div className="absolute left-3 top-3 rounded-lg border-2 border-ink bg-white/90 px-2 py-1 font-comic text-xs text-ink shadow-manga-sm">
              {main.mbti} · {main.archetype}
            </div>
          </div>

          <div className="mb-2 text-center">
            <div className="font-comic text-2xl leading-tight text-ink">{main.character}</div>
            <div className="font-comic text-lg text-[#e8438a]">{main.title}</div>
            <div className="mt-1 font-comic text-[13px] text-ink/70">「{main.tagline}」</div>
          </div>

          <div className="my-3 space-y-2 rounded-2xl border-2 border-ink bg-white/70 p-3">
            {attrs.map((a) => (
              <div key={a.name} className="flex items-center gap-2">
                <span className="w-16 shrink-0 font-comic text-xs text-ink">{a.icon} {a.name}</span>
                <div className="hp-track h-3 flex-1">
                  <div className="hp-fill h-full" style={{ width: `${a.value}%` }} />
                </div>
                <span className="w-8 shrink-0 text-right font-comic text-xs text-ink">{a.value}</span>
              </div>
            ))}
          </div>

          <div className="narration-box font-body text-[13px] leading-relaxed text-ink/85">
            <span className="font-comic text-[#e8438a]">【剧情旁白】</span><br />{main.description}
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {main.tags.map((t) => (
              <span key={t} className="rounded-full border-2 border-ink bg-white px-2.5 py-0.5 font-comic text-[11px] text-ink shadow-manga-sm">#{t}</span>
            ))}
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <div className="relative z-10 mx-auto mt-6 max-w-sm">
          <div className="mb-2 text-center font-comic text-sm text-ink">✦ 同类型的其他主角 ✦</div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {others.map((c) => (
              <div key={c.id} className="min-w-[130px] rounded-xl border-2 border-ink bg-white/85 p-2 shadow-manga-sm">
                <div className="font-comic text-sm text-ink">{c.character}</div>
                <div className="font-comic text-[11px] text-[#e8438a]">{c.title}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="relative z-10 mx-auto mt-6 flex max-w-sm flex-col gap-3">
        <button onClick={onPoster} className="pressable rounded-2xl border-[3px] border-ink bg-gradient-to-b from-gold to-[#ffab3d] px-5 py-3 font-comic text-xl text-ink shadow-manga-lg">
          📜 保存我的主角海报
        </button>
        <button onClick={copyShare} className="pressable rounded-2xl border-[3px] border-ink bg-white px-5 py-3 font-comic text-lg text-ink shadow-manga">
          {copied ? '✅ 文案已复制！' : '🔗 分享我的番剧'}
        </button>
        <button onClick={onRestart} className="pressable rounded-xl border-2 border-ink bg-white/70 px-5 py-2 font-comic text-sm text-ink shadow-manga-sm">
          ↻ 重新测试一次
        </button>
        <details className="mx-auto mt-1 w-full">
          <summary className="cursor-pointer text-center font-comic text-xs text-ink/60">看看你是怎么被匹配的 ▾</summary>
          <div className="mt-2 space-y-1 rounded-xl border-2 border-ink bg-white/80 p-3 font-body text-xs text-ink/80">
            {DIMS.map((d) => {
              const s = score.scores[d]
              return <div key={d} className="flex justify-between"><span>{d}</span><span>{s.positive} : {s.negative} → <b>{s.winner}</b></span></div>
            })}
          </div>
        </details>
      </div>
    </div>
  )
}

/* ============================================================
 * 九、海报弹层
 * ========================================================== */
function PosterModal({ main, onClose }: { main: DramaCharacter; onClose: () => void }) {
  const visual = CHAR_VISUALS[main.id] ?? DEFAULT_VISUAL
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/60 px-5 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-xs" onClick={(e) => e.stopPropagation()}>
        <div className="relative overflow-hidden rounded-[26px] border-[4px] border-ink bg-gradient-to-b from-[#fff3b0] via-[#ffd98a] to-[#ffb8d0] p-4 shadow-manga-lg">
          <div className="conic-lines pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative text-center">
            <div className="font-comic text-sm text-ink">✦ 我的主角觉醒卡 ✦</div>
            <div className="my-2 font-comic text-5xl text-[#e8438a] drop-shadow-[3px_3px_0_#fff]">{main.mbti}</div>
            <div className="mx-auto mb-1 h-20 w-fit"><CharacterAvatar v={visual} className="h-full w-auto drop-shadow-[2px_2px_0_rgba(43,43,58,.2)]" /></div>
            <div className="font-comic text-2xl text-ink">{main.character}</div>
            <div className="font-comic text-lg text-ink/80">{main.title}</div>
            <div className="my-3 font-comic text-xs text-ink/70">「{main.tagline}」</div>
            <div className="rounded-xl border-2 border-ink bg-white/80 p-2 font-comic text-[11px] text-ink/70">
              长按截图保存，发到小红书<br />配文「我的主角是 {main.character}」✨
            </div>
          </div>
        </div>
        <button onClick={onClose} className="pressable mx-auto mt-4 block rounded-xl border-2 border-ink bg-white px-6 py-2 font-comic text-sm text-ink shadow-manga">关闭</button>
      </div>
    </div>
  )
}

/* ============================================================
 * 十、主应用：状态与翻页转场
 * ========================================================== */
export default function App() {
  const [stage, setStage] = useState<Stage>('home')
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [picked, setPicked] = useState<number | null>(null)
  const [wiping, setWiping] = useState(false)
  const [poster, setPoster] = useState(false)

  const score = useMemo(() => calculateScore(answers), [answers])
  const matches = useMemo(
    () => CHARACTERS.filter((c) => c.mbti === score.type),
    [score.type],
  )
  const main = matches[0] ?? CHARACTERS[0]
  const others = matches.slice(1)

  const transitionTo = (next: Stage) => {
    if (wiping) return
    setWiping(true)
    window.setTimeout(() => {
      setStage(next)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }, 300)
    window.setTimeout(() => setWiping(false), 640)
  }

  const handlePick = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    const next = [...answers]
    next[current] = i
    setAnswers(next)
    window.setTimeout(() => {
      setPicked(null)
      if (current === QUESTIONS.length - 1) {
        transitionTo('result')
      } else {
        setCurrent((c) => c + 1)
      }
    }, 620)
  }

  const handleBack = () => {
    if (current === 0 || picked !== null) return
    setCurrent((c) => c - 1)
  }

  const handleRestart = () => {
    setAnswers([])
    setCurrent(0)
    setPicked(null)
    transitionTo('home')
  }

  useEffect(() => {
    document.title = stage === 'result'
      ? `觉醒！${main.character} · AI漫剧主角灵魂测试`
      : 'AI漫剧主角灵魂测试 · 开启你的番剧'
  }, [stage, main.character])

  return (
    <>
      {stage === 'home' && <Home onStart={() => transitionTo('quiz')} />}
      {stage === 'quiz' && (
        <Quiz current={current} picked={picked} onPick={handlePick} onBack={handleBack} />
      )}
      {stage === 'result' && (
        <Result score={score} main={main} others={others} onRestart={handleRestart} onPoster={() => setPoster(true)} />
      )}
      {poster && <PosterModal main={main} onClose={() => setPoster(false)} />}
      <div className="noise-layer" aria-hidden="true" />
      {wiping && <div className="page-wipe" aria-hidden="true" />}
    </>
  )
}
