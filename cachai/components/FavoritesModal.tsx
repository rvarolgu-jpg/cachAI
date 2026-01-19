import React from 'react';
import { FavoritesModalProps } from '../types';

const FavoritesModal: React.FC<FavoritesModalProps> = ({ favorites, onClose, onRemove }) => {
  
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col relative">
        {/* Header */}
        <div className="bg-ml-yellow p-4 flex justify-between items-center shrink-0 shadow-sm z-10">
          <div className="flex items-center gap-2">
            <span className="text-2xl">❤️</span>
            <h2 className="text-gray-900 font-bold text-lg md:text-xl">
               Tus Joyitas Guardadas
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-800 hover:text-black font-bold text-3xl leading-none px-2"
          >
            &times;
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-4 md:p-6 bg-[#ebebeb] flex-grow">
          
          {favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="text-6xl mb-4 opacity-50">💔</div>
                <h3 className="text-xl font-bold text-gray-600">No has guardado na' todavía</h3>
                <p className="text-gray-500 mt-2">Dale click al corazón en los productos que te tincan pa' verlos acá.</p>
                <button 
                    onClick={onClose}
                    className="mt-6 bg-ml-blue text-white px-6 py-2 rounded-full font-bold hover:bg-blue-600 transition-colors"
                >
                    Ir a buscar
                </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
               {favorites.map((p) => (
                   <div key={p.id} className="bg-white rounded-lg shadow-sm border border-gray-100 flex p-4 gap-4 relative group">
                        <button 
                            onClick={() => onRemove(p.id)}
                            className="absolute top-2 right-2 text-gray-300 hover:text-red-500 transition-colors"
                            title="Eliminar de favoritos"
                        >
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>

                        <div className="w-24 h-24 shrink-0 bg-white rounded flex items-center justify-center">
                             <img src={p.imageUrl} alt={p.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                        </div>
                        
                        <div className="flex flex-col justify-between flex-grow pt-1">
                            <div>
                                <h4 className="text-sm text-gray-800 line-clamp-3 leading-tight font-medium mb-1 pr-6">
                                    {p.name}
                                </h4>
                                {p.specs.shipping.includes('Gratis') && (
                                    <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded inline-block mt-1">
                                        Envío Gratis
                                    </span>
                                )}
                            </div>
                            
                            <a 
                                href={p.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-ml-blue font-semibold hover:underline mt-2 inline-block"
                            >
                                Ver en Mercado Libre →
                            </a>
                        </div>
                   </div>
               ))}
            </div>
          )}
        </div>
        
        {favorites.length > 0 && (
            <div className="bg-white p-4 text-center border-t border-gray-200 text-xs text-gray-500">
                Estos productos quedan guardados en tu navegador pa' que no se te pierdan.
            </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesModal;