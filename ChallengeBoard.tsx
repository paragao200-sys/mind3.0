import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div className="min-h-screen bg-[#09090B] flex items-center justify-center p-6 font-sans">
          <div className="max-w-md w-full bg-[#18181B] border-2 border-red-500/20 rounded-[2.5rem] p-10 text-center shadow-[0_0_50px_rgba(239,68,68,0.1)]">
            <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-red-500/20">
              <AlertTriangle className="w-10 h-10 text-red-500" />
            </div>
            
            <h1 className="text-3xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
              Oops! Engenheiro em standby.
            </h1>
            
            <p className="text-[#A1A1AA] text-sm leading-relaxed mb-10 font-medium">
              Detectamos uma instabilidade no processamento. Nosso sistema de redundância falhou, mas você pode tentar reiniciar a sessão.
            </p>

            <div className="space-y-4">
              <button 
                onClick={this.handleReset}
                className="w-full py-4 bg-white text-black font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-gray-200 transition-all flex items-center justify-center gap-3"
              >
                <RefreshCw className="w-4 h-4" /> Reiniciar Plataforma
              </button>
              
              <button 
                onClick={() => window.location.href = '/'}
                className="w-full py-4 bg-[#27272A] text-white font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-[#3F3F46] transition-all flex items-center justify-center gap-3"
              >
                <Home className="w-4 h-4" /> Ir para Home
              </button>
            </div>

            {process.env.NODE_ENV === 'development' && (
              <div className="mt-8 p-4 bg-black/40 rounded-xl text-left border border-white/5 overflow-auto max-h-32">
                <code className="text-[10px] text-red-400 font-mono">
                  {this.state.error?.toString()}
                </code>
              </div>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
