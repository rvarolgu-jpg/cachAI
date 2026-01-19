
import { GoogleGenAI, Type } from "@google/genai";
import { Product, GroundingSource } from '../types';

// ==========================================
// CONFIGURACIÓN DE MODELOS
// ==========================================
// Intentamos usar el modelo Flash 3.0, pero si falla, tenemos lógica de manejo de errores.
const FAST_MODEL = "gemini-3-flash-preview"; 
const SMART_MODEL = "gemini-3-pro-preview";

// GLOBAL CIRCUIT BREAKER
// Si detectamos error de cuota, apagamos la IA globalmente para esta sesión.
let isQuotaExceeded = false;

// Inicializar cliente
const getAiClient = () => {
    if (!process.env.API_KEY) return null;
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// Helper fuentes
const extractSources = (response: any): GroundingSource[] => {
    try {
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        return chunks
            .map((c: any) => c.web ? { title: c.web.title, uri: c.web.uri } : null)
            .filter((c: any) => c !== null);
    } catch (e) {
        return [];
    }
};

const handleAiError = (error: any, context: string) => {
    const msg = (error?.message || error?.toString() || '').toLowerCase();
    
    // Lista de errores que indican que nos quedamos sin créditos o cuota
    const quotaErrors = [
        'quota', 
        '429', 
        'resource_exhausted', 
        'exceeded', 
        'limit',
        'too many requests'
    ];

    if (quotaErrors.some(q => msg.includes(q))) {
        if (!isQuotaExceeded) {
             console.warn(`⚠️ Cuota de API agotada en ${context}. Desactivando IA por esta sesión para evitar errores.`);
             isQuotaExceeded = true;
        }
        return true; // Es un error de cuota
    } 
    
    console.error(`Error IA (${context}):`, error);
    return false; // Es otro tipo de error
};

// ==========================================
// SISTEMA DE CACHÉ (Ahorro de API)
// ==========================================
const getFromCache = (key: string) => {
    try {
        const cached = localStorage.getItem(key);
        if (!cached) return null;
        
        const data = JSON.parse(cached);
        // Validamos si el caché expiró (24 horas de duración)
        const now = new Date().getTime();
        if (now - data.timestamp > 24 * 60 * 60 * 1000) {
            localStorage.removeItem(key);
            return null;
        }
        return data.payload;
    } catch (e) {
        return null;
    }
};

const saveToCache = (key: string, payload: any) => {
    try {
        const data = {
            timestamp: new Date().getTime(),
            payload: payload
        };
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        // Si el localStorage está lleno, intentamos limpiar un poco
        console.warn("Cache lleno, limpiando...");
        localStorage.clear(); 
    }
};

// ==========================================
// EXPORTS PÚBLICOS
// ==========================================

export const findSmartMatches = async (userQuery: string, productCatalog: Product[]): Promise<{ ids: string[], recommendation: string, sources: GroundingSource[] }> => {
  // 1. Check Cache Primero (Ahorra $$$) - Cambiamos key para cachAI
  const cacheKey = `cachai_search_v1_${userQuery.toLowerCase().trim()}`;
  const cachedResult = getFromCache(cacheKey);
  if (cachedResult) {
      console.log(`⚡ Usando resultado en caché para: "${userQuery}"`);
      return cachedResult;
  }

  if (isQuotaExceeded) return { ids: [], recommendation: '', sources: [] };
  const ai = getAiClient();
  if (!ai) return { ids: [], recommendation: '', sources: [] };

  try {
    // Minimizamos el catálogo para ahorrar tokens
    const catalogSummary = productCatalog.map(p => ({
      id: p.id, n: p.name, c: p.category
    }));

    const prompt = `
      Eres "cachAI", un buscador experto de productos chileno.
      
      Usuario busca: "${userQuery}".
      
      Catálogo disponible: ${JSON.stringify(catalogSummary)}.
      
      Instrucciones ESTRICTAS:
      1. Selecciona los IDs de los productos que sean RELEVANTES semánticamente para la búsqueda.
      2. Si el usuario busca algo que NO está en el catálogo (ej: "computador" y solo hay celulares), devuelve una lista vacía [].
      3. NO inventes resultados. NO sugieras "lo más popular" si no hay coincidencia. Prefiero que digas que no hay nada.
      4. Genera una recomendación corta estilo chileno solo si encontraste algo.

      Responde SOLO JSON.
    `;

    const response = await ai.models.generateContent({
      model: FAST_MODEL,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }], // Usamos Search para entender sinónimos complejos
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendation: { type: Type.STRING },
            productIds: { type: Type.ARRAY, items: { type: Type.STRING } }
          }
        }
      }
    });

    const resultText = response.text || '{}';
    const result = JSON.parse(resultText);
    
    const finalData = { 
        ids: result.productIds || [], 
        recommendation: result.recommendation || '',
        sources: extractSources(response)
    };

    // 2. Guardar en Caché si fue exitoso
    if (finalData.ids.length > 0) {
        saveToCache(cacheKey, finalData);
    }

    return finalData;

  } catch (error) {
    handleAiError(error, 'findSmartMatches');
    return { ids: [], recommendation: '', sources: [] };
  }
};

