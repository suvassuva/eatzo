import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, LogOut, User, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { getCartCount } = useCart();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center">
                            <span className="text-2xl font-extrabold text-primary font-['Outfit']">Eatzo</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/" className="text-gray-600 hover:text-primary font-medium transition-colors">
                            Home
                        </Link>
                        <Link to="/offers" className="text-gray-600 hover:text-primary font-medium transition-colors">
                            Offers
                        </Link>
                        {user && (
                            <Link to="/orders" className="text-gray-600 hover:text-primary font-medium transition-colors">
                                My Orders
                            </Link>
                        )}

                        <Link to="/cart" className="relative text-gray-600 hover:text-primary transition-colors">
                            <ShoppingBag className="h-6 w-6" />
                            {getCartCount() > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {getCartCount()}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="flex items-center space-x-4">
                                <span className="text-gray-700 font-medium flex items-center gap-2">
                                    <User className="h-4 w-4" />
                                    Hi, {user.name}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors"
                                >
                                    <LogOut className="h-5 w-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-gray-600 hover:text-primary font-medium">
                                    Login
                                </Link>
                                <Link to="/signup" className="btn-primary">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex md:hidden items-center text-gray-600">
                        <Link to="/cart" className="relative mr-4 text-gray-600 hover:text-primary">
                            <ShoppingBag className="h-6 w-6" />
                            {getCartCount() > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {getCartCount()}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 rounded-md hover:bg-gray-100 focus:outline-none"
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 pb-4">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
                        <Link
                            to="/"
                            onClick={() => setIsMenuOpen(false)}
                            className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                        >
                            Home
                        </Link>
                        <Link
                            to="/offers"
                            onClick={() => setIsMenuOpen(false)}
                            className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                        >
                            Offers
                        </Link>
                        {user && (
                            <Link
                                to="/orders"
                                onClick={() => setIsMenuOpen(false)}
                                className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                            >
                                My Orders
                            </Link>
                        )}
                        {user ? (
                            <>
                                <span className="block px-3 py-2 text-gray-700 font-medium">Hello, {user.name}</span>
                                <button
                                    onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                                    className="block w-full text-left px-3 py-2 text-red-500 font-medium"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/signup"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="block px-3 py-2 text-primary font-bold"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
