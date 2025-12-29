import { useState } from 'react';
import { migrateRestaurantsToFirestore } from '../utils/migrateData';
import { Upload, CheckCircle, AlertCircle } from 'lucide-react';

const DataMigrationHelper = () => {
    const [status, setStatus] = useState('idle'); // idle, migrating, success, error
    const [message, setMessage] = useState('');

    const handleMigrate = async () => {
        setStatus('migrating');
        setMessage('Uploading restaurant data to Firestore...');

        const result = await migrateRestaurantsToFirestore();

        if (result.success) {
            setStatus('success');
            setMessage('Migration completed! Refresh the page to see restaurants.');
        } else {
            setStatus('error');
            setMessage('Migration failed. Check console for details.');
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-12 bg-white rounded-xl shadow-lg p-8 border-2 border-dashed border-gray-300">
            <div className="text-center space-y-4">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                    <Upload className="h-8 w-8 text-blue-600" />
                </div>

                <h2 className="text-2xl font-bold text-gray-900">Initial Setup Required</h2>
                <p className="text-gray-600">
                    Click the button below to upload restaurant data to Firebase Firestore.
                    <br />
                    <span className="text-sm text-gray-500">This is a one-time setup process.</span>
                </p>

                {status === 'idle' && (
                    <button
                        onClick={handleMigrate}
                        className="btn-primary px-8 py-3 text-lg flex items-center gap-2 mx-auto"
                    >
                        <Upload className="h-5 w-5" />
                        Upload Restaurant Data
                    </button>
                )}

                {status === 'migrating' && (
                    <div className="flex items-center justify-center gap-3 text-blue-600">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                        <span className="font-medium">{message}</span>
                    </div>
                )}

                {status === 'success' && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center justify-center gap-2 text-green-700 font-medium mb-2">
                            <CheckCircle className="h-5 w-5" />
                            {message}
                        </div>
                        <button
                            onClick={() => window.location.reload()}
                            className="btn-primary mt-2"
                        >
                            Refresh Page
                        </button>
                    </div>
                )}

                {status === 'error' && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center justify-center gap-2 text-red-700 font-medium">
                            <AlertCircle className="h-5 w-5" />
                            {message}
                        </div>
                    </div>
                )}

                <div className="mt-6 pt-6 border-t border-gray-200 text-sm text-gray-500">
                    <p className="font-semibold mb-2">What will be uploaded:</p>
                    <ul className="text-left space-y-1 max-w-md mx-auto">
                        <li>✓ 6 Restaurants (Pizza Paradise, Burger King, Sushi World, Spice Hut, Taco Bell, Pasta House)</li>
                        <li>✓ 25+ Food Items with images and prices</li>
                        <li>✓ Special offers for each restaurant</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default DataMigrationHelper;
