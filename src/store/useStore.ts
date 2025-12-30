import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Book, User } from '../types';

interface StoreState {
    cart: CartItem[];
    user: User | null;
    addToCart: (book: Book) => void;
    removeFromCart: (bookId: number) => void;
    updateQuantity: (bookId: number, quantity: number) => void;
    clearCart: () => void;
    login: (username: string) => void;
    logout: () => void;
}

export const useStore = create<StoreState>()(
    persist(
        (set) => ({
            cart: [],
            user: null,
            addToCart: (book) =>
                set((state) => {
                    const existingItem = state.cart.find((item) => item.id === book.id);
                    if (existingItem) {
                        return {
                            cart: state.cart.map((item) =>
                                item.id === book.id
                                    ? { ...item, quantity: item.quantity + 1 }
                                    : item
                            ),
                        };
                    }
                    return { cart: [...state.cart, { ...book, quantity: 1 }] };
                }),
            removeFromCart: (bookId) =>
                set((state) => ({
                    cart: state.cart.filter((item) => item.id !== bookId),
                })),
            updateQuantity: (bookId, quantity) =>
                set((state) => ({
                    cart: state.cart.map((item) =>
                        item.id === bookId ? { ...item, quantity: Math.max(0, quantity) } : item
                    ).filter(item => item.quantity > 0),
                })),
            clearCart: () => set({ cart: [] }),
            login: (username) => set({ user: { username, email: `${username}@example.com` } }),
            logout: () => set({ user: null }),
        }),
        {
            name: 'sreyas-store',
        }
    )
);