export const getComparisonAdvice = async (products: Product[]): Promise<{ text: string, sources: GroundingSource[] }> => {
    // Generamos una clave única basada en los IDs ordenados de los productos
    const productIdsKey = products.map(p => p.id).sort().join('_');
    const cacheKey = `cachai_advice_v1_${productIdsKey}`;
    
    const cachedResult = getFromCache(cacheKey);
    if (cachedResult) {
        console.log("⚡ Usando consejo en caché");
        return cachedResult;
    }

    if (isQuotaExceeded) return { text: "IA no disponible (Cuota agotada).", sources: [] };
    const ai = getAiClient();
    if (!ai || products.length === 0) return { text: "", sources: [] };

    try {
        let prompt = "";

        if (products.length === 1) {
            // MODO: ANÁLISIS DE PRODUCTO ÚNICO
            const p = products[0];
            prompt = `
                Actúa como "cachAI", el mejor amigo experto en tecnología y compras de Chile.
                
                Analiza este producto: "${p.name}".
                
                Usa Google Search para investigar:
                - Opiniones reales recientes (2024-2025).
                - Calidad general.
                
                Tu respuesta debe ser un veredicto CORTO (máximo 45 palabras) y con personalidad chilena.
                Si es bueno: "¡Dale nomás, está filete!", "Es carne de perro, apaña a todas".
                Si es malo: "Mmm, medio malena", "Mejor pasa, hay opciones más vivas".
                
                Sé honesto y directo.
            `;
        } else {
            // MODO: COMPARACIÓN (2 Productos)
            const p1 = products[0];
            const p2 = products[1];
            prompt = `
                Actúa como "cachAI", experto en compras chileno.
                
                Estás arbitrando una pelea entre:
                1. ${p1.name}
                2. ${p2.name}

                Investiga en Google Search cuál gana hoy en día en calidad/prestaciones.
                
                Dame un veredicto CORTO (máximo 50 palabras) declarando el ganador.
                Usa jerga chilena natural (ej: "se lo come con zapatos", "le vuela la r...", "conviene más", "es sandía calada").
                Que se sienta como un consejo de amigo.
            `;
        }

        const response = await ai.models.generateContent({
            model: SMART_MODEL,
            contents: prompt,
            config: { 
                tools: [{ googleSearch: {} }],
                temperature: 0.4 
            }
        });

        const finalData = { text: response.text || "", sources: extractSources(response) };
        
        // Guardamos el consejo en caché para no volver a generarlo pronto
        if (finalData.text) {
            saveToCache(cacheKey, finalData);
        }

        return finalData;

    } catch (error) {
        handleAiError(error, 'getComparisonAdvice');
        return { text: "Ups, la IA está descansando. Intenta más tarde.", sources: [] };
    }
};
