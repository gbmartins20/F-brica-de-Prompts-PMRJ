import React, { useState } from 'react';
import Layout from './components/Layout';
import GeneratorForm from './components/GeneratorForm';
import ResultDisplay from './components/ResultDisplay';
import { geminiService } from './services/geminiService';
import { AppStatus } from './types';
import { AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [finalPrompt, setFinalPrompt] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async (subject: string, topic: string) => {
    setStatus(AppStatus.GENERATING_SUBTOPICS);
    setErrorMsg(null);
    setFinalPrompt('');

    try {
      // Step 1: Agent 1 (AI) - Get Subtopics
      const subtopics = await geminiService.generateSubtopics(subject, topic);
      
      setStatus(AppStatus.ASSEMBLING);
      
      // Artificial delay for UX (to show the "Assembler" step occurring)
      await new Promise(resolve => setTimeout(resolve, 800));

      // Step 2: Agent 2 (Code) - Assemble Template
      const assembledPrompt = geminiService.assemblePrompt(subject, topic, subtopics);

      setFinalPrompt(assembledPrompt);
      setStatus(AppStatus.COMPLETED);
    } catch (error) {
      setStatus(AppStatus.ERROR);
      if (error instanceof Error) {
        setErrorMsg(error.message);
      } else {
        setErrorMsg("Ocorreu um erro inesperado. Tente novamente.");
      }
    }
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Introduction Section */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Domine o Edital da PMRJ
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Gere apostilas completas e personalizadas focadas 100% no estilo da banca FGV. 
            Nossa IA estrutura o conteúdo, cria bizus e exercícios automaticamente.
          </p>
        </div>

        {/* Main Generator */}
        <div className="max-w-3xl mx-auto">
          <GeneratorForm onGenerate={handleGenerate} status={status} />
          
          {status === AppStatus.ERROR && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700 animate-pulse">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <p>{errorMsg}</p>
            </div>
          )}

          {status === AppStatus.COMPLETED && (
             <ResultDisplay promptText={finalPrompt} />
          )}
        </div>
      </div>
    </Layout>
  );
};

export default App;