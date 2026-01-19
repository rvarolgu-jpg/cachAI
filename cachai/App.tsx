
import React, { useState, useEffect } from 'react';
import { PRODUCT_DB } from './constants';
import ProductCard from './components/ProductCard';
import ContactForm from './components/ContactForm';
import ComparisonModal from './components/ComparisonModal';
import FavoritesModal from './components/FavoritesModal';
import { Product, GroundingSource } from './types';
import { findSmartMatches } from './services/ai';
import { fetchProductsFromSheet } from './services/sheets';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Favorites State
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  // Data State
  const [catalog, setCatalog] = useState<Product[]>(PRODUCT_DB);
  const [usingSheet, setUsingSheet] = useState(false);
  const [isUpdatingDB, setIsUpdatingDB] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  
  // App States
  const [viewState, setViewState] = useState<'landing' | 'loading' | 'results'>('landing');
  const [aiMessage, setAiMessage] = useState('');
  const [aiRecommendation, setAiRecommendation] = useState('');
  const [aiSources, setAiSources] = useState<GroundingSource[]>([]);
  const [searchMethod, setSearchMethod] = useState<'ai' | null>(null);

  const refreshDatabase = async () => {
    setIsUpdatingDB(true);
    const sheetProducts = await fetchProductsFromSheet();
    if (sheetProducts.length > 0) {
        setCatalog(sheetProducts);
        setUsingSheet(true);
        setLastUpdated(new Date());
        console.log(`📚 Base de datos actualizada: ${sheetProducts.length} productos.`);
    } else {
        console.log("⚠️ No se cargaron productos del Sheet (o está vacío), usando local.");
    }
    setIsUpdatingDB(false);
  };

  useEffect(() => {
    refreshDatabase();
  }, []);

  useEffect(() => {
    try {
        // Actualizamos key para el nuevo nombre
        const savedFavorites = localStorage.getItem('cachai_favorites');
        if (savedFavorites) {
            setFavorites(JSON.parse(savedFavorites));
        } else {
            // Migración simple: si existía el antiguo, lo intentamos cargar
            const oldFavorites = localStorage.getItem('klaro_favorites');
            if (oldFavorites) setFavorites(JSON.parse(oldFavorites));
        }
    } catch (e) {
        console.error("Error cargando favoritos", e);
    }
  }, []);

  useEffect(() => {
      localStorage.setItem('cachai_favorites', JSON.stringify(favorites));
  }, [favorites]);


  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchTerm.trim()) return;

    setViewState('loading');
    setAiRecommendation(''); 
    setAiSources([]);
    setSearchMethod(null);
    setAiMessage('');
    
    try {
      // 1. Búsqueda EXCLUSIVA con IA
      // Si la IA no devuelve IDs, asumimos que NO existe.
      const { ids: matchingIds, recommendation, sources } = await findSmartMatches(searchTerm, catalog);
      
      let results: Product[] = [];
      
      if (matchingIds.length > 0) {
        // Filtramos para asegurarnos que los IDs realmente existan en el catálogo actual
        results = matchingIds
          .map(id => catalog.find(p => p.id === id))
          .filter((p): p is Product => p !== undefined);
          
        if (results.length > 0) {
            setSearchMethod('ai');
            setAiMessage(`¡Caché! Esto encontré con Inteligencia Artificial para "${searchTerm}":`);
            setAiRecommendation(recommendation);
            setAiSources(sources);
        }
      } 
      
      setDisplayedProducts(results);
      setViewState('results');

    } catch (error) {
      console.error("Error searching", error);
      setDisplayedProducts([]);
      setViewState('results');
    }
  };

  const toggleCompare = (product: Product) => {
    setCompareList(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 2) {
        alert("¡Pará un poco! Solo puedes comparar 2 productos a la vez.");
        return prev;
      }
      return [...prev, product];
    });
  };

  const toggleFavorite = (product: Product) => {
      setFavorites(prev => {
          const exists = prev.find(p => p.id === product.id);
          if (exists) {
              return prev.filter(p => p.id !== product.id);
          }
          return [...prev, product];
      });
  };

  const isFavorite = (id: string) => !!favorites.find(p => p.id === id);

  const removeFromCompare = (id: string) => {
      setCompareList(prev => prev.filter(p => p.id !== id));
      if (compareList.length <= 1) setIsModalOpen(false);
  };
  
  const removeFromFavorites = (id: string) => {
      setFavorites(prev => prev.filter(p => p.id !== id));
  };

  const resetSearch = () => {
      setSearchTerm('');
      setViewState('landing');
      setDisplayedProducts([]);
      setAiRecommendation('');
      setAiSources([]);
  };

  const handlePriceUpdate = (id: string, newPrice: number, newImage?: string) => {
    const updateList = (list: Product[]) => list.map(p => {
        if (p.id === id) {
            return { ...p, price: newPrice, imageUrl: newImage || p.imageUrl };
        }
        return p;
    });

    setDisplayedProducts(prev => updateList(prev));
    setCompareList(prev => updateList(prev));
    setFavorites(prev => updateList(prev));
    setCatalog(prev => updateList(prev));
  };

  const hasApiKey = !!process.env.API_KEY;

  // --- VIEW: LOADING ---
  if (viewState === 'loading') {
      return (
          <div className="min-h-screen bg-ml-yellow flex flex-col items-center justify-center p-4">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-ml-blue mb-4"></div>
              <h2 className="text-xl font-bold text-[#2D3277] animate-pulse">Pensando...</h2>
              <p className="text-[#2D3277]/80 mt-2 font-medium">Revisando el catálogo...</p>
              {usingSheet && (
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full mt-2 font-bold flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                      Conectado a Excel
                  </span>
              )}
          </div>
      );
  }

  // --- VIEW: LANDING ---
  if (viewState === 'landing') {
      return (
        <div className="min-h-screen bg-ml-yellow flex flex-col">
            <main className="flex-grow flex flex-col items-center justify-center px-4 -mt-20">
                <div className="flex items-start gap-1 select-none mb-10">
                    <div className="font-extrabold text-6xl md:text-8xl tracking-tighter text-[#2D3277]">
                        cach<span className="text-ml-blue drop-shadow-sm">AI</span>
                    </div>
                    <div className="text-xl md:text-2xl text-[#2D3277] border-[3px] border-[#2D3277] rounded-md px-1 font-extrabold mt-3 md:mt-5 ml-1 leading-none">
                        CL
                    </div>
                </div>

                <form onSubmit={handleSearch} className="w-full max-w-2xl relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none z-10">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400 group-focus-within:text-ml-blue transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input 
                        type="text" 
                        placeholder="¿Qué andas buscando? Ej: un refri, una cleta, un celu pa la weli..." 
                        className="w-full pl-12 pr-28 py-4 rounded-full shadow-lg text-lg bg-slate-800 text-white font-bold outline-none focus:ring-2 focus:ring-[#2D3277]/20 border-none transition-all hover:shadow-xl placeholder-gray-400"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        autoFocus
                    />
                    <button 
                        type="submit"
                        className="absolute right-2 top-2 bottom-2 bg-ml-blue text-white rounded-full px-6 font-bold hover:bg-blue-600 transition-colors shadow-sm"
                    >
                        Buscar
                    </button>
                </form>

                {/* Status Pills */}
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                     {/* Favorites Pill */}
                    {favorites.length > 0 && (
                        <button 
                            onClick={() => setIsFavoritesOpen(true)}
                            className="flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full text-[#2D3277] font-bold hover:bg-white transition-colors text-sm shadow-sm"
                        >
                            <span>❤️ Ver mis {favorites.length} favoritos</span>
                        </button>
                    )}
                    
                    {/* Database Pill */}
                    {usingSheet ? (
                         <div className="flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full text-green-800 font-bold text-sm shadow-sm border border-green-200">
                             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                             Excel Conectado
                             <button 
                                onClick={refreshDatabase} 
                                className={`ml-1 p-1 hover:bg-green-200 rounded-full transition-colors ${isUpdatingDB ? 'animate-spin' : ''}`}
                                title="Forzar actualización"
                             >
                                 ↻
                             </button>
                         </div>
                    ) : (
                         <div className="flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full text-orange-800 font-bold text-sm shadow-sm border border-orange-200" title="Configura GOOGLE_SHEETS_URL para conectar tu Excel">
                             <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                             Modo Local
                         </div>
                    )}
                </div>

                <p className="mt-8 text-[#2D3277] text-base font-medium text-center max-w-md leading-relaxed">
                    Inteligencia artificial chilena con <span className="font-bold underline">Google Search</span> para encontrar lo mejor.
                </p>
            </main>
            
            <footer className="py-6 text-center text-[#2D3277]/60 text-sm font-medium flex flex-col gap-2 items-center">
                <div className="flex items-center gap-2">
                    <span>© {new Date().getFullYear()} cachAI.</span>
                    <span className="flex items-center gap-1 bg-white/50 px-2 py-0.5 rounded-full text-[10px] border border-gray-200">
                        API: <span className={`w-2 h-2 rounded-full ${hasApiKey ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    </span>
                </div>
            </footer>
            
            {isFavoritesOpen && (
                <FavoritesModal 
                    favorites={favorites} 
                    onClose={() => setIsFavoritesOpen(false)}
                    onRemove={removeFromFavorites}
                />
            )}
        </div>
      );
  }

  // --- VIEW: RESULTS ---
  return (
    <div className="min-h-screen flex flex-col bg-[#ebebeb]">
      <header className="bg-ml-yellow shadow-md sticky top-0 z-30">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="flex items-center gap-1 select-none cursor-pointer" onClick={resetSearch}>
                <div className="font-extrabold text-2xl tracking-tighter text-[#2D3277]">
                    cach<span className="text-ml-blue drop-shadow-sm">AI</span>
                </div>
            </div>

            <form onSubmit={handleSearch} className="flex-grow w-full max-w-3xl relative">
              <input 
                type="text" 
                className="w-full px-4 py-2 rounded shadow-sm text-gray-800 outline-none focus:ring-0 placeholder-gray-400 bg-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>

            <div className="flex items-center gap-2">
                <button 
                    onClick={() => setIsFavoritesOpen(true)}
                    className="flex items-center justify-center p-2 rounded-full hover:bg-black/5 transition-colors relative text-[#2D3277]"
                    title="Ver Favoritos"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {favorites.length > 0 && (
                        <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                            {favorites.length}
                        </span>
                    )}
                </button>

                {compareList.length > 0 && (
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="hidden md:flex items-center gap-2 bg-ml-blue text-white px-4 py-2 rounded shadow hover:bg-blue-600 transition-colors ml-2"
                    >
                        <span>Comparar ({compareList.length})</span>
                    </button>
                )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 flex-grow">
        <div className="mb-6 border-b border-gray-300 pb-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-lg text-gray-800 font-medium flex items-center gap-2">
                        {aiMessage}
                        {searchMethod && (
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded border bg-purple-100 text-purple-700 border-purple-200">
                                ✨ IA
                            </span>
                        )}
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                        {displayedProducts.length} {displayedProducts.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
                    </p>
                </div>
                
                {/* Status Indicator in Results too */}
                {usingSheet && (
                     <div className="hidden md:flex flex-col items-end">
                         <span className="text-green-600 text-xs font-bold bg-green-100 px-2 py-1 rounded-full flex items-center gap-1 border border-green-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                            Excel Conectado
                            <button onClick={refreshDatabase} title="Refrescar datos" className={`ml-1 ${isUpdatingDB ? 'animate-spin' : 'hover:text-green-800'}`}>
                                ↻
                            </button>
                         </span>
                     </div>
                )}
            </div>
        </div>

        {displayedProducts.length > 0 ? (
          <>
            {/* AI Recommendation Section */}
            {aiRecommendation && (
                <div className="mb-8 bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden relative animate-fade-in">
                    <div className="bg-[#2D3277] px-6 py-4 flex items-center gap-3">
                         <div className="bg-white/10 p-2 rounded-full text-white">
                            <span className="text-2xl">⚡</span>
                         </div>
                         <div>
                            <h3 className="text-white font-bold text-lg leading-none">La Opinión de cachAI</h3>
                            <span className="text-[#aeb1d6] text-xs uppercase tracking-wide font-semibold">Resumen Experto</span>
                         </div>
                    </div>
                    <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center">
                        <div className="flex-1">
                            <p className="text-xl md:text-2xl font-light text-gray-800 leading-relaxed italic relative">
                                <span className="absolute -top-4 -left-2 text-6xl text-gray-200 font-serif select-none">"</span>
                                {aiRecommendation}
                                <span className="absolute -bottom-8 -right-2 text-6xl text-gray-200 font-serif select-none transform rotate-180">"</span>
                            </p>
                            
                            {aiSources.length > 0 && (
                                <div className="mt-6 flex flex-wrap gap-2 items-center">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider bg-gray-50 px-2 py-1 rounded">Fuentes Google:</span>
                                    {aiSources.map((s, idx) => (
                                        <a 
                                            key={idx} 
                                            href={s.uri} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="text-[10px] text-ml-blue hover:underline bg-blue-50 px-2 py-1 rounded border border-blue-100 transition-colors truncate max-w-[200px]"
                                        >
                                            {s.title}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="shrink-0 hidden md:block">
                            <div className="w-24 h-24 bg-ml-yellow rounded-full flex items-center justify-center shadow-inner border-4 border-white">
                                <span className="text-4xl filter drop-shadow-sm">😉</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-6 py-3 text-center border-t border-gray-100">
                        <p className="text-xs text-gray-500 font-medium">
                            ¿Te tinca alguno? Dale a <span className="font-bold text-[#2D3277]">"Comparar con IA"</span> pa' ver cuál te conviene más.
                        </p>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {displayedProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  isSelected={!!compareList.find(p => p.id === product.id)}
                  isFavorite={isFavorite(product.id)}
                  onToggleCompare={toggleCompare}
                  onToggleFavorite={toggleFavorite}
                  onPriceUpdate={handlePriceUpdate}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🕵️‍♂️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No lo encontramos...</h2>
            <p className="text-gray-500 mb-8">Pero tranqui, avísale al toque al jefe pa' que lo consiga.</p>
            {/* Pasamos searchTerm para pre-llenar el reporte de error */}
            <ContactForm initialProduct={searchTerm} />
          </div>
        )}

      </main>

      {compareList.length > 0 && (
          <div className="fixed bottom-4 right-4 md:hidden z-40">
              <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-ml-blue text-white rounded-full p-4 shadow-xl flex items-center gap-2 animate-bounce-short"
              >
                  <span className="font-bold">{compareList.length}</span>
                  <span className="text-xs font-semibold uppercase">Comparar</span>
              </button>
          </div>
      )}

      {isModalOpen && (
        <ComparisonModal 
            products={compareList} 
            onClose={() => setIsModalOpen(false)} 
            onRemove={removeFromCompare}
        />
      )}

      {isFavoritesOpen && (
        <FavoritesModal 
            favorites={favorites} 
            onClose={() => setIsFavoritesOpen(false)}
            onRemove={removeFromFavorites}
        />
      )}
    </div>
  );
};

export default App;
