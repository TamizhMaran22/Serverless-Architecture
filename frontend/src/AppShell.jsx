import { useCallback, useEffect, useRef, useState } from 'react'
import Dashboard from './components/Dashboard'
import QuizView from './components/QuizView'
import Results from './components/Results'

function displayName(user) {
  const raw = user?.signInDetails?.loginId || user?.username || 'learner'
  return String(raw).split('@')[0]
}

// `client` is passed in (see App.jsx) so the screens never talk to AWS directly.
export default function Main({ user, signOut, client }) {
  const name = displayName(user)
  const [view, setView] = useState('home')          // home | quiz | results
  const [progress, setProgress] = useState(null)
  const [board, setBoard] = useState(null)
  const [daily, setDaily] = useState(null)
  const [loading, setLoading] = useState(true)
  const [busyTopic, setBusyTopic] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [quiz, setQuiz] = useState(null)
  const [result, setResult] = useState(null)
  const timers = useRef([])

  const loadStats = useCallback(async () => {
    setLoading(true)
    const [p, b, d] = await Promise.allSettled([client.progress(), client.leaderboard(), client.daily()])
    if (p.status === 'fulfilled') setProgress(p.value)
    if (b.status === 'fulfilled') setBoard(b.value)
    if (d.status === 'fulfilled') setDaily(d.value)
    const failed = [p, b, d].filter((x) => x.status === 'rejected')
    setError(failed.length === 3 ? failed[0].reason?.message || 'Could not reach the server.' : '')
    setLoading(false)
  }, [client])

  useEffect(() => { loadStats(); return () => timers.current.forEach(clearTimeout) }, [loadStats])

  const start = async (topic, n) => {
    setError(''); setBusyTopic(topic)
    try {
      const data = await client.questions(topic, n)
      const questions = Array.isArray(data?.questions) ? data.questions : []
      if (!questions.length) throw new Error('No questions found for this topic yet.')
      setQuiz({ topic, n, questions, answers: {}, index: 0 })
      setResult(null); setView('quiz'); window.scrollTo(0, 0)
    } catch (e) { setError(e.message) } finally { setBusyTopic(null) }
  }

  const submit = async () => {
    setError(''); setSubmitting(true)
    try {
      const data = await client.submit(quiz.topic, quiz.answers)
      setResult(data); setView('results'); window.scrollTo(0, 0)
      // The score is applied by a background worker, so refresh the numbers a little later.
      timers.current.push(setTimeout(loadStats, 4000), setTimeout(loadStats, 10000))
    } catch (e) { setError(e.message) } finally { setSubmitting(false) }
  }

  const home = () => { setView('home'); setQuiz(null); setResult(null); setError(''); window.scrollTo(0, 0) }

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-in">
          <button className="brand" onClick={home} aria-label="Home"><span className="brand-mark">T</span><span>TamizhLearn</span></button>
          <div className="topbar-right">
            <span className="user-chip"><span className="avatar">{name.slice(0, 1).toUpperCase()}</span>{name}</span>
            <button className="btn btn-ghost" onClick={signOut}>Sign out</button>
          </div>
        </div>
      </header>

      <main className="container">
        {error && (
          <div className="alert" role="alert">
            <span>⚠️ {error}</span>
            <button onClick={() => setError('')} aria-label="Dismiss">✕</button>
          </div>
        )}
        {view === 'home' && (
          <Dashboard name={name} progress={progress} board={board} daily={daily} loading={loading}
            busyTopic={busyTopic} onStart={start} onRefresh={loadStats} />
        )}
        {view === 'quiz' && quiz && (
          <QuizView quiz={quiz} setQuiz={setQuiz} onSubmit={submit} onQuit={home} submitting={submitting} />
        )}
        {view === 'results' && quiz && result && (
          <Results quiz={quiz} result={result} onAgain={() => start(quiz.topic, quiz.n)} onHome={home} />
        )}
      </main>
      <footer className="footer">TamizhLearn · built on AWS serverless</footer>
    </div>
  )
}
