interface HomeProps {
  onStart: () => void
}

export function Home({ onStart }: HomeProps) {
  return (
    <div className="screen fade-in">
      <div className="brand">
        <div className="brand-mark"><span className="dot" /> MANGA PERSONA</div>
        <div className="brand-tag">VOL. 01</div>
      </div>

      <div className="home-hero">
        <span className="hero-kicker">🔥 全网爆火 · 50 题短剧匹配测试</span>
        <h1 className="hero-title glitch" data-text="测出你的专属短剧">
          测出你的<br /><span className="accent">专属短剧</span>
        </h1>
        <div className="hero-hand hand">"哪部漫剧，演的就是你？"</div>
        <p className="hero-sub">
          50 道真实到扎心的情景题，<br />
          从 30 部 AI 漫剧里，找出那部「像极了你」的剧本，
          <br />看看你是谁的主角。
        </p>

        <div className="hero-stats">
          <div className="stat">
            <div className="stat-value">50</div>
            <div className="stat-label">深度题目</div>
          </div>
          <div className="stat">
            <div className="stat-value">4</div>
            <div className="stat-label">性格维度</div>
          </div>
          <div className="stat">
            <div className="stat-value">30</div>
            <div className="stat-label">主角剧本</div>
          </div>
        </div>

        <button className="btn-primary" onClick={onStart}>开始测试 ✦</button>
        <div className="home-footnote">约需 10 分钟 · 凭第一直觉作答 · 结果是一张可截图分享的短剧卡</div>
      </div>
    </div>
  )
}
