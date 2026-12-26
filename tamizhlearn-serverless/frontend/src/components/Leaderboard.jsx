const MEDALS = ['🥇', '🥈', '🥉']

export default function Leaderboard({ rows, me, loading }) {
  return (
    <div className="card">
      <div className="card-head"><h3>🏆 Leaderboard</h3><span className="muted">Top 10</span></div>
      {loading && !rows ? <div className="skeleton-list"><i /><i /><i /></div> : null}
      {rows && rows.length === 0 && <p className="empty">No scores yet. Finish a quiz to be the first on the board.</p>}
      {rows && rows.length > 0 && (
        <ol className="board">
          {rows.map((r, i) => (
            <li key={`${r.name}-${i}`} className={r.name === me ? 'is-me' : ''}>
              <span className="rank">{MEDALS[i] || i + 1}</span>
              <span className="board-name">{r.name}{r.name === me && <em>you</em>}</span>
              <span className="board-score">{r.score} pts</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
