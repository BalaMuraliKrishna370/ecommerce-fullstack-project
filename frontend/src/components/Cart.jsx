
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    // Fetch the cart from backend
    const fetchCart = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/cart/get");
            const data = await res.json();
            setCartItems(data);
        } catch (err) {
            console.error("Error fetching cart: ", err);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const handleQuantityChange = async (id, quantity) => {
        if(quantity<1) return ;
        setCartItems(prevItems =>
            prevItems.map(item =>
                item._id === id ? { ...item, quantity } : item
            )
        );

        try {
            await fetch(`http://localhost:5000/api/cart/update/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ quantity })
            });
    
        } catch (err) {
            console.error(err);
            fetchCart(); 
        }
    };

    const handleRemove = async (id) => {
        if (!id) return;
        try {
            await fetch(`http://localhost:5000/api/cart/delete/${id}`, { method: "DELETE" });
            fetchCart();
        } catch (err) {
            console.error(err);
        }
    };

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + (item.product?.price || 0) * (item.quantity || 1), 0
    );

    return (
        <div className="cart-container">
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
                <p className="empty-cart">Your cart is empty</p>
            ) : (
                <>
                    <ul className="cart-list">
                        {cartItems
                            .map((item) => {
                            
                                return (
                                    <li key={item._id} className="cart-item">
                                        <div className="item-info">
                                            <strong>{item.product?.name}</strong>
                                            <p>Rs. {item.product?.price}</p>
                                            <p>{item.product?.description}</p>
                                            <p>{item.product?.category}</p>
                                        </div>
                                        <div className="item-actions">
                                            <input
                                                type="number"
                                                value={item.quantity}
                                                min="1"
                                                onChange={(e) => handleQuantityChange(item._id, e.target.value)}
                                            />
                                            <button onClick={() => handleRemove(item._id)}>Remove</button>
                                        </div>
                                    </li>
                                );
                            })}
                    </ul>
                    <div className="cart-total">
                        <h3>Total: RS. {totalPrice}</h3>
                        <button className="btn-checkout" onClick={() => navigate("/checkout")}>Checkout</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default Cart;