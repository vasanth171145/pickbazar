import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Shops from './pages/Shops';
import Offers from './pages/Offers';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import './App.css';

function App() {
  const [checkoutItems, setCheckoutItems] = useState([]);

  const handleCheckout = (cartItems) => {
    setCheckoutItems(cartItems);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home onCheckout={handleCheckout} />} />
        <Route path="/shops" element={<Shops onCheckout={handleCheckout} />} />
        <Route path="/offers" element={<Offers onCheckout={handleCheckout} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/checkout" element={<Checkout cartItems={checkoutItems} />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </Router>
  );
}

export default App;
