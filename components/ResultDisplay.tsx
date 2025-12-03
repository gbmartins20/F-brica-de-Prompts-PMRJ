import React, { useState } from 'react';
import { Copy, CheckCheck, Terminal, AlertCircle } from 'lucide-react';

interface ResultDisplayProps {
  promptText: string;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ promptText }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (!promptText) return null;

  return (
    <div className="mt-8 animate-fade-in-up">
      <div className="bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-800">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-blue-400" />
            <span className="text-slate-200 font-medium text-sm">Prompt Pronto para Deep Research</span>
          </div>
          <button
            onClick={handleCopy}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all
              ${copied 
                ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
              }
            `}
          >
            {copied ? (
              <>
                <CheckCheck className="w-4 h-4" />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copiar Prompt
              </>
            )}
          </button>
        </div>

        {/* Code Content */}
        <div className="relative group">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-20"></div>
          <pre className="p-6 overflow-x-auto text-sm sm:text-base font-mono leading-relaxed text-slate-300 whitespace-pre-wrap max-h-[600px] overflow-y-auto custom-scrollbar">
            {promptText}
          </pre>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-50 text-blue-800 rounded-lg border border-blue-100 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
        <div className="text-sm">
          <strong>Próximo Passo:</strong> Copie o texto acima e cole no <strong>Google AI Studio</strong> ou no modo <strong>Deep Research</strong> do Gemini. O prompt já contém toda a estrutura pedagógica exigida.
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;