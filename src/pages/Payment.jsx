import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CreditCard, Lock, DollarSign } from 'lucide-react';

const Payment = () => {
    const { getCartTotal, clearCart, cartItems } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [inputAmount, setInputAmount] = useState('');
    const [error, setError] = useState('');
    const [processing, setProcessing] = useState(false);

    // Recalculate total logic
    const totalAmount = getCartTotal();
    const tax = totalAmount * 0.05; // 5% tax
    const deliveryFee = 40;
    const grandTotal = totalAmount + tax + deliveryFee;

    const handlePayment = async (e) => {
        e.preventDefault();
        setError('');

        if (parseFloat(inputAmount) === parseFloat(grandTotal.toFixed(2))) {
            setProcessing(true);

            try {
                // Create order in Firestore
                await addDoc(collection(db, 'orders'), {
                    userId: user.uid,
                    userEmail: user.email,
                    userName: user.name,
                    items: cartItems,
                    itemTotal: totalAmount,
                    tax: tax,
                    deliveryFee: deliveryFee,
                    grandTotal: grandTotal,
                    status: 'confirmed',
                    createdAt: new Date().toISOString(),
                    paymentMethod: 'dummy'
                });

                // Clear cart
                await clearCart();

                // Navigate to success page
                navigate('/success');
            } catch (error) {
                console.error('Error creating order:', error);
                setError('Failed to process order. Please try again.');
                setProcessing(false);
            }
        } else {
            setError(`Please enter the exact amount: ₹${grandTotal.toFixed(2)}`);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 bg-gray-50">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
                <div className="text-center space-y-2">
                    <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CreditCard className="h-8 w-8 text-green-600" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">Payment Gateway</h1>
                    <p className="text-gray-500">Secure (Dummy) Payment</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-center">
                    <p className="text-sm text-gray-500 mb-1">Total Amount to Pay</p>
                    <p className="text-3xl font-bold text-gray-900">₹{grandTotal.toFixed(2)}</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handlePayment} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Enter Amount</label>
                        <div className="relative">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="number"
                                step="0.01"
                                value={inputAmount}
                                onChange={(e) => setInputAmount(e.target.value)}
                                className="input-field pl-10 text-lg font-bold"
                                placeholder={grandTotal.toFixed(2)}
                                disabled={processing}
                            />
                        </div>
                        <p className="text-xs text-gray-400">Type the exact total amount to simulate success.</p>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full btn-primary flex items-center justify-center gap-2 py-3 mt-4"
                    >
                        {processing ? (
                            <>
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                Processing...
                            </>
                        ) : (
                            <>
                                <Lock className="h-4 w-4" /> Pay Now
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Payment;
