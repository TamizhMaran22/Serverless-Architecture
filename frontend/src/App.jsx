import AuthShell from './components/AuthShell'
import ErrorBoundary from './components/ErrorBoundary'
import AppShell from './AppShell'
import { client } from './api'
import './styles.css'

export default function App() {
  return (
    <ErrorBoundary>
      <AuthShell>
        {({ signOut, user }) => <AppShell user={user} signOut={signOut} client={client} />}
      </AuthShell>
    </ErrorBoundary>
  )
}
