import { Component, type ErrorInfo, type ReactNode } from 'react';
import { PRIMARY_BUTTON_CLASS_NAME } from '../styles/classNames';
import { logger } from '../utils/logger';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * The one global render-error boundary - there's no hook equivalent to
 * componentDidCatch/getDerivedStateFromError, so this stays a class component
 * even in an otherwise all-function-component codebase (docs/conventions/error-handling-and-logging.md).
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    logger.error('Uncaught render error', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center">
          <h1 className="text-xl font-semibold text-text">Ha ocurrido un error</h1>
          <p className="text-text-muted">
            Algo salió mal al mostrar esta página. Intenta recargarla.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className={PRIMARY_BUTTON_CLASS_NAME}
          >
            Recargar
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
