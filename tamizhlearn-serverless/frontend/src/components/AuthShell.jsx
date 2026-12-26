import { Authenticator, ThemeProvider, useAuthenticator } from '@aws-amplify/ui-react'
import '@aws-amplify/ui-react/styles.css'

const theme = {
  name: 'tamizhlearn',
  tokens: {
    colors: {
      brand: {
        primary: {
          10: '#f5f3ff', 20: '#ede9fe', 40: '#c4b5fd', 60: '#8b5cf6',
          80: '#6d28d9', 90: '#5b21b6', 100: '#4c1d95',
        },
      },
    },
    radii: { small: '10px', medium: '12px', large: '16px' },
    fonts: { default: { variable: { value: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' }, static: { value: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' } } },
  },
}

const components = {
  Header() {
    return (
      <div className="auth-form-head">
        <h2>Welcome to TamizhLearn</h2>
        <p>Sign in or create a free account to start practising.</p>
      </div>
    )
  },
  Footer() {
    return <p className="auth-form-foot">By continuing you agree to use this site for learning only.</p>
  },
}

const formFields = {
  signIn: { username: { label: 'Email', placeholder: 'you@example.com' } },
  signUp: { email: { order: 1, label: 'Email', placeholder: 'you@example.com' } },
}

const FEATURES = [
  ['⚡', 'Instant scoring', 'See your result and an explanation for every answer.'],
  ['🏆', 'Live leaderboard', 'Compete with other learners across AWS, Linux and DevOps.'],
  ['📈', 'Track progress', 'Your points and quiz history are saved to your account.'],
]

function SignInLayout() {
  return (
    <div className="auth-page">
      <div className="blob blob-a" /><div className="blob blob-b" /><div className="blob blob-c" />
      <section className="auth-hero">
        <div className="brand brand-light"><span className="brand-mark">T</span><span>TamizhLearn</span></div>
        <h1>Level up your <span className="grad-text">cloud &amp; DevOps</span> skills</h1>
        <p className="hero-sub">Short, focused quizzes on AWS, Linux and DevOps. Learn something new in five minutes.</p>
        <ul className="feature-list">
          {FEATURES.map(([icon, title, text]) => (
            <li key={title}><span className="feature-icon">{icon}</span><div><strong>{title}</strong><small>{text}</small></div></li>
          ))}
        </ul>
        <div className="hero-card" aria-hidden="true">
          <small>Sample question</small>
          <p>Which service records API calls made in your account for auditing?</p>
          <div className="hero-opt">A. CloudWatch Logs</div>
          <div className="hero-opt hero-opt-ok">B. CloudTrail ✓</div>
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <Authenticator components={components} formFields={formFields} />
        </div>
      </section>
    </div>
  )
}

// The sign-in layout is shown ONLY while the visitor is signed out.
// Once signed in, the app renders on its own, full width.
function Gate({ children }) {
  const { authStatus, user, signOut } = useAuthenticator((ctx) => [ctx.authStatus, ctx.user])
  if (authStatus === 'configuring') return <div className="boot"><span className="spinner" aria-label="Loading" /></div>
  if (authStatus === 'authenticated') return children({ user, signOut })
  return <SignInLayout />
}

export default function AuthShell({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <Authenticator.Provider>
        <Gate>{children}</Gate>
      </Authenticator.Provider>
    </ThemeProvider>
  )
}
