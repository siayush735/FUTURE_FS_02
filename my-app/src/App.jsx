/**
 * MINI E-COMMERCE STOREFRONT - CLICK-TO-SEARCH FEATURE
 * ---------------------------------------------------
 * This React app now supports searching products only after clicking the Search button or pressing Enter.
 */

import React, { createContext, useContext, useState } from 'react';

// =============================================
// ✅ AUTH CONTEXT SETUP
// =============================================
const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    setUser({ email });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}

// =============================================
// ✅ ROOT APP COMPONENT
// =============================================
export default function App() {
  return (
    <AuthProvider>
      <Storefront />
    </AuthProvider>
  );
}

// =============================================
// 🛍️ STOREFRONT COMPONENT
// =============================================
function Storefront() {
  const { user, login, logout } = useAuth();

  // Product list with categories & images
  const [products] = useState([
    { id: 1, name: 'Headphones', price: 49.99, category: 'Audio', image: 'https://media.istockphoto.com/id/1222427794/photo/professional-wireless-headphones-isolated-on-grey-background.webp?a=1&s=612x612&w=0&k=20&c=u-h0py0CJAtbhgEzblFxWbsuAxPwbHg1IIoegubkoco=' },
    { id: 2, name: 'Mechanical Keyboard', price: 89.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2V5Ym9hcmR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600' },
    { id: 3, name: 'Wireless Mouse', price: 39.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1660491083562-d91a64d6ea9c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2lyZWxlc3MlMjBtb3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600' },
    { id: 4, name: 'HD Monitor', price: 199.99, category: 'Display', image: 'https://images.unsplash.com/photo-1551645120-d70bfe84c826?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bW9uaXRvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600' },
    { id: 5, name: 'Smartwatch', price: 129.99, category: 'Wearables', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600' },
    { id: 6, name: 'Phone Case', price: 19.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1535157412991-2ef801c1748b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGhvbmUlMjBjYXNlfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600' },
    { id: 7, name: 'Webcam', price: 59.99, category: 'Video', image: 'https://images.unsplash.com/photo-1726127461372-547b9ffa4236?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2ViJTIwY2FtfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600' },
    { id: 8, name: 'USB-C Charger', price: 24.99, category: 'Charging', image: 'https://images.unsplash.com/photo-1596877445530-ad74838754c6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHVzYiUyMCUyMGMlMjBjaGFyZ2VyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600' },
    { id: 9, name: 'Power Bank', price: 49.99, category: 'Charging', image: 'https://images.unsplash.com/photo-1706275399494-fb26bbc5da63?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cG93ZXIlMjBiYW5rfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600' },
    { id: 10, name: 'Bluetooth Speaker', price: 89.99, category: 'Audio', image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Ymx1ZXRvb3RoJTIwc3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600' },
    { id: 11, name: 'Microphone', price: 109.99, category: 'Audio', image: 'https://media.istockphoto.com/id/1503369602/photo/microphone-on-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=Xghx2B5KT7HtEWJLOJZ2PJO0vt1_IVN2hlkKC5G2CG8=' },
    { id: 12, name: 'Laptop Stand', price: 39.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1641057350241-c05da7c70a9f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGxhcHRvcCUyMHN0YW5kfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600' },
  ]);

  const [cart, setCart] = useState([]);
  const [searchInput, setSearchInput] = useState(''); // user typing input
  const [searchTerm, setSearchTerm] = useState(''); // triggered term on click
  const [filter, setFilter] = useState('All');

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Search trigger function (on button click or Enter)
  const handleSearch = () => {
    setSearchTerm(searchInput);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  };

  // Filtered & searched products
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All' || p.category === filter;
    return matchesSearch && matchesFilter;
  });

  const categories = ['All', ...new Set(products.map((p) => p.category))];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <header className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-4xl font-bold">Mini E-Commerce</h1>
        <div>
          {user ? (
            <>
              <span className="mr-2 text-gray-700">Hi, {user.email}</span>
              <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded">
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => login('demo@shop.com', 'password')}
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Login
            </button>
          )}
        </div>
      </header>

      {/* SEARCH AND FILTER SECTION */}
      <div className="flex flex-col sm:flex-row justify-between mb-5 gap-3">
        <div className="flex w-full sm:w-1/2 gap-2">
          <input
            type="text"
            placeholder="Search products..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleKeyPress}
            className="border p-2 rounded w-full"
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Search
          </button>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded w-full sm:w-1/4"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* PRODUCT GRID SECTION WITH IMAGES */}
      <div className="overflow-y-auto h-[65vh] border p-4 rounded shadow-inner scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="border rounded-lg p-3 hover:shadow-lg transition transform hover:-translate-y-1 bg-white"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-36 object-cover rounded mb-3"
              />
              <h2 className="font-semibold text-sm md:text-base">{p.name}</h2>
              <p className="text-gray-500 text-xs">{p.category}</p>
              <p className="text-gray-700 font-medium">${p.price.toFixed(2)}</p>
              <button
                onClick={() => addToCart(p)}
                className="bg-green-500 text-white px-3 py-1 mt-2 rounded w-full text-sm md:text-base"
              >
                Add to Cart
              </button>
            </div>
          ))}
          {filteredProducts.length === 0 && (
            <p className="text-center col-span-full text-gray-500">No products found.</p>
          )}
        </div>
      </div>

      {/* CART SECTION */}
      <div className="mt-6 border-t pt-4 bg-gray-50 p-4 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-2">Cart</h2>
        {cart.length === 0 && <p>No items in cart.</p>}
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between items-center mb-2 border-b pb-1">
            <span>{item.name} x{item.qty}</span>
            <span>${(item.price * item.qty).toFixed(2)}</span>
            <button onClick={() => removeFromCart(item.id)} className="text-red-600 ml-2">
              Remove
            </button>
          </div>
        ))}
        {cart.length > 0 && (
          <div className="mt-3 font-semibold">Total: ${total.toFixed(2)}</div>
        )}
      </div>
    </div>
  );
}
