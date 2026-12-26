import { fetchAuthSession } from 'aws-amplify/auth'

// One place for every call to the backend. It always sends the Cognito ID token,
// refuses to parse anything that is not JSON, and never reads a cached copy,
// so a stale or broken response can not blank the page.
async function request(path, opts = {}) {
  const { tokens } = await fetchAuthSession()
  if (!tokens?.idToken) throw new Error('Your session has expired. Please sign in again.')
  const r = await fetch(`/api${path}`, {
    ...opts,
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', Authorization: tokens.idToken.toString() },
  })
  const type = r.headers.get('content-type') || ''
  if (!type.includes('application/json')) throw new Error(`Unexpected response from the server (${r.status}).`)
  const data = await r.json()
  if (!r.ok) throw new Error(data?.error || data?.message || `Request failed (${r.status}).`)
  return data
}

export const client = {
  daily: () => request('/daily'),
  progress: () => request('/progress'),
  leaderboard: () => request('/leaderboard'),
  questions: (topic, n) => request(`/questions/${topic}?n=${n}`),
  submit: (topic, answers) => request('/submit', { method: 'POST', body: JSON.stringify({ topic, answers }) }),
}
