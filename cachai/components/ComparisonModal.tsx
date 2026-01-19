
import React, { useState, useEffect } from 'react';
import { Product, GroundingSource } from '../types';
import { getComparisonAdvice } from '../services/ai';

interface ComparisonModalProps {
  products: Product[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

const ComparisonModal: React.FC<ComparisonModalProps> = ({ products, onClose, onRemove }) => {
  const [advice, setAdvice] = useState('');
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchAdvice = async () => {
        if (products.length > 0) {
            setLoadingAdvice(true);
            setAdvice('');
            setSources([]);
            // La IA recibe los productos con sus precios internos para evaluar "Calidad/Precio",
            // aunque el usuario no los vea.
            const result = await getComparisonAdvice(products);
            if (isMounted) {
                setAdvice(result.text);
                setSources(result.sources);
                setLoadingAdvice(false);
            }
        }
    };
    fetchAdvice();
    return () => { isMounted = false; };
  }, [products]);

  if (products.length === 0) return null;

  const isComparison = products.length > 1;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fade-in flex flex-col">
        {/* Header */}
        <div className="bg-ml-yellow p-4 flex justify-between items-center sticky top-0 z-10 shrink-0 shadow-sm">
          <h2 className="text-gray-900 font-bold text-lg">
              {isComparison ? 'Comparación Inteligente' : 'Análisis del Producto'}
          </h2>
          <button 
            onClick={onClose}
            className="text-gray-800 hover:text-black font-bold text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          
          {/* AI Verdict Box */}
          <div className="mb-8 bg-blue-50 border border-blue-100 rounded-lg p-5 relative overflow-hidden shadow-inner">
            {/* Background Icon Decoration */}
            <div className="absolute top-0 right-0 -mt-2 -mr-4 text-blue-100 opacity-60 pointer-events-none">
                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>
            </div>
            
            <div className="relative z-10">
                <h3 className="text-[#2D3277] font-extrabold flex items-center gap-2 mb-2 uppercase tracking-wide text-sm">
                    <span className="text-xl">🤖</span> 
                    {isComparison ? 'Veredicto de cachAI:' : '¿Vale la pena?'}
                </h3>
                
                {loadingAdvice ? (
                    <div className="flex items-center gap-2 text-gray-500 animate-pulse min-h-[40px]">
                        <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-75"></div>
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-150"></div>
                        </div>
                        <span className="text-sm font-medium">
                            {isComparison ? 'Analizando características y valor...' : 'Investigando opiniones reales...'}
                        </span>
                    </div>
                ) : (
                    <>
                        <p className="text-gray-800 text-base leading-relaxed font-medium mb-3">
                            {advice || "Ups, la IA está tímida hoy. ¡Pero tú decides mejor!"}
                        </p>
                        
                        {/* Sources List */}
                        {sources.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-blue-200/50">
                                <span className="text-[10px] text-gray-500 font-bold uppercase mb-1 block">Fuentes consultadas:</span>
                                <div className="flex flex-wrap gap-2">
                                    {sources.map((s, idx) => (
                                        <a 
                                            key={idx} 
                                            href={s.uri} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="text-[10px] bg-white text-blue-600 px-2 py-1 rounded border border-blue-100 hover:border-blue-300 truncate max-w-[200px] flex items-center gap-1"
                                        >
                                            <span className="w-1 h-1 rounded-full bg-green-500"></span>
                                            {s.title}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
          </div>

          <div className={`grid ${isComparison ? 'grid-cols-2' : 'grid-cols-1 max-w-md mx-auto'} gap-4 md:gap-8 relative`}>
             {/* Vertical divider only for comparison */}
            {isComparison && (
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2 hidden md:block"></div>
            )}

            {products.map((p) => (
              <div key={p.id} className="flex flex-col">
                <div className="relative group mb-4 bg-white p-2 rounded">
                    <button 
                        onClick={() => onRemove(p.id)}
                        className="absolute -top-3 -right-3 bg-white text-gray-400 border border-gray-200 rounded-full w-8 h-8 flex items-center justify-center hover:text-red-500 hover:border-red-500 transition-colors shadow-sm z-10"
                        title="Sacar de la vista"
                    >
                        &times;
                    </button>
                    <img src={p.imageUrl} alt={p.name} className="w-32 h-32 md:w-48 md:h-48 object-contain mx-auto mix-blend-multiply" />
                </div>
                
                <h3 className="font-semibold text-gray-800 mb-6 text-sm md:text-base h-10 md:h-12 overflow-hidden text-center leading-tight px-2" title={p.name}>
                    {p.name}
                </h3>
                
                <div className="space-y-3 text-xs md:text-sm px-2">
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Categoría</span>
                        <span className="font-medium text-right">{p.category}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Envío</span>
                        <span className={`font-medium text-right ${p.specs.shipping.includes('Gratis') ? 'text-green-600' : 'text-gray-800'}`}>
                            {p.specs.shipping}
                        </span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Garantía</span>
                        <span className="font-medium text-right">{p.specs.warranty}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Condición</span>
                        <span className="font-medium text-right">{p.specs.condition}</span>
                    </div>
                </div>

                <a 
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full bg-ml-blue text-white py-3 rounded-md font-semibold text-center hover:bg-blue-600 transition-colors shadow-md text-sm md:text-base"
                >
                  Ver en Mercado Libre
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonModal;
