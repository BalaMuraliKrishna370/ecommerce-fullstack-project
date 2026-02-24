import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './App.css';
import Home from './components/Home';   
import AddProducts from './components/AddProducts';

import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Products from './components/Products';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <h1 className="app-title">E-commerce app</h1>
          <nav className="app-nav">
            <Link to="/">Home</Link>
            <Link to="/AddProducts">Add Product</Link>
            <Link to="/Products">Products</Link>
            <Link to="/Cart">Cart</Link>
            <Link to="/Checkout">Checkout</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/AddProducts" element={<AddProducts />} />
            <Route path="/Products" element={<Products />} />
            <Route path="/Cart" element={<Cart />} />
            <Route path="/Checkout" element={<Checkout />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
