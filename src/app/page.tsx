"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, Clock } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import productsData from "@/data/products.json";
import { Product } from "@/store/cartStore";
import { motion } from "framer-motion";

export default function Home() {
  const products = productsData as Product[];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop"
            alt="Hero Background"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
        </div>

        <div className="container relative z-10 px-4 mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
              Nouveau catalogue disponible
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              L'Excellence <br />
              <span className="gold-gradient">Automobile.</span>
            </h1>

            <p className="text-lg md:text-xl text-neutral-300 mb-8 max-w-lg leading-relaxed">
              Découvrez la plus large sélection de pièces auto premium au Burkina Faso. Qualité certifiée, livraison express.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="#catalogue"
                className="px-8 py-4 bg-yellow-500 text-black font-bold rounded-full hover:bg-yellow-400 transition-colors flex items-center gap-2 hover:gap-4 duration-300"
              >
                Explorer le catalogue <ArrowRight size={20} />
              </Link>
              <button className="px-8 py-4 bg-neutral-900 text-white font-bold rounded-full border border-neutral-800 hover:border-yellow-500 cursor-pointer transition-colors glass">
                Recherche par véhicule
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 border-y border-white/5 bg-neutral-950/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 glass p-6 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Qualité Garantie</h3>
                <p className="text-sm text-neutral-400">Pièces d'origine certifiées</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-4 glass p-6 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                <Truck size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Livraison Rapide</h3>
                <p className="text-sm text-neutral-400">Partout au Burkina Faso</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 glass p-6 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Support 24/7</h3>
                <p className="text-sm text-neutral-400">À votre écoute</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section id="catalogue" className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-black mb-4">
                Nos Pièces <span className="text-yellow-500">Phares</span>
              </h2>
              <p className="text-neutral-400 max-w-2xl">
                Sélectionnées par nos experts pour garantir les meilleures performances à votre véhicule.
              </p>
            </div>

            <div className="hidden md:flex gap-2">
              <button className="px-6 py-2 rounded-full bg-yellow-500 text-black font-bold text-sm">Tous</button>
              <button className="px-6 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-white font-medium text-sm hover:border-yellow-500 transition-colors">Moteur</button>
              <button className="px-6 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-white font-medium text-sm hover:border-yellow-500 transition-colors">Freinage</button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
