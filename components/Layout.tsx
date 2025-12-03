import React, { ReactNode } from 'react';
import { ShieldCheck, BookOpen } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-900 p-2 rounded-lg">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-tight">Fábrica de Prompts PMRJ</h1>
              <p className="text-xs text-slate-500 font-medium tracking-wide">MÉTODO DEEP RESEARCH</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
             <BookOpen className="w-4 h-4" />
             <span className="hidden sm:inline">Especialista FGV</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-12 py-8 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} PMRJ Study Tools. Powered by Google Gemini.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;