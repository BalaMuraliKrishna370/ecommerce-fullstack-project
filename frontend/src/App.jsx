import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import './App.css';
import Home from './components/Home';
import AddProducts from './components/AddProducts';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Products from './components/Products';
import Login from './components/Login';
import Signup from './components/Signup';
import { useEffect, useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (token && storedUser) {
      setIsLoggedIn(true);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser(null);
    window.location.href = "/login";
  };

  if (loading) return null; // Or a loading spinner

  return (
    <Router>
      <div className="App">
        {isLoggedIn ? (
          <>
            <header className="app-header">
              <h1 className="app-title">E-commerce app</h1>
              <nav className="app-nav">
                <Link to="/">Home</Link>
                <Link to="/AddProducts">Add Product</Link>
                <Link to="/Products">Products</Link>
                <Link to="/Cart">Cart</Link>
                <Link to="/Checkout">Checkout</Link>
                <span className="user-greet">Hi, {user.username}</span>
                <button onClick={handleLogout} className="btn-logout">Logout</button>
              </nav>
            </header>

            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/AddProducts" element={<AddProducts />} />
                <Route path="/Products" element={<Products />} />
                <Route path="/Cart" element={<Cart />} />
                <Route path="/Checkout" element={<Checkout />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </main>
          </>
        ) : (
          <div className="auth-wall">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
