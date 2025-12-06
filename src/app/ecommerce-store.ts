import { computed, inject } from "@angular/core";
import { Product } from "./models/product"
import { patchState, signalMethod, signalStore, withComputed, withMethods, withState } from '@ngrx/signals'
import { produce } from 'immer'
import { Toaster } from "./services/toaster";

export type EcommerceState = {
  products: Product[];
  category: string;
  wishlistItems: Product[];
}

export const EcommerceStore = signalStore(

  {
    providedIn: 'root'
  },

  withState<EcommerceState>({
    products: [{
      id: "1",
      name: "Wireless Headphones",
      description: "Cuffie wireless con cancellazione attiva del rumore.",
      price: 129.99,
      imageUrl: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
      rating: 4.6,
      reviewCount: 342,
      inStock: true,
      category: "electronics"
    },
    {
      id: "2",
      name: "Smart Watch",
      description: "Smartwatch con monitoraggio battito, sonno e attività.",
      price: 199.99,
      imageUrl: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
      rating: 4.4,
      reviewCount: 215,
      inStock: true,
      category: "electronics"
    },
    {
      id: "3",
      name: "Leather Backpack",
      description: "Zaino in vera pelle, ideale per lavoro e viaggi.",
      price: 89.99,
      imageUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
      rating: 4.7,
      reviewCount: 98,
      inStock: true,
      category: "fashion"
    },
    {
      id: "4",
      name: "Running Shoes",
      description: "Scarpe da corsa ultraleggere e traspiranti.",
      price: 109.99,
      imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      rating: 4.5,
      reviewCount: 410,
      inStock: true,
      category: "sport"
    },
    {
      id: "5",
      name: "Espresso Machine",
      description: "Macchina da caffè espresso per uso domestico.",
      price: 249.99,
      imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6",
      rating: 4.3,
      reviewCount: 186,
      inStock: false,
      category: "home"
    },
    {
      id: "6",
      name: "Desk Lamp",
      description: "Lampada da scrivania LED con luminosità regolabile.",
      price: 39.99,
      imageUrl: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4",
      rating: 4.2,
      reviewCount: 77,
      inStock: true,
      category: "home"
    },
    {
      id: "7",
      name: "Mechanical Keyboard",
      description: "Tastiera meccanica retroilluminata RGB.",
      price: 149.99,
      imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
      rating: 4.8,
      reviewCount: 512,
      inStock: true,
      category: "electronics"
    },
    {
      id: "8",
      name: "Office Chair",
      description: "Sedia ergonomica con supporto lombare.",
      price: 179.99,
      imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
      rating: 4.5,
      reviewCount: 203,
      inStock: true,
      category: "furniture"
    },
    {
      id: "9",
      name: "Sunglasses",
      description: "Occhiali da sole con lenti polarizzate.",
      price: 59.99,
      imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
      rating: 4.1,
      reviewCount: 65,
      inStock: true,
      category: "fashion"
    },
    {
      id: "10",
      name: "Bluetooth Speaker",
      description: "Speaker portatile impermeabile con bassi potenti.",
      price: 79.99,
      imageUrl: "https://images.unsplash.com/photo-1589003077984-894e133dabab",
      rating: 4.6,
      reviewCount: 289,
      inStock: true,
      category: "electronics"
    },
    {
      id: "11",
      name: "Digital Camera",
      description: "Fotocamera mirrorless con sensore ad alta risoluzione.",
      price: 699.99,
      imageUrl: "https://images.unsplash.com/photo-1519183071298-a2962eadcdb2",
      rating: 4.7,
      reviewCount: 154,
      inStock: false,
      category: "home"
    },
    {
      id: "12",
      name: "Water Bottle",
      description: "Borraccia termica in acciaio inox.",
      price: 24.99,
      imageUrl: "https://images.unsplash.com/photo-1523362628745-0c100150b570",
      rating: 4.4,
      reviewCount: 330,
      inStock: true,
      category: "home"
    },
    {
      id: "13",
      name: "Gaming Mouse",
      description: "Mouse gaming ad alta precisione con RGB.",
      price: 49.99,
      imageUrl: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
      rating: 4.6,
      reviewCount: 421,
      inStock: true,
      category: "electronics"
    },
    {
      id: "14",
      name: "Notebook",
      description: "Notebook A5 con copertina rigida premium.",
      price: 14.99,
      imageUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
      rating: 4.2,
      reviewCount: 54,
      inStock: true,
      category: "electronics"
    },
    {
      id: "15",
      name: "Indoor Plant",
      description: "Pianta decorativa da interno facile da mantenere.",
      price: 34.99,
      imageUrl: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
      rating: 4.5,
      reviewCount: 142,
      inStock: true,
      category: "home"
    }],

    category: 'all',
    wishlistItems: []
  }),

  withComputed(({ category, products, wishlistItems }) => ({
    filteredProducts: computed(() => {
      if (category() === 'all') return products();

      return products().filter((p) => p.category === category().toLocaleLowerCase());
    }),

    wishlistCount: computed(() => wishlistItems().length)

  })),

  withMethods((store, toaster = inject(Toaster)) => ({
    setCategory: signalMethod<string>((category: string) => {
      patchState(store, { category });
    }),

    addToWishlist: (product: Product) => { // Abbiamo installato immer npm install immer per trattare una proprietà dello store come oggetto mutabile
      const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
        if (!draft.find(p => p.id === product.id)) {
          draft.push(product);
        }
      });

      patchState(store, { wishlistItems: updatedWishlistItems })
      toaster.success('Product added to wishlist')
    },

    removeFromWishlist: (product: Product) => {
      patchState(store, {
        wishlistItems: store.wishlistItems().filter(p => p.id !== product.id),
      });

      toaster.success('Product removed from wishlist')
    },

    clearWishlist: () => {
      patchState(store, { wishlistItems: [] })
    }

  }))
)
