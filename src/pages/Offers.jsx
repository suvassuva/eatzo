import { offers } from '../data/restaurants';
import { Tag, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const Offers = () => {
    const [copiedCode, setCopiedCode] = useState(null);

    const copyCode = (code) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4 font-['Outfit']">
                        Exclusive Offers
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Save more on your favorite meals with our special deals
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {offers.map((offer) => (
                        <div
                            key={offer.id}
                            className="bg-white rounded-xl shadow-card hover:shadow-card-hover transition-shadow p-6 border-2 border-dashed border-gray-200"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="bg-primary/10 p-3 rounded-full">
                                        <Tag className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900">{offer.title}</h3>
                                        <p className="text-gray-600 text-sm">{offer.description}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-4 mb-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Promo Code</p>
                                        <p className="text-lg font-bold text-primary font-mono">{offer.code}</p>
                                    </div>
                                    <button
                                        onClick={() => copyCode(offer.code)}
                                        className="btn-secondary flex items-center gap-2 text-sm"
                                    >
                                        {copiedCode === offer.code ? (
                                            <>
                                                <Check className="h-4 w-4" />
                                                Copied
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="h-4 w-4" />
                                                Copy
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="text-xs text-gray-500 space-y-1">
                                {offer.minOrder > 0 && (
                                    <p>• Minimum order: ₹{offer.minOrder}</p>
                                )}
                                {offer.maxDiscount && (
                                    <p>• Maximum discount: ₹{offer.maxDiscount}</p>
                                )}
                                {offer.freeDelivery && (
                                    <p>• Free delivery on all orders</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 bg-gradient-to-r from-primary/10 to-orange-100 rounded-xl p-8 text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Want More Offers?</h2>
                    <p className="text-gray-600 mb-4">
                        Sign up for our newsletter to get exclusive deals delivered to your inbox
                    </p>
                    <div className="flex gap-2 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="input-field flex-1"
                        />
                        <button className="btn-primary whitespace-nowrap">Subscribe</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Offers;
