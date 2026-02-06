
export type Category = 'Theme' | 'Wallpaper' | 'Widget';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  images: string[];
  compatibility: string[]; // e.g., ["Android 14", "Android 15"]
  stockStatus: 'In Stock' | 'Out of Stock';
  isFeatured?: boolean;
  downloadUrl?: string;
}

export interface Order {
  id: string;
  productId: string;
  productName: string;
  customerName: string;
  deviceModel: string;
  paymentMethod: string;
  status: 'Pending' | 'Completed';
  createdAt: string;
}
