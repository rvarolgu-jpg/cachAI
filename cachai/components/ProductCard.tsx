
import React, { useState, useEffect } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  isFavorite: boolean;
  onToggleCompare: (product: Product) => void;
  onToggleFavorite: (product: Product) => void;
  onPriceUpdate: (id: string, newPrice: number, newImage?: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
    product, 
    isSelected, 
    isFavorite,
    onToggleCompare, 
    onToggleFavorite,
    onPriceUpdate 
}) => {
  const [imageSrc, setImageSrc] = useState(product.imageUrl);
  const [isRealData, setIsRealData] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Productos futuros o de hoja de cálculo que no queremos buscar en ML
  const isFutureProduct = product.id.startsWith('local-') && (
      product.name.includes("iPhone 17") || 
      product.name.includes("Switch 2") || 
      product.name.includes("S25") ||
      product.name.includes("FC 26")
  );

  useEffect(() => {
    let isMounted = true;
    
    // Si ya tenemos imagen real o es un producto futuro manual, no buscamos.
    if (isRealData) { setLoading(false); return; }
    if (isFutureProduct) { setLoading(false); setIsRealData(true); return; }

    const fetchImageOnly = async () => {
      try {
        const searchName = product.name
            .replace(/- Distribuidor Autorizado/gi, '')
            .replace(/Dist\. Autorizado/gi, '')
            .trim();

        // Buscamos en Mercado Libre SOLO para obtener la FOTO real, ignoramos el precio.
        const searchResp = await fetch(`https://api.mercadolibre.com/sites/MLC/search?q=${encodeURIComponent(searchName)}&limit=1&condition=new`);
        const searchData = await searchResp.json();
        
        if (isMounted && searchData.results && searchData.results.length > 0) {
           const winner = searchData.results[0];
           // Intentamos obtener imagen HD
           const winnerImage = winner.thumbnail.replace('-I.jpg', '-V.jpg').replace('-I.webp', '-V.webp');
           setImageSrc(winnerImage);
           setIsRealData(true);
           // Actualizamos la imagen en el padre para que persista
           onPriceUpdate(product.id, product.price, winnerImage);
        }
      } catch (error) {
        console.warn("Error buscando imagen:", product.name);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchImageOnly();

    return () => { isMounted = false; };
  }, [product.name]);

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col h-full border border-gray-100 relative group">
      <div className="relative pt-[100%] overflow-hidden bg-white rounded-t-lg group-hover:opacity-95 transition-opacity">
        {!isRealData && loading && (
           <div className="absolute inset-0 bg-gray-50 flex flex-col items-center justify-center z-10 text-center p-4 backdrop-blur-sm bg-opacity-80">
               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-ml-blue mb-2"></div>
               <span className="text-xs text-ml-blue font-semibold animate-pulse">
                   Buscando foto...
               </span>
           </div>
        )}
        
        {/* Botón Favoritos */}
        <button 
            onClick={(e) => {
                e.preventDefault();
                onToggleFavorite(product);
            }}
            className="absolute top-2 right-2 z-20 p-2 rounded-full bg-white/80 hover:bg-white shadow-sm hover:shadow-md transition-all group/heart"
            title={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
        >
            <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className={`h-6 w-6 transition-colors duration-200 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-400 group-hover/heart:text-red-400'}`}
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth={isFavorite ? 0 : 2}
            >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        </button>

        <img 
          src={imageSrc} 
          alt={product.name}
          className={`absolute top-0 left-0 w-full h-full object-contain p-4 transition-all duration-500`}
          loading="lazy"
        />
        {product.specs.shipping === 'Envío Gratis' && (
          <span className="absolute bottom-2 left-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm z-20">
            Llega gratis
          </span>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-sm font-normal text-gray-800 line-clamp-3 min-h-[40px] mb-4 leading-tight" title={product.name}>
          {product.name}
        </h3>
        
        <div className="mt-auto pt-2">
          {/* Botones de Acción */}
          <div className="flex flex-col gap-2">
            
            {/* 1. Ver en Mercado Libre */}
            <a 
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-ml-blue text-white font-bold py-2.5 rounded-md hover:bg-blue-600 transition-colors shadow-sm text-sm"
            >
              Ver en Mercado Libre
            </a>

            {/* 2. Comparar con IA (Más llamativo) */}
            <button 
              onClick={() => onToggleCompare(product)}
              className={`block w-full text-center font-bold py-2 rounded-md transition-all duration-200 text-xs border-2 relative overflow-hidden group/btn ${
                isSelected 
                  ? 'bg-purple-600 border-purple-600 text-white shadow-inner' 
                  : 'bg-white border-purple-400 text-purple-600 hover:bg-purple-50 hover:shadow-md'
              }`}
            >
              <span className="relative z-10 flex items-center justify-center gap-1">
                 {isSelected ? (
                     <>Agregado ✓</>
                 ) : (
                     <>
                        <span className="text-sm">✨</span> Comparar con IA
                     </>
                 )}
              </span>
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
