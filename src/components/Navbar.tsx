
import { ShoppingCart, BookOpen, LogOut, User as UserIcon } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Navbar = ({ toggleCart }: { toggleCart: () => void }) => {
    const { cart, user, logout } = useStore();
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <motion.div
                            whileHover={{ rotate: 10 }}
                            className="bg-blue-600 p-2 rounded-lg text-white"
                        >
                            <BookOpen size={24} />
                        </motion.div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                            SREYAS
                        </span>
                    </Link>

                    {/* Right Action Buttons */}
                    <div className="flex items-center space-x-6">
                        {user ? (
                            <div className="hidden md:flex items-center space-x-4 text-sm font-medium text-slate-600">
                                <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1 rounded-full">
                                    <UserIcon size={16} />
                                    <span>{user.username}</span>
                                </div>
                                <button
                                    onClick={logout}
                                    className="hover:text-red-500 transition-colors"
                                >
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
                            >
                                Login
                            </Link>
                        )}

                        <button
                            onClick={toggleCart}
                            className="relative p-2 text-slate-600 hover:text-blue-600 transition-colors"
                        >
                            <ShoppingCart size={24} />
                            {totalItems > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-sm"
                                >
                                    {totalItems}
                                </motion.span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};
