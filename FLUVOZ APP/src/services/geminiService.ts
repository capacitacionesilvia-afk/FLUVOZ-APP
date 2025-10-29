import { GoogleGenAI } from "@google/genai";
import { AnalysisResult, ReadingText } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("VITE_API_KEY environment variable not set. Gemini API calls will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateQualitativeAnalysis(
  text: ReadingText,
  result: Omit<AnalysisResult, 'qualitativeAnalysis'>
): Promise<string> {
  if (!API_KEY) {
    return "El análisis cualitativo está deshabilitado porque la clave de API no está configurada. Este es un texto de ejemplo que describe el rendimiento del lector, señalando áreas de fortaleza y oportunidades de mejora basadas en la velocidad y precisión de la lectura.";
  }

  const prompt = `
    Actúa como un psicopedogo experto en fluidez lectora.
    Analiza los siguientes resultados de una evaluación de lectura y genera un breve análisis cualitativo (máximo 3 frases).
    El análisis debe ser constructivo y fácil de entender.

    Texto leído: "${text.title}"
    Número total de palabras: ${text.wordCount}
    Velocidad de lectura: ${result.wpm.toFixed(0)} palabras por minuto.
    Precisión: ${result.accuracy.toFixed(1)}%.
    Errores detectados (${result.errors.length}): ${result.errors.map(e => `${e.type} en la palabra '${e.word}'`).join(', ')}.

    Proporciona un análisis conciso sobre el rendimiento del lector. Ve directamente al análisis sin ninguna frase introductoria o saludo.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating qualitative analysis:", error);
    return "No se pudo generar el análisis cualitativo debido a un error.";
  }
}
