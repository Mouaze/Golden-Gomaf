"use client";

import { useCartStore } from "@/store/cartStore";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function CartDrawer() {
    const { items, isOpen, setIsOpen, removeItem, updateQuantity, getCartTotal } = useCartStore();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-neutral-950 border-l border-white/5 z-[70] flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/5 flex items-center justify-between">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <ShoppingBag className="text-yellow-500" />
                                Votre Panier
                            </h2>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-neutral-900 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-neutral-500 pb-20">
                                    <ShoppingBag size={64} className="mb-4 text-neutral-800" />
                                    <p className="text-lg">Votre panier est vide</p>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="mt-6 px-6 py-2 bg-neutral-900 text-white rounded-full hover:bg-neutral-800 transition-colors"
                                    >
                                        Continuer vos achats
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {items.map((item) => (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            key={item.id}
                                            className="flex gap-4 p-4 rounded-xl bg-neutral-900/50 border border-white/5 group"
                                        >
                                            <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-neutral-900 flex-shrink-0">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>

                                            <div className="flex-1 flex flex-col justify-between">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h3 className="font-medium line-clamp-2 text-sm sm:text-base pr-4">{item.name}</h3>
                                                        <p className="text-neutral-500 text-sm mt-1">{item.category}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => removeItem(item.id)}
                                                        className="text-neutral-600 hover:text-red-500 transition-colors p-1"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </div>

                                                <div className="flex items-center justify-between mt-4">
                                                    <div className="flex items-center gap-3 bg-neutral-950 rounded-lg p-1 border border-white/5">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            className="w-8 h-8 flex items-center justify-center hover:bg-neutral-800 hover:text-yellow-500 rounded-md transition-colors disabled:opacity-50"
                                                            disabled={item.quantity <= 1}
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="w-4 text-center text-sm font-medium">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            className="w-8 h-8 flex items-center justify-center hover:bg-neutral-800 hover:text-yellow-500 rounded-md transition-colors disabled:opacity-50"
                                                            disabled={item.quantity >= item.stock}
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                    <span className="font-bold text-yellow-500">
                                                        {(item.price * item.quantity).toLocaleString('fr-FR')} FCFA
                                                    </span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-6 border-t border-white/5 bg-neutral-950/80 backdrop-blur-md">
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-neutral-400">Total estimé</span>
                                    <span className="text-2xl font-bold text-white">
                                        {getCartTotal().toLocaleString('fr-FR')} <span className="text-yellow-500 text-lg">FCFA</span>
                                    </span>
                                </div>
                                <button className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-neutral-950 font-bold rounded-xl transition-all active:scale-[0.98] shadow-[0_0_20px_rgba(234,179,8,0.3)]">
                                    Passer la commande
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
