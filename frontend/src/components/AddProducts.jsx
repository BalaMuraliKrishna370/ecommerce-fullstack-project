import { useState, useEffect } from "react";
function AddProducts() {
    const [product, setProduct] = useState({ name: "", price: "", description: "", category: "" })
    const [products, setProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);
    const [editData, setEditData] = useState({ name: "", price: "", description: "", category: "" });
    const [message, setMessage] = useState("");
    const fetchProducts = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/products/getProducts");
            const data = await res.json();
            setProducts(data);
        } catch (error) {
            console.log(error);
        }
    }
    useEffect(() => {
        fetchProducts();
    }, []);
    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5000/api/products/addproduct", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(product)
            })
            if (!res.ok) {
                throw new Error("failed to add product")
            }
            const data = await res.json();
            setMessage("Product added successfully");
            setTimeout(() => setMessage(""), 3000);
            setProduct({ name: "", price: "", description: "", category: "" });
            fetchProducts();
        } catch (error) {
            console.log(error);
            setMessage("Failed to add product");
            setTimeout(() => setMessage(""), 3000);
        }
    }
    const handleEditChange = async (e) => {
        setEditData({ ...editData, [e.target.name]: e.target.value });
    }
    const handleEditClick = async (p) => {
        setEditingProduct(p._id);
        setEditData({ name: p.name, price: p.price, description: p.description, category: p.category });
    }
    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:5000/api/products/updateproduct/${editingProduct}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(editData)
            })
            if (!res.ok) {
                throw new Error("failed to update product");
            }
            const data = await res.json();
            setMessage("Product updated successfully");
            setTimeout(() => setMessage(""), 3000);
            setEditingProduct(null);
            fetchProducts();
        } catch (error) {
            console.log(error);
            setMessage("Failed to update product");
            setTimeout(() => setMessage(""), 3000);
        }
    }
    return (
        <div className="product-container add-product-page">
            {message && (
                <div className={`alert-message ${message.toLowerCase().includes('failed') ? 'error' : ''}`}>
                    <span>{message.toLowerCase().includes('failed') ? '❌' : '✅'}</span>
                    {message}
                </div>
            )}
            <h2>AddProducts</h2>
            <form className="product-form" onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="product name" value={product.name} onChange={handleChange} required />
                <input type="number" name="price" placeholder="price" value={product.price} onChange={handleChange} required />
                <input type="text" name="description" placeholder="description" value={product.description} onChange={handleChange} required />
                <input type="text" name="category" placeholder="category" value={product.category} onChange={handleChange} required />

                <button type="submit" className="btn-add">Add Product</button>
            </form>
            <h3>Productlist</h3>
            <ul className="admin-list">
                {products.map((p) => (
                    <li key={p._id}>
                        {editingProduct === p._id ? (
                            <form className="edit-form" onSubmit={handleEditSubmit}>
                                <input type="text" name="name" value={editData.name} onChange={handleEditChange} required />
                                <input type="number" name="price" value={editData.price} onChange={handleEditChange} required />
                                <input type="text" name="description" value={editData.description} onChange={handleEditChange} required />
                                <input type="text" name="category" value={editData.category} onChange={handleEditChange} required />
                                <button type="submit" className="btn-save">Save</button>
                                <button type="button" className="btn-cancel" onClick={() => setEditingProduct(null)}>cancel</button>
                            </form>
                        ) : (
                            <>
                                <div className="product-info">
                                    <strong>{p.name}</strong> -Rs{p.price}
                                    <p>{p.description}</p>
                                    <h5>{p.category}</h5>
                                </div>
                                <button className="btn-edit" onClick={() => handleEditClick(p)}>Edit</button>

                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default AddProducts;