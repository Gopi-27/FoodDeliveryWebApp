import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Navigate, Link, useLocation } from 'react-router-dom';
import { ShoppingBag, CheckCircle, Trash2, Star, Users, Utensils, Facebook, Instagram, Twitter, Clock, Package, LogOut } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { MENU_ITEMS } from './data';

// --- Protected Route ---
const ProtectedRoute = ({ children }) => {
  const { user } = useApp();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// --- Shared Footer ---
const Footer = () => (
  <footer className="bg-gray-900 text-white pt-10 pb-6 mt-20">
    <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <h3 className="text-xl font-bold text-primary mb-4">CampusBites 🍔</h3>
        <p className="text-gray-400 text-sm">The official food partner for your college canteen.</p>
      </div>
      <div>
        <h4 className="font-bold mb-4">Quick Links</h4>
        <ul className="text-gray-400 text-sm space-y-2">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-4">Follow Us</h4>
        <div className="flex gap-4 text-gray-400">
          <Facebook size={20} className="cursor-pointer hover:text-primary" />
          <Instagram size={20} className="cursor-pointer hover:text-primary" />
        </div>
      </div>
    </div>
    <div className="text-center text-gray-500 text-xs mt-10 border-t border-gray-800 pt-4">
      © 2026 CampusBites. Built for College Innovation.
    </div>
  </footer>
);

// --- Home Page ---
const Home = () => {
  const navigate = useNavigate();
  const { user } = useApp();

  return (
    <div className="animate-in fade-in duration-700">
      <section className="bg-white py-16 px-4 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">Fresh Food, <span className="text-primary">Zero Queues.</span></h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">The smartest way to order from your college canteen. Save time, skip the line, and enjoy your meal.</p>
        
        {/* Conditional Button: If logged in -> Menu, If not -> Login */}
        <button onClick={() => navigate(user ? '/menu' : '/login')} className="bg-primary text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg hover:scale-105 transition">
          {user ? 'Order Now' : 'Login to Order'}
        </button>
      </section>
      <section className="bg-gray-50 py-12 px-4 text-center">
         <div className="max-w-4xl mx-auto grid grid-cols-3 gap-4">
          <div><Users className="mx-auto text-primary mb-2" /><h3 className="text-2xl font-bold">5,000+</h3><p className="text-gray-500 text-sm">Active Students</p></div>
          <div><Star className="mx-auto text-yellow-500 mb-2" /><h3 className="text-2xl font-bold">4.2/5</h3><p className="text-gray-500 text-sm">User Rating</p></div>
          <div><Utensils className="mx-auto text-secondary mb-2" /><h3 className="text-2xl font-bold">12+</h3><p className="text-gray-500 text-sm">Canteen Stalls</p></div>
        </div>
      </section>
    </div>
  );
};

// --- Menu Page  ---
const MenuPage = () => {
  const { menu, addToCart } = useApp();
  const [activeCategory, setActiveCategory] = useState('Fast Food');
  const [animatingId, setAnimatingId] = useState(null); 
  
  const categories = ['Fast Food', 'Biryani', 'Drinks', 'Dessert'];

  const handleAddToCart = (item) => {
    addToCart(item);
    setAnimatingId(item.id); 
    setTimeout(() => setAnimatingId(null), 2000); 
  };
  
  return (
    <div className="max-w-6xl mx-auto p-4 flex flex-col md:flex-row gap-6 mt-6">
      <div className="md:w-1/4">
        <h3 className="font-bold mb-4 text-xl">Categories</h3>
        <div className="flex md:flex-col gap-2 overflow-x-auto no-scrollbar">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} 
              className={`whitespace-nowrap text-left px-4 py-3 rounded-xl font-medium transition ${activeCategory === cat ? 'bg-primary text-white shadow-md' : 'bg-white border hover:bg-gray-50'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-6">{activeCategory}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {menu.filter(item => item.category === activeCategory).map(item => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm border p-4 flex flex-col h-full">
               <div 
                  className="h-48 w-full bg-gray-100 rounded-xl mb-4 bg-cover bg-center overflow-hidden" 
                  style={{ backgroundImage: `url(${item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500'})`}}
                >
                  {!item.image && <div className="flex items-center justify-center h-full text-gray-400">No Image</div>}
                </div>
              <div className="flex justify-between items-center">
                <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${item.type === 'veg' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{item.type}</span>
                <span className="font-bold">₹{item.price}</span>
              </div>
              <h3 className="font-bold text-lg mt-2">{item.name}</h3>
              
              {/* Animated Button */}
              <button 
                onClick={() => handleAddToCart(item)} 
                disabled={animatingId === item.id}
                className={`w-full mt-4 py-2.5 rounded-xl font-bold transition duration-300 flex items-center justify-center gap-2
                  ${animatingId === item.id 
                    ? 'bg-green-500 text-white scale-95' 
                    : 'bg-secondary text-white hover:bg-teal-600'
                  }`}
              >
                {animatingId === item.id ? (
                  <>Added <CheckCircle size={18}/></>
                ) : 'Add to Cart'}
              </button>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Orders Page ---
const OrdersPage = () => {
  const { orders } = useApp();
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto p-4 mt-6">
      <h2 className="text-2xl font-bold mb-6">My Orders</h2>
      {orders.length === 0 ? (
        <div className="text-center py-10 bg-white rounded-2xl border">
          <Package className="mx-auto text-gray-300 mb-4" size={48} />
          <p className="text-gray-500">No orders placed yet.</p>
          <button onClick={() => navigate('/menu')} className="text-primary font-bold mt-2 underline">Go to Menu</button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} onClick={() => navigate(`/track/${order.id}`)} className="bg-white p-5 rounded-2xl shadow-sm border flex justify-between items-center cursor-pointer hover:border-primary transition">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-lg">Order #{order.id}</span>
                  <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-bold uppercase">{order.status}</span>
                </div>
                <p className="text-sm text-gray-500">{order.items.length} items • ₹{order.total}</p>
                <p className="text-xs text-gray-400 mt-1 flex items-center gap-1"><Clock size={12}/> {order.time}</p>
              </div>
              <div className="text-primary font-bold text-sm">View Status &rarr;</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- Login Page ---
const Login = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('student');

  const handleSubmit = (e) => {
    e.preventDefault();
    if(email.includes('@college.edu')) {
      login(role);
      navigate(role === 'admin' ? '/admin' : '/menu');
    } else { alert("Please use a valid college email (@college.edu)"); }
  };

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg max-w-sm w-full border">
        <h2 className="text-2xl font-bold text-center mb-6">Canteen Login</h2>
        <div className="space-y-4">
          <input type="email" placeholder="College Email" className="w-full p-3 border rounded-xl" required onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="Password" className="w-full p-3 border rounded-xl" required />
          <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
            <button type="button" onClick={() => setRole('student')} className={`flex-1 py-2 rounded-md text-sm font-bold ${role === 'student' ? 'bg-white shadow text-primary' : 'text-gray-500'}`}>Student</button>
            <button type="button" onClick={() => setRole('admin')} className={`flex-1 py-2 rounded-md text-sm font-bold ${role === 'admin' ? 'bg-white shadow text-primary' : 'text-gray-500'}`}>Admin</button>
          </div>
          <button type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-bold">Sign In</button>
        </div>
      </form>
    </div>
  );
};

// --- Cart Page ---
const Cart = () => {
  const { cart, removeFromCart, placeOrder } = useApp();
  const navigate = useNavigate();
  const [showPayment, setShowPayment] = useState(false);
  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  const handleFinalOrder = (method) => {
    const orderId = placeOrder();
    navigate(`/track/${orderId}`);
  };

  if (cart.length === 0) return <div className="text-center mt-20 text-gray-500">Your cart is empty.</div>;

  return (
    <div className="max-w-2xl mx-auto p-4 mt-6">
      <h2 className="text-2xl font-bold mb-6">Your Basket</h2>
      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        {cart.map(item => (
          <div key={item.id} className="p-4 border-b flex justify-between items-center">
            <div><h4 className="font-bold">{item.name}</h4><p className="text-sm text-gray-500">₹{item.price} x {item.qty}</p></div>
            <button onClick={() => removeFromCart(item.id)} className="text-red-500"><Trash2 size={20} /></button>
          </div>
        ))}
        <div className="p-4 bg-gray-50 flex justify-between items-center font-bold text-lg"><span>Total</span><span>₹{total}</span></div>
      </div>
      {!showPayment ? (
        <button onClick={() => setShowPayment(true)} className="w-full bg-black text-white py-4 rounded-xl font-bold mt-6 transition hover:bg-gray-800">Proceed to Payment</button>
      ) : (
        <div className="mt-6 p-6 bg-white rounded-2xl border-2 border-primary animate-in slide-in-from-bottom-4 duration-500">
          <h3 className="font-bold mb-4">Choose Payment</h3>
          <div className="flex gap-4">
            <button onClick={() => handleFinalOrder('UPI')} className="flex-1 p-3 border rounded-xl font-bold hover:bg-primary/5 transition">UPI / QR</button>
            <button onClick={() => handleFinalOrder('Cash')} className="flex-1 p-3 border rounded-xl font-bold hover:bg-primary/5 transition">Cash On Pickup</button>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Order Tracking Page ---
const OrderTracking = () => {
  const [status, setStatus] = useState(0); 
  const steps = ["Order Placed", "Preparing", "Ready for Pickup", "Collected"];

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(prev => (prev < 3 ? prev + 1 : prev));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-md mx-auto p-8 text-center bg-white mt-10 rounded-3xl shadow-sm border">
      <h2 className="text-2xl font-bold mb-2">Track Order</h2>
      <p className="text-primary font-bold mb-8 uppercase tracking-widest text-sm">{steps[status]}</p>
      
      <div className="space-y-8 relative text-left pl-10">
        <div className="absolute left-[51px] top-2 bottom-2 w-0.5 bg-gray-100 -z-10"></div>
        {steps.map((step, index) => (
          <div key={index} className="flex items-center gap-6">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all duration-1000 ${index <= status ? 'bg-green-500 border-green-500 text-white' : 'bg-white border-gray-200 text-transparent'}`}>
              <CheckCircle size={14} />
            </div>
            <span className={`font-bold ${index <= status ? 'text-gray-800' : 'text-gray-300'}`}>{step}</span>
          </div>
        ))}
      </div>
      <button className="mt-10 w-full border py-3 rounded-xl font-bold text-gray-500" onClick={() => window.history.back()}>Back to Orders</button>
    </div>
  );
};

// --- Admin Dashboard ---
const AdminDashboard = () => {
  const { orders, updateOrderStatus, addNewMenuItem } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  
  const [newItem, setNewItem] = useState({ 
    name: '', 
    price: '', 
    category: 'Fast Food', 
    type: 'veg', 
    image: '' 
  });

  const handleAddItem = (e) => {
    e.preventDefault();
    const finalItem = {
      ...newItem,
      price: Number(newItem.price), 
      image: newItem.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500' 
    };

    addNewMenuItem(finalItem);
    alert(`${newItem.name} added to the student menu!`);
    setNewItem({ name: '', price: '', category: 'Fast Food', type: 'veg', image: '' });
    setShowAddForm(false);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 mt-6">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Canteen Control Panel</h2>
        <button 
          onClick={() => setShowAddForm(!showAddForm)} 
          className={`px-6 py-2 rounded-xl font-bold shadow-md transition ${showAddForm ? 'bg-gray-500 text-white' : 'bg-primary text-white'}`}
        >
          {showAddForm ? 'Cancel' : '+ Add New Food Item'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddItem} className="bg-white p-6 rounded-2xl shadow-lg border border-primary/20 mb-10 animate-in slide-in-from-top-5 duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div><label className="text-xs font-bold text-gray-400">Item Name</label><input className="w-full p-3 border rounded-xl mt-1" required value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} /></div>
            <div><label className="text-xs font-bold text-gray-400">Price</label><input type="number" className="w-full p-3 border rounded-xl mt-1" required value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} /></div>
            <div><label className="text-xs font-bold text-gray-400">Category</label><select className="w-full p-3 border rounded-xl mt-1" value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})}><option>Fast Food</option><option>Biryani</option><option>Drinks</option><option>Ice Cream</option></select></div>
            <div><label className="text-xs font-bold text-gray-400">Type</label><select className="w-full p-3 border rounded-xl mt-1" value={newItem.type} onChange={e => setNewItem({...newItem, type: e.target.value})}><option value="veg">Veg</option><option value="non-veg">Non-Veg</option></select></div>
            <div className="md:col-span-2"><label className="text-xs font-bold text-gray-400">Image URL</label><input placeholder="Paste link here..." className="w-full p-3 border rounded-xl mt-1" value={newItem.image} onChange={e => setNewItem({...newItem, image: e.target.value})} /></div>
          </div>
          <button className="w-full bg-black text-white py-3 rounded-xl font-bold">Confirm Add</button>
        </form>
      )}

      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">Live Kitchen Orders</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.length === 0 ? <p className="text-gray-400 italic">Waiting for incoming orders...</p> : orders.map(order => (
          <div key={order.id} className="bg-white p-5 rounded-2xl shadow-sm border-t-4 border-primary">
            <div className="flex justify-between mb-3"><span className="font-bold">#{order.id}</span><span className="text-xs font-bold px-2 py-1 bg-orange-100 text-orange-600 rounded uppercase">{order.status}</span></div>
            <ul className="text-sm text-gray-600 mb-4">{order.items.map(i => <li key={i.id}>{i.qty} x {i.name}</li>)}</ul>
            <div className="flex gap-1">
              {['Preparing', 'Ready for Pickup', 'Collected'].map(status => (
                <button key={status} onClick={() => updateOrderStatus(order.id, status)} className="text-[9px] flex-1 bg-gray-100 p-2 rounded font-bold hover:bg-primary hover:text-white transition uppercase">{status.split(' ')[0]}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Navbar Component ---
// Separated this to allow clean usage of 'useApp' hook for login checks
const Navbar = () => {
  const { user, logout } = useApp();
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-primary">CampusBites 🍔</Link>
        <div className="flex gap-4 md:gap-8 items-center text-sm md:text-base font-medium">
          
          {/* Only show these links if user is logged in */}
          {user ? (
            <>
              <Link to="/menu" className="hover:text-primary">Menu</Link>
              <Link to="/orders" className="hover:text-primary">My Orders</Link>
              <Link to="/cart" className="hover:text-primary flex items-center gap-1">Cart <ShoppingBag size={18} /></Link>
              <button onClick={logout} className="text-red-500 font-bold flex items-center gap-1"><LogOut size={16}/> Logout</button>
            </>
          ) : (
            <Link to="/login" className="bg-primary/10 text-primary px-4 py-1.5 rounded-lg font-bold">Login</Link>
          )}
        
        </div>
      </div>
    </nav>
  );
};

// --- Toast Notification Component ---
const Toast = () => {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-green-500 rounded-full p-1"><CheckCircle size={14} className="text-white"/></div>
      <span className="font-medium text-sm">{toast}</span>
    </div>
  );
};

// --- Main App Component ---
const App = () => {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-light flex flex-col relative"> {/* Added relative */}
          <Navbar />
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/menu" element={<ProtectedRoute><MenuPage /></ProtectedRoute>} />
              <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
              <Route path="/track/:id" element={<ProtectedRoute><OrderTracking /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            </Routes>
          </main>
          
          <Footer />
          <Toast /> {/* <--- Add this line here! */}
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;