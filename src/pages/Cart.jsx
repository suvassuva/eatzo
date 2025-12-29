import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();
    const navigate = useNavigate();

    const totalAmount = getCartTotal();
    const tax = totalAmount * 0.05; // 5% tax
    const deliveryFee = 40;
    const grandTotal = totalAmount + tax + deliveryFee;

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
                <div className="bg-gray-100 p-6 rounded-full">
                    <ShoppingBag className="h-12 w-12 text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Your cart is empty</h2>
                <p className="text-gray-500">Looks like you haven't added anything to your cart yet.</p>
                <Link to="/" className="btn-primary mt-4">
                    Start Ordering
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-8 font-['Outfit']">Your Cart</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items List */}
                <div className="flex-grow space-y-4">
                    {cartItems.map((item) => (
                        <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                            <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />

                            <div className="flex-grow">
                                <h3 className="font-bold text-gray-900">{item.name}</h3>
                                <p className="text-gray-500 text-sm">₹{item.price}</p>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="flex items-center border border-gray-200 rounded-lg">
                                    <button
                                        onClick={() => updateQuantity(item.id, 'decrease')}
                                        className="p-2 hover:bg-gray-50 text-gray-600"
                                    >
                                        <Minus className="h-4 w-4" />
                                    </button>
                                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 'increase')}
                                        className="p-2 hover:bg-gray-50 text-green-600"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bill Details */}
                <div className="lg:w-96 flex-shrink-0">
                    <div className="bg-white p-6 rounded-xl shadow-card sticky top-24">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Bill Details</h2>

                        <div className="space-y-3 text-sm border-b border-gray-100 pb-4 mb-4">
                            <div className="flex justify-between text-gray-600">
                                <span>Item Total</span>
                                <span>₹{totalAmount}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Delivery Fee</span>
                                <span>₹{deliveryFee}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax (5%)</span>
                                <span>₹{tax.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center font-bold text-lg text-gray-900 mb-6">
                            <span>To Pay</span>
                            <span>₹{grandTotal.toFixed(2)}</span>
                        </div>

                        <button
                            onClick={() => navigate('/payment')}
                            className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                        >
                            Proceed to Checkout <ArrowRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
