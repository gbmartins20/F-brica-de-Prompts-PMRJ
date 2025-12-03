import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader2, BookType, FileText } from 'lucide-react';
import { AppStatus } from '../types';

interface GeneratorFormProps {
  onGenerate: (subject: string, topic: string) => void;
  status: AppStatus;
}

const GeneratorForm: React.FC<GeneratorFormProps> = ({ onGenerate, status }) => {
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subject.trim() && topic.trim()) {
      onGenerate(subject, topic);
    }
  };

  const isLoading = status === AppStatus.GENERATING_SUBTOPICS || status === AppStatus.ASSEMBLING;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Configure sua Apostila</h2>
        <p className="text-slate-600">
          O Agente 1 irá mapear os subtópicos da matéria focados na FGV e o Agente 2 montará o prompt mestre.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Matéria Input */}
          <div className="space-y-2">
            <label htmlFor="subject" className="block text-sm font-semibold text-slate-700">
              Matéria
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <BookType className="w-5 h-5" />
              </div>
              <input
                type="text"
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors placeholder:text-slate-300"
                placeholder="Ex: Direito Administrativo"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Tema Input */}
          <div className="space-y-2">
            <label htmlFor="topic" className="block text-sm font-semibold text-slate-700">
              Tema Específico
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <FileText className="w-5 h-5" />
              </div>
              <input
                type="text"
                id="topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors placeholder:text-slate-300"
                placeholder="Ex: Atos Administrativos"
                required
                disabled={isLoading}
              />
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading || !subject || !topic}
            className={`
              w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-white font-medium text-lg transition-all
              ${isLoading 
                ? 'bg-blue-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 active:scale-[0.98]'
              }
            `}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                {status === AppStatus.GENERATING_SUBTOPICS ? 'Analisando Edital...' : 'Montando Template...'}
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Gerar Prompt Mestre
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default GeneratorForm;