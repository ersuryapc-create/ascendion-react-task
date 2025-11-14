import { Component, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  fallback?: ReactNode
}

type State = {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // In production, you would log this to an error reporting service
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div
            role="alert"
            style={{
              padding: '24px',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              background: 'var(--panel)',
              color: 'var(--text)',
            }}
          >
            <h2>Something went wrong</h2>
            <p>
              {this.state.error?.message ||
                'An unexpected error occurred. Please refresh the page.'}
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false, error: undefined })
                window.location.reload()
              }}
              style={{
                marginTop: '12px',
                padding: '8px 16px',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                background: 'var(--panel)',
                color: 'var(--text)',
                cursor: 'pointer',
              }}
            >
              Reload Page
            </button>
          </div>
        )
      )
    }

    return this.props.children
  }
}

