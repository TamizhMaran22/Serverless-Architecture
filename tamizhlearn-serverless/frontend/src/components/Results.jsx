import { topicById, LETTERS } from '../topics'

function Ring({ percent }) {
  const r = 52, c = 2 * Math.PI * r
  return (
    <svg className="ring" viewBox="0 0 120 120" role="img" aria-label={`${percent} percent`}>
      <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8b5cf6" /><stop offset="1" stopColor="#22d3ee" /></linearGradient></defs>
      <circle cx="60" cy="60" r={r} className="ring-bg" />
      <circle cx="60" cy="60" r={r} className="ring-fg" strokeDasharray={`${(percent / 100) * c} ${c}`} />
      <text x="60" y="58" textAnchor="middle" className="ring-num">{percent}%</text>
      <text x="60" y="76" textAnchor="middle" className="ring-sub">score</text>
    </svg>
  )
}

function message(p) {
  if (p === 100) return ['Perfect score! 🎉', 'Flawless. You clearly know this topic.']
  if (p >= 80) return ['Excellent work! 🌟', 'You are very close to mastering this topic.']
  if (p >= 60) return ['Good job! 👍', 'Solid result. Review the misses below and go again.']
  if (p >= 40) return ['Getting there 💪', 'Read the explanations below, then try again.']
  return ['Keep practising 📚', 'Every attempt teaches you something. The explanations below will help.']
}

export default function Results({ quiz, result, onAgain, onHome }) {
  const t = topicById(quiz.topic)
  const total = result.total || quiz.questions.length
  const percent = total ? Math.round((result.score / total) * 100) : 0
  const [title, sub] = message(percent)

  return (
    <div className="stack">
      <section className="result-hero" style={{ '--from': t.from, '--to': t.to }}>
        <Ring percent={percent} />
        <div>
          <h1>{title}</h1>
          <p>{sub}</p>
          <div className="result-meta">
            <span>{t.icon} {t.name}</span><span>{result.score} / {total} correct</span>
            <span>+{result.score} points</span>
          </div>
          <div className="result-actions">
            <button className="btn btn-light" onClick={onAgain}>↻ Try again</button>
            <button className="btn btn-outline-light" onClick={onHome}>Choose another topic</button>
          </div>
        </div>
      </section>
      <p className="note">Your points are added to the leaderboard within a few seconds.</p>

      <section>
        <h2>Review your answers</h2>
        <div className="review">
          {quiz.questions.map((q, i) => {
            // Never assume the server returned an entry for every question.
            const r = (result.review || []).find((x) => x.id === q.id)
            const mine = quiz.answers[q.id]
            const right = r?.answer
            const ok = r ? r.correct : false
            const keys = Object.keys(q.options)
            return (
              <article key={q.id} className={`rev ${ok ? 'rev-ok' : 'rev-bad'}`}>
                <div className="rev-head"><span className="rev-badge">{ok ? '✓' : '✗'}</span><b>Question {i + 1}</b></div>
                <h3>{q.text}</h3>
                <ul>
                  {keys.map((k, n) => (
                    <li key={k} className={`${k === right ? 'is-right' : ''} ${k === mine && k !== right ? 'is-wrong' : ''}`}>
                      <span className="letter">{LETTERS[n] || k}</span>{q.options[k]}
                      {k === right && <em>Correct answer</em>}
                      {k === mine && k !== right && <em>Your answer</em>}
                    </li>
                  ))}
                </ul>
                {r?.explanation && <p className="explain">💡 {r.explanation}</p>}
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
