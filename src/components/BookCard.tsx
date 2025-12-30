import { motion } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';
import type { Book } from '../types';
import { useStore } from '../store/useStore';

interface BookCardProps {
    book: Book;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
    const addToCart = useStore((state) => state.addToCart);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 relative"
        >
            {/* Image Container */}
            <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg shadow-sm flex items-center space-x-1">
                    <Star className="text-yellow-400 fill-yellow-400" size={14} />
                    <span className="text-xs font-bold text-slate-700">{book.rating}</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="text-xs font-semibold text-blue-600 mb-2 uppercase tracking-wider">
                    {book.category}
                </div>
                <h3 className="font-bold text-lg text-slate-800 mb-1 line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {book.title}
                </h3>
                <p className="text-slate-500 text-sm mb-4">{book.author}</p>

                <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold text-slate-900">
                        ₹{book.price.toFixed(2)}
                    </span>
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToCart(book)}
                        className="bg-slate-900 text-white p-3 rounded-full hover:bg-blue-600 transition-colors shadow-lg hover:shadow-blue-500/25"
                    >
                        <ShoppingCart size={18} />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
};
