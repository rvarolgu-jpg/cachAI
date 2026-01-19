export interface Product {
  id: string;
  name: string;
  url: string;
  price: number;
  category: Category;
  imageUrl: string;
  specs: {
    shipping: string;
    condition: string;
    warranty: string;
  };
}

export enum Category {
  TECNOLOGIA = 'Tecnología',
  HOGAR = 'Hogar',
  HERRAMIENTAS = 'Herramientas',
  VEHICULOS = 'Vehículos',
  OTROS = 'Otros',
  SUPERMERCADO = 'Supermercado'
}

export interface ComparisonModalProps {
  products: Product[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

export interface FavoritesModalProps {
  favorites: Product[];
  onClose: () => void;
  onRemove: (id: string) => void;
}

export interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  isFavorite: boolean;
  onToggleCompare: (product: Product) => void;
  onToggleFavorite: (product: Product) => void;
  onPriceUpdate: (id: string, newPrice: number, newImage?: string) => void;
}

export interface GroundingSource {
  title: string;
  uri: string;
}