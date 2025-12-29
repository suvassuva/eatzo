import { useState } from 'react';
import { useRestaurants } from '../hooks/useRestaurants';
import RestaurantCard from '../components/RestaurantCard';
import DataMigrationHelper from '../components/DataMigrationHelper';
import { Search } from 'lucide-react';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const { restaurants, loading, error } = useRestaurants();

    const filteredRestaurants = restaurants.filter(
        (r) =>
            r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            r.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20 px-4 mb-12">
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <h1 className="text-5xl md:text-6xl font-bold font-['Outfit'] leading-tight">
                        Craving something? <br />
                        <span className="text-primary">We got you.</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Order food from your favorite restaurants and get it delivered to your doorstep.
                    </p>

                    {/* Search Bar */}
                    <div className="max-w-xl mx-auto relative mt-8">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-orange-400 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search for restaurants or cuisine..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-white text-gray-900 pl-12 pr-4 py-4 rounded-lg shadow-xl focus:outline-none focus:ring-2 focus:ring-primary/50 text-lg"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Restaurant List */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                {loading ? (
                    <div className="text-center py-20">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                        <p className="mt-4 text-gray-600">Loading restaurants...</p>
                    </div>
                ) : error ? (
                    <div className="text-center py-20">
                        <p className="text-red-500 text-xl">Error loading restaurants: {error}</p>
                        <p className="text-gray-500 mt-2">Please check your Firebase configuration</p>
                    </div>
                ) : restaurants.length === 0 ? (
                    <DataMigrationHelper />
                ) : (
                    <>
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">Top Restaurants in Bangalore</h2>
                        {filteredRestaurants.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                {filteredRestaurants.map((restaurant) => (
                                    <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <p className="text-gray-500 text-xl">No restaurants found matching "{searchTerm}"</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Home;
