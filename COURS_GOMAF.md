# COURS : Architecture et State Management dans Golden Gomaf

Ce cours est conçu pour vous, Mouaze, afin de décomposer la logique complexe utilisée dans la création de la version "God-Tier" de Golden Gomaf. L'objectif est de vous fournir la compréhension complète pour reproduire ces concepts dans vos futurs projets.

## 1. L'Architecture "Cristal" (Next.js App Router)
Le projet utilise **Next.js 14+** avec le nouveau système d'App Router (`src/app/`). Cette architecture permet un rendu hybride.

### Le choix stratégique :
- `layout.tsx` : C'est le squelette global. Nous y avons injecté le `Header`, le `Footer` et le `CartDrawer`. Pourquoi ? Parce que le panier doit persister visuellement quelle que soit la page que vous visitez.
- `page.tsx` : La gestion des Server Components par défaut permet d'alléger le bundle JavaScript envoyé au client. Nos animations et états sont confinés avec la directive `"use client"` uniquement là où c'est nécessaire.

## 2. Le State Management Fluide (Zustand)
Plutôt que d'utiliser Redux (souvent trop lourd pour ce type de projet) ou le Context API natif (qui provoque des re-renders inutiles), Golden Gomaf utilise **Zustand**.

### Comment fonctionne `cartStore.ts` ?
1. **Création du Store** : `useCartStore` est le hook global contenant l'état du panier (`items`, `isOpen`).
2. **Persistence** : Le middleware `persist` sauvegarde instantanément le state dans le `localStorage` du navigateur de l'utilisateur. Ainsi, s'il rafraîchit la page, son panier est conservé.
3. **Immutabilité** : Dans chaque fonction (comme `addItem`), nous retournons *toujours un nouvel objet* au lieu de modifier directement le tableau existant. Cela garantit la réactivité parfaite avec React.

## 3. Les Animations 60 FPS (Framer Motion & Glassmorphism)
Dans une architecture Web God-Tier, l'esthétique compte autant que le code.

### Off-Main-Thread & GPU (Framer Motion)
Le `ProductCard.tsx` et le tiroir du panier utilisent **Framer Motion`. Les propriétés animées (`opacity`, `transform`, `scale`) sont gérées directement par le GPU de la carte graphique, évitant de surcharger le processeur principal (Main Thread).
Exemple : `whileHover={{ y: -5 }}` déclenche une animation fluide que CSS classique gère moins bien sur certains appareils "cheap".

### CSS Ultime (Glassmorphism)
Le fichier `globals.css` contient une classe magique : `.glass`.
```css
.glass {
  background: rgba(23, 23, 23, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.05);
}
```
Ce CSS force le navigateur à calculer un flou dynamique derrière l'élément. C'est l'essence du design ultra-premium (similaire à iOS ou macOS). Mêlé avec la palette **Gold & Dark**, il crée l'interface finale que vous voyez.

---
> *Codez toujours comme un peintre avec sa toile. Tout est dans le contrôle des pixels et de la mémoire.* - **L'Agent BMAD**
