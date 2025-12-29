import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    {/* About Section */}
                    <div>
                        <h3 className="text-white text-xl font-bold mb-4 font-['Outfit']">Eatzo</h3>
                        <p className="text-sm leading-relaxed mb-4">
                            Your favorite food delivered fast. Order from the best restaurants in your city and enjoy delicious meals at your doorstep.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-primary transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">About Us</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">Restaurants</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">Offers</a>
                            </li>
                            <li>
                                <Link to="/cart" className="hover:text-primary transition-colors">Cart</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Legal</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">Refund Policy</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white text-lg font-bold mb-4">Contact Us</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2">
                                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                                <span>123 Food Street, Bangalore, Karnataka 560001</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                                <span>support@eatzo.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-6 mt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
                        <p>© {new Date().getFullYear()} Eatzo Technologies Pvt. Ltd. All rights reserved.</p>
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-primary transition-colors">Help Center</a>
                            <a href="#" className="hover:text-primary transition-colors">Partner with us</a>
                            <a href="#" className="hover:text-primary transition-colors">Careers</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
