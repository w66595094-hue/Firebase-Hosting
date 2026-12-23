import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('AniVora UI boundary caught an error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[260px] w-full flex-col items-center justify-center bg-[#070b12] px-6 py-12 text-center text-[#f4f7fb]">
          <div className="max-w-md rounded-2xl border border-white/15 bg-[#0b1220] p-6 shadow-2xl">
            <h2 className="font-sora text-lg font-bold text-white">
              {this.props.fallbackTitle ?? 'Something went wrong'}
            </h2>
            <p className="mt-2 text-sm text-[#9aa8bd]">
              A display issue occurred while rendering this section. Reload to restore AniVora.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#19d3c5] via-[#22d3ee] to-[#f59e0b] px-5 py-2 text-xs font-bold tracking-wide text-[#04101a]"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
