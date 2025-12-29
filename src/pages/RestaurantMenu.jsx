import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { doc, getDoc, collection, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useCart } from '../context/CartContext';
import { Star, Clock, ChevronLeft, Plus, Minus, ShoppingBag } from 'lucide-react';

const RestaurantMenu = () => {
    const { id } = useParams();
    const [restaurant, setRestaurant] = useState(null);
    const [menu, setMenu] = useState([]);
    const [loading, setLoading] = useState(true);
    const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart();

    useEffect(() => {
        const fetchRestaurant = async () => {
            try {
                // Fetch restaurant details
                const restaurantDoc = await getDoc(doc(db, 'restaurants', id));
                if (restaurantDoc.exists()) {
                    setRestaurant({ id: restaurantDoc.id, ...restaurantDoc.data() });
                }

                // Listen to menu items
                const menuRef = collection(db, 'restaurants', id, 'menu');
                const unsubscribe = onSnapshot(menuRef, (snapshot) => {
                    const menuItems = snapshot.docs.map(doc => ({
                        id: doc.id,
                        ...doc.data()
                    }));
                    setMenu(menuItems);
                    setLoading(false);
                });

                return () => unsubscribe();
            } catch (error) {
                console.error('Error fetching restaurant:', error);
                setLoading(false);
            }
        };

        fetchRestaurant();
    }, [id]);

    const getItemQuantity = (itemId) => {
        const item = cartItems.find((i) => i.id === itemId);
        return item ? item.quantity : 0;
    };

    const handleAddRemove = (item, action) => {
        if (action === 'add') {
            addToCart(item);
        } else if (action === 'decrease') {
            const qty = getItemQuantity(item.id);
            if (qty === 1) {
                removeFromCart(item.id);
            } else {
                updateQuantity(item.id, 'decrease');
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    <p className="mt-4 text-gray-600">Loading menu...</p>
                </div>
            </div>
        );
    }

    if (!restaurant) {
        return <div className="text-center py-20 text-xl">Restaurant not found</div>;
    }

    return (
        <div className="min-h-screen pb-20">
            {/* Header */}
            <div className="bg-gray-900 text-white py-12 px-4 relative">
                <div className="max-w-4xl mx-auto z-10 relative">
                    <Link to="/" className="inline-flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
                        <ChevronLeft className="h-5 w-5 mr-1" />
                        Back to Home
                    </Link>
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
                        <img
                            src={restaurant.image}
                            alt={restaurant.name}
                            className="w-32 h-32 md:w-40 md:h-40 rounded-xl object-cover shadow-2xl border-4 border-white/10"
                        />
                        <div className="space-y-2">
                            <h1 className="text-4xl font-bold font-['Outfit']">{restaurant.name}</h1>
                            <p className="text-gray-400 text-lg">{restaurant.cuisine}</p>
                            <div className="flex items-center justify-center md:justify-start gap-4 mt-4">
                                <div className="flex items-center gap-1 bg-green-600 px-2 py-1 rounded text-white font-bold">
                                    <Star className="h-4 w-4 fill-current" />
                                    {restaurant.rating}
                                </div>
                                <div className="flex items-center gap-1 text-gray-300">
                                    <Clock className="h-4 w-4" />
                                    {restaurant.time}
                                </div>
                                <div className="text-gray-300">
                                    {restaurant.costForTwo} for two
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="absolute inset-0 bg-black/40 z-0"></div>
                <img
                    src={restaurant.image}
                    className="absolute inset-0 w-full h-full object-cover z-[-1] opacity-20 blur-sm"
                />
            </div>

            {/* Menu */}
            <div className="max-w-3xl mx-auto px-4 py-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">Menu</h2>
                {menu.length === 0 ? (
                    <p className="text-center text-gray-500 py-10">No menu items available</p>
                ) : (
                    <div className="space-y-8">
                        {menu.map((item) => {
                            const quantity = getItemQuantity(item.id);

                            return (
                                <div key={item.id} className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-6 border-b border-gray-100 pb-8 last:border-0 hover:bg-white p-4 rounded-xl transition-colors">
                                    <div className="flex-1 space-y-2 text-center sm:text-left">
                                        <div className="flex items-center justify-center sm:justify-start gap-2">
                                            {item.isVeg ? (
                                                <span className="border border-green-600 p-0.5 rounded-sm flex items-center justify-center w-4 h-4" title="Veg">
                                                    <span className="bg-green-600 rounded-full w-2 h-2"></span>
                                                </span>
                                            ) : (
                                                <span className="border border-red-600 p-0.5 rounded-sm flex items-center justify-center w-4 h-4" title="Non-Veg">
                                                    <span className="bg-red-600 rounded-full w-2 h-2"></span>
                                                </span>
                                            )}
                                            <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                                        </div>
                                        <p className="text-gray-700 font-medium">₹{item.price}</p>
                                        <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                                    </div>

                                    <div className="relative w-32 flex-shrink-0 flex flex-col items-center gap-2">
                                        <div className="w-32 h-28 rounded-lg overflow-hidden shadow-md">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>

                                        <div className="absolute -bottom-3 shadow-lg bg-white rounded-lg border border-gray-100 font-bold overflow-hidden w-24 flex items-center justify-between">
                                            {quantity === 0 ? (
                                                <button
                                                    onClick={() => handleAddRemove(item, 'add')}
                                                    className="w-full py-2 text-green-600 uppercase text-sm hover:bg-gray-50"
                                                >
                                                    Add
                                                </button>
                                            ) : (
                                                <>
                                                    <button
                                                        onClick={() => handleAddRemove(item, 'decrease')}
                                                        className="w-1/3 py-2 text-gray-500 hover:text-green-600 hover:bg-gray-50 flex justify-center"
                                                    >
                                                        <Minus className="h-4 w-4" />
                                                    </button>
                                                    <span className="w-1/3 text-center text-green-600 text-sm">{quantity}</span>
                                                    <button
                                                        onClick={() => handleAddRemove(item, 'add')}
                                                        className="w-1/3 py-2 text-gray-500 hover:text-green-600 hover:bg-gray-50 flex justify-center"
                                                    >
                                                        <Plus className="h-4 w-4" />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {cartItems.length > 0 && (
                <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] lg:hidden z-40">
                    <Link to="/cart" className="btn-primary w-full flex justify-between items-center py-3">
                        <span className="flex items-center gap-2">
                            <span className="bg-white/20 px-2 py-0.5 rounded text-sm">{cartItems.reduce((acc, i) => acc + i.quantity, 0)} items</span>
                        </span>
                        <span className="flex items-center gap-1 font-bold">
                            View Cart <ShoppingBag className="h-5 w-5" />
                        </span>
                    </Link>
                </div>
            )}
        </div>
    );
};

export default RestaurantMenu;
