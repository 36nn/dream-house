import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error',
    };
  }

  componentDidCatch(error: Error) {
    console.error('DREAM HOUSE ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full bg-cream-100 flex items-center justify-center p-6">
          <div className="glass-panel bg-cream-50 rounded-3xl max-w-md w-full p-6 shadow-panel space-y-4 text-center">
            <h2 className="text-xl font-display font-semibold text-charcoal-900">
              Сцена временно перезагружается
            </h2>
            <p className="text-xs text-charcoal-600 break-words">
              {this.state.message}
            </p>
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => this.setState({ hasError: false, message: '' })}
                className="px-4 py-2 rounded-xl bg-sage-500 hover:bg-sage-600 text-white text-xs font-semibold"
              >
                Восстановить сцену
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 rounded-xl bg-cream-200 hover:bg-cream-300 text-charcoal-800 text-xs font-semibold"
              >
                Обновить страницу
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
