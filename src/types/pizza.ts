export interface Pizza {
  id: string;
  name: string;
  price: number;
  ingredients: string[];
  category: 'classic' | 'specialty' | 'vegetarian';
  imageUrl: string;
  description: string;
  isVegetarian: boolean;
}

export interface OrderItem {
  pizza: Pizza;
  quantity: number;
  lineTotal: number;
  discount: number;
  discountedTotal: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  totalDiscount: number;
  finalTotal: number;
  timestamp: string;
}

export type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc';

export interface FilterState {
  search: string;
  category: string;
  isVegetarian: boolean | null;
  maxPrice: number | null;
  ingredient: string;
}
