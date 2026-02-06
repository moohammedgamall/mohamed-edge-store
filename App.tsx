
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import StorePage from './pages/StorePage';
import CustomOrderPage from './pages/CustomOrderPage';
import AdminDashboard from './pages/AdminDashboard';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import LiveAssistant from './components/LiveAssistant';
import { Product, Order } from './types';
import { INITIAL_PRODUCTS } from './constants';
import { supabase } from './services/supabase';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  // Secret URL for Admin
  const ADMIN_PATH = "mohamed-edge-control-gate";

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    if (!supabase) {
      console.warn("Supabase is not configured. Falling back to local data.");
      setProducts(INITIAL_PRODUCTS);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      
      const { data: productsData, error: pError } = await supabase
        .from('products')
        .select('*');
      
      if (pError) throw pError;

      if (!productsData || productsData.length === 0) {
        setProducts(INITIAL_PRODUCTS);
      } else {
        setProducts(productsData.map(p => ({
          ...p,
          stockStatus: p.stock_status,
          isFeatured: p.is_featured,
          downloadUrl: p.download_url
        })));
      }

      const { data: ordersData, error: oError } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (oError) throw oError;
      setOrders(ordersData || []);

    } catch (err) {
      console.error("Supabase Fetch Error:", err);
      setProducts(INITIAL_PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (product: Product) => {
    if (!supabase) {
      alert("Database not connected. Cannot add product.");
      return;
    }

    const { error } = await supabase.from('products').insert([{
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      images: product.images,
      compatibility: product.compatibility,
      stock_status: product.stockStatus,
      is_featured: product.isFeatured
    }]);
    
    if (error) {
      alert("Error adding product: " + error.message);
    } else {
      fetchInitialData();
    }
  };

  const deleteProduct = async (id: string) => {
    if (!supabase) {
      alert("Database not connected.");
      return;
    }

    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      alert("Error deleting product: " + error.message);
    } else {
      fetchInitialData();
    }
  };

  const submitOrder = async (order: Order) => {
    setOrders(prev => [order, ...prev]);
    
    if (!supabase) return;

    const { error } = await supabase.from('orders').insert([{
      id: order.id,
      product_id: order.productId,
      product_name: order.productName,
      customer_name: order.customerName,
      device_model: order.deviceModel,
      payment_method: order.paymentMethod,
      status: order.status,
      created_at: order.createdAt
    }]);

    if (error) {
      console.error("Supabase Order Error:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#007AFF] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-bold text-gray-400 animate-pulse uppercase tracking-widest">Loading Store...</p>
        </div>
      </div>
    );
  }

  return (
    <HashRouter>
      <div className="min-h-screen pb-32">
        <Navbar />
        <main className="container mx-auto px-4 pt-6 max-w-lg">
          <Routes>
            <Route path="/" element={<HomePage products={products} />} />
            <Route path="/themes" element={<CategoryPage products={products} category="Theme" title="Premium Themes" subtitle="Visual overhauls for Realme UI" />} />
            <Route path="/wallpapers" element={<CategoryPage products={products} category="Wallpaper" title="Exclusive Walls" subtitle="Curated 4K mobile backgrounds" />} />
            <Route path="/widgets" element={<CategoryPage products={products} category="Widget" title="Smart Widgets" subtitle="Functional aesthetic tools" />} />
            <Route path="/product/:id" element={<ProductPage products={products} />} />
            <Route path="/store" element={<StorePage products={products} />} />
            <Route path="/order" element={<CustomOrderPage products={products} />} />
            
            <Route 
              path={`/${ADMIN_PATH}`} 
              element={
                <AdminDashboard 
                  products={products} 
                  orders={orders} 
                  onAddProduct={addProduct} 
                  onDeleteProduct={deleteProduct} 
                />
              } 
            />
          </Routes>
        </main>
        
        <BottomNav />
        <LiveAssistant products={products} />
      </div>
    </HashRouter>
  );
};

export default App;
