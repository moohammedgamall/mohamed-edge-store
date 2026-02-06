
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'r1',
    name: 'Realme UI 6.0 Concept',
    description: 'Experience the next generation of Realme UI with adaptive icons, smooth animations, and a redefined control center.',
    price: 5.99,
    category: 'Theme',
    images: ['https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop'],
    compatibility: ['Realme UI 5.0', 'Realme UI 6.0', 'Android 15'],
    stockStatus: 'In Stock',
    isFeatured: true
  },
  {
    id: 'r2',
    name: 'Dragon Ball Z Edition',
    description: 'Specially crafted for Realme Neo series. Features custom charging animations and exclusive Saiyan icons.',
    price: 3.49,
    category: 'Theme',
    images: ['https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=800&auto=format&fit=crop'],
    compatibility: ['Realme UI 4.0', 'Realme UI 5.0'],
    stockStatus: 'In Stock',
    isFeatured: true
  },
  {
    id: 'w1',
    name: 'Abstract Fluid 4K',
    description: 'Hyper-realistic fluid dynamics wallpaper pack designed for high-refresh rate Realme AMOLED displays.',
    price: 0.00,
    category: 'Wallpaper',
    images: ['https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop'],
    compatibility: ['All Realme Devices'],
    stockStatus: 'In Stock'
  },
  {
    id: 'wd1',
    name: 'HyperOS Style Widgets',
    description: 'Minimalist clock, weather, and battery widgets inspired by top-tier modern OS designs.',
    price: 1.99,
    category: 'Widget',
    images: ['https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=800&auto=format&fit=crop'],
    compatibility: ['Realme UI 5.0+', 'Android 14+'],
    stockStatus: 'In Stock'
  }
];

export const TELEGRAM_BOT_USERNAME = 'Mohamed_edge';
