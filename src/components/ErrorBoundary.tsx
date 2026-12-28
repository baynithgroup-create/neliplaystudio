import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Unexpected error.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#0B0B0D] px-6 text-[#F4F4F5]">
          <div className="max-w-md rounded-[3px] border border-white/12 bg-[#121215] p-8 text-center">
            <h1 className="font-display text-2xl font-medium">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#9A9AA2]">
              Please reload the page to return to Neliplay Originals.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-brand mt-6 rounded-[3px] px-5 py-2.5 text-sm font-semibold"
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
