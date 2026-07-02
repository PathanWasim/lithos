import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Globe } from 'lucide-react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ThreeErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    // In production this would go to an error tracking service
    console.error('[ThreeErrorBoundary]', error, info)
  }

  override render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex flex-col items-center justify-center h-full gap-4 text-white/40">
            <Globe className="w-10 h-10 opacity-30" />
            <p className="text-sm">3D Earth failed to load</p>
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="text-xs text-[#E8702A] hover:underline"
            >
              Try again
            </button>
          </div>
        )
      )
    }

    return this.props.children
  }
}
