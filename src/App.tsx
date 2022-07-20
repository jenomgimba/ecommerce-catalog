import { useState } from 'react';
import { ShoppingCart, Search, Filter } from 'lucide-react';
import { create } from 'zustand';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

interface CartItem extends Product {
  quantity: number;
}

const useStore = create<{
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
}>((set) => ({
  cart: [],
  addToCart: (product) => set((state) => {
    const existing = state.cart.find(item => item.id === product.id);
    if (existing) {
      return { cart: state.cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) };
    }
    return { cart: [...state.cart, { ...product, quantity: 1 }] };
  }),
  removeFromCart: (id) => set((state) => ({ cart: state.cart.filter(item => item.id !== id) })),
  updateQuantity: (id, quantity) => set((state) => ({ cart: state.cart.map(item => item.id === id ? { ...item, quantity } : item) })),
}));

const products: Product[] = [
  { id: 1, name: 'Laptop Pro', price: 1299, image: '💻', category: 'Electronics', rating: 4.5 },
  { id: 2, name: 'Wireless Mouse', price: 29, image: '🖱️', category: 'Accessories', rating: 4.2 },
  { id: 3, name: 'Mechanical Keyboard', price: 89, image: '⌨️', category: 'Accessories', rating: 4.7 },
  { id: 4, name: 'HD Monitor', price: 349, image: '🖥️', category: 'Electronics', rating: 4.6 },
  { id: 5, name: 'USB-C Hub', price: 49, image: '🔌', category: 'Accessories', rating: 4.3 },
  { id: 6, name: 'Webcam 4K', price: 129, image: '📷', category: 'Electronics', rating: 4.4 },
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCart, setShowCart] = useState(false);
  const { cart, addToCart, removeFromCart, updateQuantity } = useStore();

  const filteredProducts = products.filter(p =>
    (selectedCategory === 'All' || p.category === selectedCategory) &&
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">TechStore</h1>
          <button onClick={() => setShowCart(!showCart)} className="relative p-2 bg-blue-600 text-white rounded-lg">
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6 flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="border rounded-lg px-4 py-2"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option>All</option>
            <option>Electronics</option>
            <option>Accessories</option>
          </select>
        </div>

        {showCart && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Shopping Cart</h2>
            {cart.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between mb-4 pb-4 border-b">
                    <div className="flex items-center gap-4">
                      <span className="text-4xl">{item.image}</span>
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-gray-600">${item.price}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                        className="w-16 border rounded px-2 py-1"
                      />
                      <button onClick={() => removeFromCart(item.id)} className="text-red-600">Remove</button>
                    </div>
                  </div>
                ))}
                <div className="text-xl font-bold">Total: ${total.toFixed(2)}</div>
              </>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
              <div className="text-6xl mb-4 text-center">{product.image}</div>
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2">{product.category}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">${product.price}</span>
                <span className="text-yellow-500">⭐ {product.rating}</span>
              </div>
              <button
                onClick={() => addToCart(product)}
                className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
