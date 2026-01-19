
import { Product } from '../types';
import { enrichProduct } from '../constants';

export const fetchProductsFromSheet = async (): Promise<Product[]> => {
  let sheetUrl = process.env.GOOGLE_SHEETS_URL;
  
  // Si no hay URL configurada o es el placeholder, retornamos array vacío
  if (!sheetUrl || sheetUrl.includes('tu_link_csv_aqui')) return [];

  // =================================================================
  // 🧠 SMART URL FIXER: Arregla errores comunes de link de Google
  // =================================================================
  
  // Caso 1: El usuario puso el link de "Publicar en la web" pero como Web (html), no como CSV.
  if (sheetUrl.includes('/pubhtml')) {
    sheetUrl = sheetUrl.replace('/pubhtml', '/pub?output=csv');
  } 
  // Caso 2: El usuario puso el link del navegador (edit#gid=...) en vez del publicado.
  // Intentamos convertirlo a un link de exportación (requiere que el sheet sea público: "Cualquiera con el link").
  else if (sheetUrl.includes('/edit')) {
    // Transformamos .../d/ID_HOJA/edit... a .../d/ID_HOJA/export?format=csv
    sheetUrl = sheetUrl.replace(/\/edit.*$/, '/export?format=csv');
  }
  // Caso 3: Es un link de publicación pero le falta el formato
  else if (sheetUrl.includes('/pub') && !sheetUrl.includes('output=csv')) {
     const separator = sheetUrl.includes('?') ? '&' : '?';
     sheetUrl = `${sheetUrl}${separator}output=csv`;
  }

  try {
    // TRUCO: Agregamos timestamp para evitar caché del navegador y ver cambios al instante.
    const separator = sheetUrl.includes('?') ? '&' : '?';
    const urlWithCacheBuster = `${sheetUrl}${separator}t=${new Date().getTime()}`;

    console.log("📡 Conectando a Excel:", urlWithCacheBuster);

    const response = await fetch(urlWithCacheBuster);
    
    if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const text = await response.text();
    
    // Verificación de seguridad: Si recibimos HTML, el link sigue mal o no es público.
    if (text.trim().toLowerCase().startsWith('<!doctype') || text.trim().toLowerCase().startsWith('<html')) {
        console.error("❌ ERROR CRÍTICO: Google devolvió una página web (HTML) en vez de datos (CSV). Revisa que seleccionaste 'CSV' en 'Publicar en la web'.");
        return [];
    }

    const rows = parseCSV(text);

    // Detección automática de cabeceras
    // Si la fila 0 tiene "name", "nombre", "producto", asumimos que es cabecera y la saltamos.
    const headerRow = rows[0] || [];
    const firstCell = (headerRow[0] || '').toLowerCase();
    const hasHeader = firstCell.includes('nombre') || firstCell.includes('name') || firstCell.includes('producto');
    
    const startRow = hasHeader ? 1 : 0;

    const products: Product[] = rows.slice(startRow)
      .filter(row => {
          // Filtramos filas vacías o sin nombre
          return row.length > 0 && row[0] && row[0].trim() !== '';
      })
      .map((row, index) => {
        // Mapeo flexible de columnas
        // Col 0: Nombre (Obligatorio)
        // Col 1: Link (Si no hay, ponemos #)
        // Col 2: Precio (Opcional)
        // Col 3: Imagen (Opcional)

        const name = row[0].trim();
        // Si la columna 1 parece una URL, la usamos. Si no, string vacío.
        const url = (row[1] && row[1].startsWith('http')) ? row[1].trim() : '#';
        
        // Procesar Precio
        let manualPrice = null;
        if (row[2]) {
            // Quitamos signos $, puntos y comas para obtener el número limpio
            const cleanPrice = row[2].replace(/[^0-9]/g, '');
            if (cleanPrice) manualPrice = parseInt(cleanPrice, 10);
        }

        // Procesar Imagen
        const manualImage = (row[3] && row[3].startsWith('http')) ? row[3].trim() : null;

        // Enriquecemos con la IA local (Categorías, imagen por defecto si falta)
        const details = enrichProduct(name); 

        return {
          id: `sheet-${index}-${Date.now()}`, // ID único
          name: name,
          url: url,
          category: details.category, 
          // Prioridad: Excel > Sistema
          price: manualPrice || details.price, 
          imageUrl: manualImage || details.imageUrl, 
          specs: {
            shipping: Math.random() > 0.3 ? 'Envío Gratis' : 'Por pagar', // Esto podrías ponerlo en el Excel col 4 si quisieras
            condition: 'Nuevo',
            warranty: 'Garantía del vendedor'
          }
        };
      });

    return products;
  } catch (error) {
    console.warn("⚠️ Falló la carga desde Google Sheets. Usando base de datos local.", error);
    return [];
  }
};

// Parser robusto de CSV
const parseCSV = (text: string): string[][] => {
  // Normalizamos saltos de línea
  const cleanText = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const lines = cleanText.split('\n');
  
  return lines.map(line => {
    // Regex compleja para manejar comas dentro de comillas: "Producto, con coma", 1000
    const matches = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
    // Fallback simple si el regex falla (split por coma)
    if (!matches) return line.split(',').map(s => s.trim());
    
    return matches.map(m => m.replace(/^"|"$/g, '').replace(/""/g, '"').trim());
    
    // Si la regex es muy compleja, usamos un split simple modificado:
    // const parts = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
    // return parts.map(p => p.trim().replace(/^"|"$/g, ''));
  });
};
