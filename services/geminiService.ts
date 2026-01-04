import { GoogleGenAI } from "@google/genai";
import { Product, Sale } from "../types";

// Initialize the API client
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeBusinessData = async (
  sales: Sale[],
  products: Product[],
  userQuery: string
): Promise<string> => {
  if (!apiKey) {
    return "Error: Clave de API no configurada. Por favor configure process.env.API_KEY.";
  }

  // Prepare a concise context of the data
  const salesSummary = sales.map(s => `Fecha: ${s.date}, Total: $${s.total}, Estado: ${s.status}`).join('\n');
  const productSummary = products.map(p => 
    `${p.name} (${p.category}): Stock Total ${p.variants.reduce((acc, v) => acc + v.stock, 0)}`
  ).join('\n');

  const prompt = `
    Actúa como un experto consultor de negocios para una boutique de moda llamada "ModaClic".
    
    Aquí tienes los datos recientes:
    
    Ventas Recientes:
    ${salesSummary}
    
    Inventario Resumido:
    ${productSummary}
    
    Pregunta del usuario: "${userQuery}"
    
    Proporciona una respuesta breve, estratégica y amigable. Si la pregunta requiere análisis de datos, usa la información proporcionada.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text || "No pude generar una respuesta en este momento.";
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Lo siento, hubo un error al consultar al asistente inteligente.";
  }
};

export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
    if (!apiKey) return "API Key faltante.";
    
    const prompt = `Escribe una descripción de venta atractiva y corta para una boutique de moda para el siguiente producto: ${productName} (Categoría: ${category}). Usa emojis y un tono persuasivo.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt
        });
        return response.text || "Descripción no disponible.";
    } catch (error) {
        return "Error al generar descripción.";
    }
}