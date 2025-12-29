import { Link } from 'react-router-dom';
import { Star, Clock, Tag } from 'lucide-react';

const RestaurantCard = ({ restaurant }) => {
    return (
        <Link to={`/restaurant/${restaurant.id}`} className="block group">
            <div className="card h-full">
                <div className="relative h-48 overflow-hidden">
                    <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {restaurant.offer && (
                        <div className="absolute top-3 left-3 bg-primary text-white px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1 shadow-lg">
                            <Tag className="h-3 w-3" />
                            {restaurant.offer}
                        </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <div className="hidden group-hover:block text-white font-bold text-sm bg-primary/90 px-3 py-1 rounded w-fit">
                            View Menu
                        </div>
                    </div>
                </div>
                <div className="p-4 space-y-2">
                    <div className="flex justify-between items-start">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                            {restaurant.name}
                        </h3>
                        <div className="flex items-center gap-1 bg-green-100 px-2 py-0.5 rounded text-green-700 font-bold text-sm">
                            <Star className="h-3.5 w-3.5 fill-current" />
                            {restaurant.rating}
                        </div>
                    </div>

                    <p className="text-gray-500 text-sm truncate">{restaurant.cuisine}</p>

                    <div className="flex items-center justify-between text-gray-500 text-sm pt-2 border-t border-gray-100 mt-2">
                        <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {restaurant.time}
                        </div>
                        <div className="flex items-center gap-1">
                            {restaurant.costForTwo} for two
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default RestaurantCard;
