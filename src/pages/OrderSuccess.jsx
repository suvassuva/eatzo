import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const OrderSuccess = () => {
    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 bg-gray-50">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-12 text-center space-y-6">
                <div className="flex justify-center">
                    <CheckCircle className="h-24 w-24 text-green-500 animate-bounce" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-3xl font-bold text-gray-900">Order Placed!</h1>
                    <p className="text-gray-500 text-lg">Your delicious food is on its way.</p>
                </div>

                <div className="pt-6">
                    <Link to="/" className="btn-primary w-full block py-3">
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
