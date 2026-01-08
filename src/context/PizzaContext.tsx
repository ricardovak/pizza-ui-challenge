import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Pizza, OrderItem, Order, FilterState, SortOption } from '@/types/pizza';
import pizzasData from '@/data/pizzas.json';

// Discount: 10% off when ordering 3+ of the same pizza
const DISCOUNT_THRESHOLD = 3;
const DISCOUNT_PERCENT = 0.1;

interface State {
  pizzas: Pizza[];
  orderItems: OrderItem[];
  orders: Order[];
  filters: FilterState;
  sortOption: SortOption;
}

type Action =
  | { type: 'ADD_PIZZA'; payload: Pizza }
  | { type: 'ADD_TO_ORDER'; payload: { pizza: Pizza; quantity: number } }
  | { type: 'UPDATE_QUANTITY'; payload: { pizzaId: string; quantity: number } }
  | { type: 'REMOVE_FROM_ORDER'; payload: string }
  | { type: 'CLEAR_ORDER' }
  | { type: 'CONFIRM_ORDER' }
  | { type: 'SET_FILTERS'; payload: Partial<FilterState> }
  | { type: 'SET_SORT'; payload: SortOption }
  | { type: 'LOAD_ORDERS'; payload: Order[] };

/**
 * Calculate line item totals with discount logic.
 * Discount: 10% off when ordering 3+ of the same pizza.
 */
function calculateOrderItem(pizza: Pizza, quantity: number): OrderItem {
  const lineTotal = pizza.price * quantity;
  const discount = quantity >= DISCOUNT_THRESHOLD ? lineTotal * DISCOUNT_PERCENT : 0;
  const discountedTotal = lineTotal - discount;

  return {
    pizza,
    quantity,
    lineTotal,
    discount,
    discountedTotal,
  };
}

function generateOrderId(): string {
  return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

const initialFilters: FilterState = {
  search: '',
  category: '',
  isVegetarian: null,
  maxPrice: null,
  ingredient: '',
};

const initialState: State = {
  pizzas: pizzasData as Pizza[],
  orderItems: [],
  orders: [],
  filters: initialFilters,
  sortOption: 'name-asc',
};

function pizzaReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_PIZZA':
      return {
        ...state,
        pizzas: [...state.pizzas, action.payload],
      };

    case 'ADD_TO_ORDER': {
      const { pizza, quantity } = action.payload;
      const existingIndex = state.orderItems.findIndex(
        (item) => item.pizza.id === pizza.id
      );

      if (existingIndex >= 0) {
        // Merge quantities
        const updatedItems = [...state.orderItems];
        const newQuantity = updatedItems[existingIndex].quantity + quantity;
        updatedItems[existingIndex] = calculateOrderItem(pizza, newQuantity);
        return { ...state, orderItems: updatedItems };
      }

      return {
        ...state,
        orderItems: [...state.orderItems, calculateOrderItem(pizza, quantity)],
      };
    }

    case 'UPDATE_QUANTITY': {
      const { pizzaId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          orderItems: state.orderItems.filter((item) => item.pizza.id !== pizzaId),
        };
      }

      return {
        ...state,
        orderItems: state.orderItems.map((item) =>
          item.pizza.id === pizzaId
            ? calculateOrderItem(item.pizza, quantity)
            : item
        ),
      };
    }

    case 'REMOVE_FROM_ORDER':
      return {
        ...state,
        orderItems: state.orderItems.filter((item) => item.pizza.id !== action.payload),
      };

    case 'CLEAR_ORDER':
      return { ...state, orderItems: [] };

    case 'CONFIRM_ORDER': {
      if (state.orderItems.length === 0) return state;

      const subtotal = state.orderItems.reduce((sum, item) => sum + item.lineTotal, 0);
      const totalDiscount = state.orderItems.reduce((sum, item) => sum + item.discount, 0);
      const finalTotal = state.orderItems.reduce((sum, item) => sum + item.discountedTotal, 0);

      const newOrder: Order = {
        id: generateOrderId(),
        items: [...state.orderItems],
        subtotal,
        totalDiscount,
        finalTotal,
        timestamp: new Date().toISOString(),
      };

      const updatedOrders = [...state.orders, newOrder];
      
      // Persist to localStorage
      localStorage.setItem('pizza-orders', JSON.stringify(updatedOrders));

      return {
        ...state,
        orders: updatedOrders,
        orderItems: [],
      };
    }

    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case 'SET_SORT':
      return { ...state, sortOption: action.payload };

    case 'LOAD_ORDERS':
      return { ...state, orders: action.payload };

    default:
      return state;
  }
}

