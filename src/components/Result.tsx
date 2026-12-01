import type { CSSProperties } from 'react'
import type { DramaCharacter, ScoreResult } from '../types'

interface ResultProps {
  result: ScoreResult
  matches: DramaCharacter[]
  onRestart: () => void
  onShowPoster: () => void
}

const DIM_LETTERS: Record<string, [string, string]> = {
  EI: ['E', 'I'],
  SN: ['S', 'N'],
  TF: ['T', 'F'],
  JP: ['J', 'P'],
}

const TYPE_NAMES: Record<string, string> = {
  INTJ: '战略家', INTP: '逻辑学家', ENTJ: '指挥官', ENTP: '辩论家',
  INFJ: '提倡者', INFP: '调停者', ENFJ: '主人公', ENFP: '竞选者',
  ISTJ: '物流师', ISFJ: '守卫者', ESTJ: '总经理', ESFJ: '执政官',
  ISTP: '鉴赏家', ISFP: '探险家', ESTP: '企业家', ESFP: '表演者',
}

export function Result({ result, matches, onRestart, onShowPoster }: ResultProps) {
  const main = matches[0]
  const others = matches.slice(1)
  // 匹配度：四维胜出方领先幅度的平均，映射到 82%-98%
  const leadSum = result.dimensionSummary.reduce((sum, d) => {
    const s = result.scores[d.dimension]
    const total = s.positive + s.negative || 1
    return sum + Math.abs(s.positive - s.negative) / total
  }, 0)
  const matchPercent = Math.round(82 + (leadSum / 4) * 16)

  return (
    <div className="screen fade-in">
      <div className="brand">
        <div className="brand-mark"><span className="dot" /> MANGA PERSONA</div>
        <div className="brand-tag">RESULT</div>
      </div>

      <div className="result-head">
        <div className="result-label">✨ 答完了！为你匹配到这部短剧 ✨</div>
        <div className="result-note">
          根据你的 50 道选择，从 30 部 AI 漫剧里<br />找到了最像你的那部剧本
        </div>
      </div>

      {/* 方形分享卡：短剧是绝对主角，MBTI 只作小标签 */}
      {main ? (
        <div
          className="share-card"
          style={{ '--card-color': main.color } as CSSProperties}
        >
          <div className="share-top">
            <span>AI MANGA · 专属短剧</span>
            <span>NO.01</span>
          </div>

          <div className="share-drama-block">
            <div className="share-drama-label">你的匹配短剧</div>
            <div className="share-drama-title">{main.title}</div>
            <div className="share-drama-role">饰 / {main.character}</div>
          </div>

          <div className="share-tagline">「{main.tagline}」</div>

          <div className="share-bottom">
            <span className="share-match">匹配度 {matchPercent}%</span>
            <span className="share-type-chip">
              {result.type} · {TYPE_NAMES[result.type] ?? '主角'}
            </span>
          </div>
        </div>
      ) : (
        <div className="share-card">
          <div className="share-drama-block">
            <div className="share-drama-title">《暂无匹配》</div>
            <div className="share-tagline">「试试重新测试，解锁你的专属短剧」</div>
          </div>
        </div>
      )}

      {/* 短剧详情：重点内容 */}
      {main && (
        <article
          className="character-card featured"
          style={{ '--card-color': main.color } as CSSProperties}
        >
          <div className="card-topline">
            <span className="card-mbti">🎬 为你匹配</span>
            <span className="card-index">MATCH 01</span>
          </div>
          <h3 className="card-title">{main.title}</h3>
          <div className="card-character">饰 / {main.character} · {main.archetype}</div>
          <div className="card-tagline">「{main.tagline}」</div>
          <p className="card-desc">{main.description}</p>
          <div className="card-tags">
            {main.tags.map((t) => <span key={t}>#{t}</span>)}
          </div>
        </article>
      )}

      {others.length > 0 && (
        <>
          <h3 className="section-title">你可能也会喜欢</h3>
          {others.map((c, idx) => (
            <article
              className="character-card"
              key={c.id}
              style={{ '--card-color': c.color } as CSSProperties}
            >
              <div className="card-topline">
                <span className="card-mbti">MATCH {String(idx + 2).padStart(2, '0')}</span>
              </div>
              <h4 className="card-title">{c.title}</h4>
              <div className="card-character">饰 / {c.character} · {c.archetype}</div>
              <div className="card-tagline">「{c.tagline}」</div>
              <p className="card-desc">{c.description}</p>
              <div className="card-tags">
                {c.tags.map((t) => <span key={t}>#{t}</span>)}
              </div>
            </article>
          ))}
        </>
      )}

      {/* 匹配依据：MBTI 降级为辅助信息 */}
      <details className="basis-box">
        <summary>看看你是怎么被匹配的（性格依据）›</summary>
        <div className="dimension-bars">
          {result.dimensionSummary.map((d) => {
            const [left, right] = DIM_LETTERS[d.dimension]
            const s = result.scores[d.dimension]
            const total = s.positive + s.negative || 1
            return (
              <div className="dim-row" key={d.dimension}>
                <span className="dim-label">{left} — {right}</span>
                <div className="dim-bar">
                  <div className="left" style={{ width: `${(s.positive / total) * 100}%` }} />
                  <div className="right" style={{ width: `${(s.negative / total) * 100}%` }} />
                </div>
                <span className="dim-score">{s.positive}:{s.negative}</span>
              </div>
            )
          })}
          <div className="basis-note">
            你的答题结果为 {result.type}（{TYPE_NAMES[result.type] ?? '主角'}），
            系统据此匹配了对应人设的短剧主角。
          </div>
        </div>
      </details>

      <div className="paywall">
        <div className="paywall-icon">🎴</div>
        <div className="paywall-title">生成我的专属短剧海报</div>
        <div className="paywall-desc">
          解锁高清短剧海报 · 带匹配度与人设卡<br />
          截图发小红书，找到同好一起追剧
        </div>
        <button className="btn-primary" onClick={onShowPoster}>立即生成 ✦</button>
      </div>

      <div className="result-actions">
        <button onClick={onRestart}>↻ 再测一次</button>
        <button onClick={() => navigator.clipboard?.writeText(
          main
            ? `我的匹配短剧是${main.title} · ${main.character}，匹配度${matchPercent}%！`
            : `我的 AI 漫剧主角是 ${result.type}`
        )}>复制文案</button>
      </div>
    </div>
  )
}
