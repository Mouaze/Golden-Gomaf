"use client";

import Image from "next/image";
import { Product } from "@/store/cartStore";
import { useCartStore } from "@/store/cartStore";
import { ShoppingCart, Star } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = () => {
        addItem(product);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -5 }}
            className="group relative bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden hover:border-yellow-500/30 hover:shadow-[0_8px_30px_rgba(234,179,8,0.1)] transition-all duration-300 flex flex-col h-full"
        >
            {/* Image Container */}
            <div className="relative aspect-square w-full overflow-hidden bg-neutral-950">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 text-xs font-medium border border-white/10">
                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                    {product.rating}
                </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                <p className="text-yellow-500 text-xs font-bold uppercase tracking-wider mb-2">
                    {product.category}
                </p>

                <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 leading-tight flex-1">
                    {product.name}
                </h3>

                <div className="flex items-end justify-between mt-4">
                    <div>
                        <p className="text-xs text-neutral-400 mb-1">Prix TTC</p>
                        <p className="text-xl font-black text-white">
                            {product.price.toLocaleString('fr-FR')} <span className="text-yellow-500 text-sm">FCFA</span>
                        </p>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                        className="w-10 h-10 rounded-full bg-yellow-500 text-black flex items-center justify-center hover:bg-yellow-400 hover:scale-110 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
                        aria-label="Ajouter au panier"
                    >
                        <ShoppingCart size={18} className="ml-[-2px]" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