interface PizzaContextType {
  state: State;
  addPizza: (pizza: Pizza) => void;
  addToOrder: (pizza: Pizza, quantity: number) => void;
  updateQuantity: (pizzaId: string, quantity: number) => void;
  removeFromOrder: (pizzaId: string) => void;
  clearOrder: () => void;
  confirmOrder: () => boolean;
  setFilters: (filters: Partial<FilterState>) => void;
  setSortOption: (option: SortOption) => void;
  getFilteredPizzas: () => Pizza[];
  getOrderTotals: () => { subtotal: number; totalDiscount: number; finalTotal: number };
  getPizzaById: (id: string) => Pizza | undefined;
}

const PizzaContext = createContext<PizzaContextType | undefined>(undefined);

export function PizzaProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(pizzaReducer, initialState);

  // Load orders from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem('pizza-orders');
    if (savedOrders) {
      try {
        const orders = JSON.parse(savedOrders) as Order[];
        dispatch({ type: 'LOAD_ORDERS', payload: orders });
      } catch (e) {
        console.error('Failed to load orders from localStorage');
      }
    }
  }, []);

  const addPizza = (pizza: Pizza) => {
    dispatch({ type: 'ADD_PIZZA', payload: pizza });
  };

  const addToOrder = (pizza: Pizza, quantity: number) => {
    dispatch({ type: 'ADD_TO_ORDER', payload: { pizza, quantity } });
  };

  const updateQuantity = (pizzaId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { pizzaId, quantity } });
  };

  const removeFromOrder = (pizzaId: string) => {
    dispatch({ type: 'REMOVE_FROM_ORDER', payload: pizzaId });
  };

  const clearOrder = () => {
    dispatch({ type: 'CLEAR_ORDER' });
  };

  const confirmOrder = (): boolean => {
    if (state.orderItems.length === 0) return false;
    dispatch({ type: 'CONFIRM_ORDER' });
    return true;
  };

  const setFilters = (filters: Partial<FilterState>) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const setSortOption = (option: SortOption) => {
    dispatch({ type: 'SET_SORT', payload: option });
  };

  /**
   * Returns filtered and sorted pizzas based on current state.
   */
  const getFilteredPizzas = (): Pizza[] => {
    let filtered = [...state.pizzas];

    const { search, category, isVegetarian, maxPrice, ingredient } = state.filters;

    // Filter by search
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchLower)
      );
    }

    // Filter by category
    if (category) {
      filtered = filtered.filter((p) => p.category === category);
    }

    // Filter by vegetarian
    if (isVegetarian !== null) {
      filtered = filtered.filter((p) => p.isVegetarian === isVegetarian);
    }

    // Filter by max price
    if (maxPrice !== null) {
      filtered = filtered.filter((p) => p.price <= maxPrice);
    }

    // Filter by ingredient
    if (ingredient) {
      const ingLower = ingredient.toLowerCase();
      filtered = filtered.filter((p) =>
        p.ingredients.some((ing) => ing.toLowerCase().includes(ingLower))
      );
    }

    // Sort
    switch (state.sortOption) {
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
    }

    return filtered;
  };

  const getOrderTotals = () => {
    const subtotal = state.orderItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const totalDiscount = state.orderItems.reduce((sum, item) => sum + item.discount, 0);
    const finalTotal = state.orderItems.reduce((sum, item) => sum + item.discountedTotal, 0);
    return { subtotal, totalDiscount, finalTotal };
  };

  const getPizzaById = (id: string): Pizza | undefined => {
    return state.pizzas.find((p) => p.id === id);
  };

  return (
    <PizzaContext.Provider
      value={{
        state,
        addPizza,
        addToOrder,
        updateQuantity,
        removeFromOrder,
        clearOrder,
        confirmOrder,
        setFilters,
        setSortOption,
        getFilteredPizzas,
        getOrderTotals,
        getPizzaById,
      }}
    >
      {children}
    </PizzaContext.Provider>
  );
}

export function usePizza() {
  const context = useContext(PizzaContext);
  if (context === undefined) {
    throw new Error('usePizza must be used within a PizzaProvider');
  }
  return context;
}
