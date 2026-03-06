import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-neutral-950 border-t border-white/5 pt-16 pb-8 mt-20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <div className="w-10 h-10 rounded-lg bg-yellow-500 flex items-center justify-center text-black font-bold text-xl">
                                G
                            </div>
                            <span className="text-xl font-bold tracking-wider">
                                GOLDEN <span className="text-yellow-500">GOMAF</span>
                            </span>
                        </Link>
                        <p className="text-neutral-400 text-sm leading-relaxed">
                            Le leader de la vente de pièces automobiles au Burkina Faso. Qualité garantie, prix compétitifs et livraison rapide.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Catalogue</h4>
                        <ul className="space-y-4 text-sm text-neutral-400">
                            <li><Link href="/" className="hover:text-yellow-500 transition-colors">Pièces Moteur</Link></li>
                            <li><Link href="/" className="hover:text-yellow-500 transition-colors">Système de Freinage</Link></li>
                            <li><Link href="/" className="hover:text-yellow-500 transition-colors">Suspension & Direction</Link></li>
                            <li><Link href="/" className="hover:text-yellow-500 transition-colors">Allumage</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Assistance</h4>
                        <ul className="space-y-4 text-sm text-neutral-400">
                            <li><Link href="/" className="hover:text-yellow-500 transition-colors">Suivre ma commande</Link></li>
                            <li><Link href="/" className="hover:text-yellow-500 transition-colors">Retours & Remboursements</Link></li>
                            <li><Link href="/" className="hover:text-yellow-500 transition-colors">FAQ</Link></li>
                            <li><Link href="/" className="hover:text-yellow-500 transition-colors">Contactez-nous</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Contact</h4>
                        <ul className="space-y-4 text-sm text-neutral-400">
                            <li>📍 Ouagadougou, Burkina Faso</li>
                            <li>📞 +226 72 69 37 33</li>
                            <li>✉️ contact@goldengomaf.com</li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-neutral-500">
                    <p>© {new Date().getFullYear()} Golden Gomaf. L'expertise auto à votre service.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="/" className="hover:text-white transition-colors">Conditions d'utilisation</Link>
                        <Link href="/" className="hover:text-white transition-colors">Politique de confidentialité</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
