import { Component } from 'react'

// If anything in the UI throws, show a message and a way back instead of a blank page.
export default class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="crash">
        <h2>Something went wrong</h2>
        <p>The page hit an unexpected error. Your quiz results are safe on the server.</p>
        <button className="btn btn-primary" onClick={() => window.location.reload()}>Reload the page</button>
      </div>
    )
  }
}
