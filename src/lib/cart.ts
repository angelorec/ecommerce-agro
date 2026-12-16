import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { HiperProduct } from './hiper/types';

export interface CartItem {
  product: HiperProduct;
  quantity: number;
  selectedWeight?: string;
  variantKey?: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  
  // Actions
  addItem: (product: HiperProduct, quantity?: number, selectedWeight?: string) => void;
  removeItem: (itemKey: string) => void;
  updateQuantity: (itemKey: string, quantity: number) => void;
  clearCart: () => void;
  setIsOpen: (isOpen: boolean) => void;
  toggleCart: () => void;
  
  // Computed (getters)
  getTotalItems: () => number;
  getSubtotal: () => number;
}

function getItemKey(item: Pick<CartItem, 'product' | 'selectedWeight' | 'variantKey'>): string {
  if (item.variantKey) return item.variantKey;
  return item.selectedWeight ? `${item.product.id}__${item.selectedWeight}` : item.product.id;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (product, quantity = 1, selectedWeight) => {
        const key = selectedWeight ? `${product.id}__${selectedWeight}` : product.id;
        set((state) => {
          const existingItem = state.items.find(item => getItemKey(item) === key);
          
          if (existingItem) {
            const newQuantity = Math.min(existingItem.quantity + quantity, product.stock);
            return {
              items: state.items.map(item => 
                getItemKey(item) === key
                  ? { ...item, quantity: newQuantity } 
                  : item
              ),
              isOpen: true // Auto open cart on add
            };
          }
          
          return {
            items: [
              ...state.items,
              {
                product,
                quantity: Math.min(quantity, product.stock),
                selectedWeight,
                variantKey: key,
              },
            ],
            isOpen: true
          };
        });
      },
      
      removeItem: (itemKey) => {
        set((state) => ({
          items: state.items.filter(item => getItemKey(item) !== itemKey)
        }));
      },
      
      updateQuantity: (itemKey, quantity) => {
        set((state) => {
          const item = state.items.find(i => getItemKey(i) === itemKey);
          if (!item) return state;
          
          const newQuantity = Math.max(1, Math.min(quantity, item.product.stock));
          
          return {
            items: state.items.map(i => 
              getItemKey(i) === itemKey
                ? { ...i, quantity: newQuantity } 
                : i
            )
          };
        });
      },
      
      clearCart: () => set({ items: [] }),
      
      setIsOpen: (isOpen) => set({ isOpen }),
      
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      
      getTotalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
      
      getSubtotal: () => get().items.reduce((total, item) => {
        const price = item.product.promotionalPrice || item.product.price;
        return total + (price * item.quantity);
      }, 0),
    }),
    {
      name: 'rancho-cart-storage',
      // Don't persist isOpen state
      partialize: (state) => ({ items: state.items }),
    }
  )
);
