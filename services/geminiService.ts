import { GoogleGenAI } from "@google/genai";
import { APOSTILA_TEMPLATE } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // The API key is obtained exclusively from the environment variable process.env.API_KEY
    // per system instructions.
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  /**
   * Agent 1: Content Analyst
   * Generates a logical list of subtopics based on FGV/PMRJ style.
   */
  async generateSubtopics(subject: string, topic: string): Promise<string> {
    const prompt = `
      Atue como um Analista de Editais Sênior especialista na banca FGV (Fundação Getúlio Vargas) e no concurso da PMRJ.
      
      Tarefa:
      Liste de forma lógica, sequencial e detalhada todos os subtópicos necessários para um aluno INICIANTE dominar o seguinte assunto:
      
      Matéria: ${subject}
      Tema: ${topic}
      
      Diretrizes:
      1. Foco EXCLUSIVO no estilo de cobrança da FGV.
      2. A lista deve servir de base para uma apostila completa.
      3. Retorne APENAS a lista de subtópicos, sem textos introdutórios ou conclusivos.
      4. Use formatação de lista simples (bullet points).
    `;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          temperature: 0.3, // Low temperature for more deterministic/structured output
          systemInstruction: "Você é um especialista em estruturação de conteúdo didático para concursos policiais."
        }
      });

      return response.text || "Não foi possível gerar os subtópicos.";
    } catch (error) {
      console.error("Erro ao gerar subtópicos:", error);
      throw new Error("Falha na comunicação com o Agente 1 (Gemini). Verifique sua API Key.");
    }
  }

  /**
   * Agent 2: Template Assembler
   * Injects the generated subtopics into the strict PDF template.
   */
  assemblePrompt(subject: string, topic: string, subtopics: string): string {
    let finalPrompt = APOSTILA_TEMPLATE;
    
    const formattedTopic = `${subject} - ${topic}`;
    
    finalPrompt = finalPrompt.replace('[INSIRA AQUI O TEMA DA AULA]', formattedTopic);
    finalPrompt = finalPrompt.replace('[INSIRA AQUI OS SUBTÓPICOS]', subtopics);

    return finalPrompt;
  }
}

export const geminiService = new GeminiService();