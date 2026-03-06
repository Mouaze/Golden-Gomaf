"use client";

import Link from "next/link";
import { ShoppingCart, Search, Menu } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

export default function Header() {
    const cartCount = useCartStore((state) => state.getCartCount());
    const setIsOpen = useCartStore((state) => state.setIsOpen);

    return (
        <header className="fixed top-0 w-full z-50 glass border-b border-white/5">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-yellow-500 flex items-center justify-center text-black font-bold text-xl">
                        G
                    </div>
                    <span className="text-xl font-bold tracking-wider hidden sm:block">
                        GOLDEN <span className="text-yellow-500">GOMAF</span>
                    </span>
                </Link>

                {/* Search Bar (Desktop) */}
                <div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
                    <input
                        type="text"
                        placeholder="Rechercher une pièce auto..."
                        className="w-full bg-neutral-900 border border-neutral-800 rounded-full py-2 px-6 pr-12 text-sm focus:outline-none focus:border-yellow-500 transition-colors"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-yellow-500 transition-colors">
                        <Search size={20} />
                    </button>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 sm:gap-6">
                    <button className="text-neutral-300 hover:text-white transition-colors hidden sm:block">
                        Connexion
                    </button>

                    <button
                        onClick={() => setIsOpen(true)}
                        className="relative p-2 text-neutral-300 hover:text-yellow-500 transition-colors group"
                    >
                        <ShoppingCart size={24} className="group-hover:scale-110 transition-transform" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-neutral-900">
                                {cartCount}
                            </span>
                        )}
                    </button>

                    <button className="md:hidden p-2 text-neutral-300 hover:text-white">
                        <Menu size={24} />
                    </button>
                </div>
            </div>
        </header>
    );
}
