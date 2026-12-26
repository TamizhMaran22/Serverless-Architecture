import { useState } from 'react'
import { TOPICS, topicById } from '../topics'
import Leaderboard from './Leaderboard'

function Stat({ label, value, hint, color }) {
  return (
    <div className="stat" style={{ '--c': color }}>
      <small>{label}</small>
      <strong>{value}</strong>
      <span>{hint}</span>
    </div>
  )
}

function timeAgo(iso) {
  const t = Date.parse(iso)
  if (Number.isNaN(t)) return ''
  const m = Math.max(0, Math.round((Date.now() - t) / 60000))
  if (m < 1) return 'just now'
  if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} h ago`
  return `${Math.round(h / 24)} d ago`
}

export default function Dashboard({ name, progress, board, daily, loading, busyTopic, onStart, onRefresh }) {
  const [count, setCount] = useState(10)
  const history = progress?.history || []
  const taken = progress?.attempts ?? 0
  const sumScore = history.reduce((a, h) => a + h.score, 0)
  const sumTotal = history.reduce((a, h) => a + h.total, 0)
  const accuracy = sumTotal ? Math.round((sumScore / sumTotal) * 100) : null
  const best = history.reduce((a, h) => Math.max(a, h.total ? Math.round((h.score / h.total) * 100) : 0), 0)
  const dailyTopic = daily?.topic ? topicById(daily.topic) : null

  return (
    <div className="stack">
      <section className="welcome">
        <div>
          <h1>Hi {name} 👋</h1>
          <p>Pick a topic and test yourself. Every correct answer adds a point to the leaderboard.</p>
        </div>
        <button className="btn btn-ghost" onClick={onRefresh} disabled={loading}>{loading ? 'Refreshing…' : '↻ Refresh'}</button>
      </section>

      <section className="stats">
        <Stat label="Total points" value={progress ? progress.totalScore : '–'} hint="All quizzes" color="#8b5cf6" />
        <Stat label="Quizzes taken" value={progress ? taken : '–'} hint="Counted attempts" color="#0ea5e9" />
        <Stat label="Accuracy" value={accuracy === null ? '–' : `${accuracy}%`} hint="Recent attempts" color="#10b981" />
        <Stat label="Best score" value={history.length ? `${best}%` : '–'} hint="Recent attempts" color="#f59e0b" />
      </section>

      <section>
        <div className="section-head">
          <h2>Choose a topic</h2>
          <div className="seg" role="group" aria-label="Number of questions">
            {[5, 10].map((n) => (
              <button key={n} className={count === n ? 'on' : ''} onClick={() => setCount(n)}>{n} questions</button>
            ))}
          </div>
        </div>
        <div className="topics">
          {TOPICS.map((t) => (
            <button key={t.id} className="topic" style={{ '--from': t.from, '--to': t.to }}
              onClick={() => onStart(t.id, count)} disabled={Boolean(busyTopic)}>
              <span className="topic-icon">{t.icon}</span>
              <strong>{t.name}</strong>
              <small>{t.blurb}</small>
              <span className="topic-go">{busyTopic === t.id ? 'Loading…' : 'Start quiz →'}</span>
            </button>
          ))}
        </div>
      </section>

      {daily && daily.text && (
        <section className="daily">
          <div className="daily-tag">⭐ Question of the day{dailyTopic ? ` · ${dailyTopic.name}` : ''}</div>
          <p className="daily-q">{daily.text}</p>
          <ul>
            {Object.entries(daily.options || {}).map(([k, v]) => <li key={k}><b>{k}</b>{v}</li>)}
          </ul>
          {dailyTopic && <button className="btn btn-light" onClick={() => onStart(dailyTopic.id, count)} disabled={Boolean(busyTopic)}>Practise {dailyTopic.name} →</button>}
        </section>
      )}

      <div className="two-col">
        <Leaderboard rows={board} me={name} loading={loading} />
        <div className="card">
          <div className="card-head"><h3>🕘 Recent activity</h3><span className="muted">Last {Math.min(history.length, 6)}</span></div>
          {history.length === 0 && <p className="empty">Your quiz history will show up here.</p>}
          <ul className="history">
            {history.slice(0, 6).map((h) => {
              const t = topicById(h.topic)
              const p = h.total ? Math.round((h.score / h.total) * 100) : 0
              return (
                <li key={h.at}>
                  <span className="h-icon" style={{ '--from': t.from, '--to': t.to }}>{t.icon}</span>
                  <div><strong>{t.name}</strong><small>{timeAgo(h.at)}</small></div>
                  <span className={`pill ${p >= 70 ? 'ok' : p >= 40 ? 'mid' : 'low'}`}>{h.score}/{h.total} · {p}%</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}
