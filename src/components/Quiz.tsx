import { useState } from 'react'
import type { Question } from '../types'

interface QuizProps {
  questions: Question[]
  current: number
  answers: number[]
  onAnswer: (choice: number) => void // 选中后由 App 决定跳下一题或出结果
  onBack: () => void
}

export function Quiz({ questions, current, answers, onAnswer, onBack }: QuizProps) {
  const q = questions[current]
  const [pending, setPending] = useState<number | null>(null)
  const progress = Math.round(((current + 1) / questions.length) * 100)
  const chosen = pending ?? answers[current]

  // 点选即跳：先给 220ms 选中反馈，再推进，防止连点
  const handlePick = (choice: number) => {
    if (pending !== null) return
    setPending(choice)
    window.setTimeout(() => {
      setPending(null)
      onAnswer(choice)
    }, 220)
  }

  return (
    <div className="screen fade-in" key={current}>
      <div className="brand">
        <div className="brand-mark"><span className="dot" /> MANGA PERSONA</div>
        <div className="brand-tag">TESTING</div>
      </div>

      <div className="quiz-header">
        <div className="quiz-meta">
          <span className="quiz-count">
            <strong>{String(current + 1).padStart(2, '0')}</strong>
            <span className="total"> / {questions.length}</span>
          </span>
          <span className="quiz-hint">凭直觉选就好 ✨</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="quiz-card">
        <div className="question-index">Q{String(current + 1).padStart(2, '0')} · 情景题</div>
        <h2 className="question-text">{q.text}</h2>
        <div className="option-list">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              className={`option ${chosen === idx ? 'selected' : ''}`}
              onClick={() => handlePick(idx)}
              aria-pressed={chosen === idx}
            >
              <span className="option-key">{idx === 0 ? 'A' : 'B'}</span>
              <span className="option-label">{opt.label}</span>
              {chosen === idx && <span className="option-check">✓</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="quiz-nav">
        {current > 0 && (
          <button className="btn-back" onClick={onBack}>← 回上一题</button>
        )}
      </div>
    </div>
  )
}
