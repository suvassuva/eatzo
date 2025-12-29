import { createContext, useContext, useState, useEffect } from 'react';
import { doc, setDoc, onSnapshot, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const { user } = useAuth();

    // Sync cart with Firestore when user changes
    useEffect(() => {
        if (!user) {
            setCartItems([]);
            return;
        }

        // Listen to cart changes in Firestore
        const cartRef = doc(db, 'carts', user.uid);
        const unsubscribe = onSnapshot(cartRef, (doc) => {
            if (doc.exists()) {
                setCartItems(doc.data().items || []);
            } else {
                setCartItems([]);
            }
        });

        return () => unsubscribe();
    }, [user]);

    // Save cart to Firestore whenever it changes
    const saveCartToFirestore = async (items) => {
        if (!user) return;

        try {
            const cartRef = doc(db, 'carts', user.uid);
            if (items.length === 0) {
                await deleteDoc(cartRef);
            } else {
                await setDoc(cartRef, {
                    items,
                    updatedAt: new Date().toISOString()
                });
            }
        } catch (error) {
            console.error('Error saving cart:', error);
        }
    };

    const addToCart = (item) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((i) => i.id === item.id);
            let newItems;

            if (existingItem) {
                newItems = prevItems.map((i) =>
                    i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                );
            } else {
                newItems = [...prevItems, { ...item, quantity: 1 }];
            }

            saveCartToFirestore(newItems);
            return newItems;
        });
    };

    const removeFromCart = (itemId) => {
        setCartItems((prevItems) => {
            const newItems = prevItems.filter((i) => i.id !== itemId);
            saveCartToFirestore(newItems);
            return newItems;
        });
    };

    const updateQuantity = (itemId, action) => {
        setCartItems((prevItems) => {
            const newItems = prevItems.map((item) => {
                if (item.id === itemId) {
                    if (action === 'increase') {
                        return { ...item, quantity: item.quantity + 1 };
                    } else if (action === 'decrease') {
                        return { ...item, quantity: item.quantity - 1 };
                    }
                }
                return item;
            }).filter(item => item.quantity > 0);

            saveCartToFirestore(newItems);
            return newItems;
        });
    };

    const clearCart = async () => {
        setCartItems([]);
        if (user) {
            try {
                await deleteDoc(doc(db, 'carts', user.uid));
            } catch (error) {
                console.error('Error clearing cart:', error);
            }
        }
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                getCartTotal,
                getCartCount,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
