import { useEffect } from 'react'
import { topicById, LETTERS } from '../topics'

export default function QuizView({ quiz, setQuiz, onSubmit, onQuit, submitting }) {
  const { topic, questions, answers, index } = quiz
  const t = topicById(topic)
  const q = questions[index]
  const answered = Object.keys(answers).length
  const left = questions.length - answered
  const last = index === questions.length - 1
  const keys = q ? Object.keys(q.options) : []

  const go = (i) => setQuiz((s) => ({ ...s, index: Math.min(Math.max(i, 0), s.questions.length - 1) }))
  const pick = (k) => setQuiz((s) => ({ ...s, answers: { ...s.answers, [s.questions[s.index].id]: k } }))

  // Keyboard: A-D (or 1-4) choose, arrows move between questions.
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || submitting) return
      const key = e.key.toUpperCase()
      const byLetter = keys.find((k) => k === key)
      const byNumber = /^[1-9]$/.test(key) ? keys[Number(key) - 1] : null
      if (byLetter || byNumber) pick(byLetter || byNumber)
      else if (e.key === 'ArrowRight') go(index + 1)
      else if (e.key === 'ArrowLeft') go(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!q) return null
  const chosen = answers[q.id]

  return (
    <div className="quiz">
      <div className="quiz-top">
        <button className="btn btn-ghost" onClick={onQuit}>✕ Quit</button>
        <div className="quiz-title" style={{ '--from': t.from, '--to': t.to }}><span>{t.icon}</span>{t.name} quiz</div>
        <div className="muted">{answered}/{questions.length} answered</div>
      </div>

      <div className="progress" aria-hidden="true"><i style={{ width: `${(answered / questions.length) * 100}%`, '--from': t.from, '--to': t.to }} /></div>

      <div className="q-card" key={q.id}>
        <div className="q-count">Question {index + 1} of {questions.length}</div>
        <h2 className="q-text">{q.text}</h2>
        <div className="options" role="radiogroup" aria-label="Answer choices">
          {keys.map((k, i) => (
            <button key={k} role="radio" aria-checked={chosen === k}
              className={`option ${chosen === k ? 'selected' : ''}`} onClick={() => pick(k)}>
              <span className="letter">{LETTERS[i] || k}</span>
              <span className="opt-text">{q.options[k]}</span>
            </button>
          ))}
        </div>
        <p className="hint">Tip: press A–D to answer and ← → to move.</p>
      </div>

      <div className="dots" aria-label="Question navigator">
        {questions.map((x, i) => (
          <button key={x.id} onClick={() => go(i)} aria-label={`Go to question ${i + 1}`}
            className={`dot ${i === index ? 'current' : ''} ${answers[x.id] ? 'done' : ''}`}>{i + 1}</button>
        ))}
      </div>

      <div className="quiz-nav">
        <button className="btn btn-ghost" onClick={() => go(index - 1)} disabled={index === 0}>← Back</button>
        {!last && <button className="btn btn-primary" onClick={() => go(index + 1)}>{chosen ? 'Next →' : 'Skip →'}</button>}
        {last && (
          <button className="btn btn-primary" onClick={onSubmit} disabled={left > 0 || submitting}
            title={left > 0 ? `${left} question${left > 1 ? 's' : ''} left` : ''}>
            {submitting ? 'Submitting…' : left > 0 ? `${left} left to answer` : 'Submit answers'}
          </button>
        )}
      </div>
    </div>
  )
}
