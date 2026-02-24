import { useState, useEffect } from "react";

function Products() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedcategory, setSelectedcategory] = useState("");
    const [sort, setSort] = useState("");
    const [message, setMessage] = useState("");
    const [view, setView] = useState("grid"); // New view state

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

    const addtoCart = async (product) => {
        try {
            const res = await fetch("http://localhost:5000/api/cart/post", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ productId: product._id, quantity: 1 })
            })
            if (!res.ok) {
                throw new Error("failed to add product");
            }
            const data = await res.json();
            setMessage("Item added successfully");
            // Clear message after 3 seconds
            setTimeout(() => setMessage(""), 3000);
            fetchProducts();
        } catch (error) {
            console.log(error);
            setMessage("Failed to add item");
            setTimeout(() => setMessage(""), 3000);
        }
    }

    const Categories = [...new Set(products.map((p) => p.category))];

    let displayedProducts = products.filter((p) => search ? p.name.toLowerCase().includes(search.toLowerCase()) : true)
        .filter((p) => selectedcategory ? p.category === selectedcategory : true);

    if (sort === "ascending") {
        displayedProducts.sort((a, b) => a.price - b.price);
    }
    else if (sort === "descending") {
        displayedProducts.sort((a, b) => b.price - a.price);
    }

    return (
        <div className="product-container shop-page">
            {message && (
                <div className={`alert-message ${message.toLowerCase().includes('failed') ? 'error' : ''}`}>
                    <span>{message.toLowerCase().includes('failed') ? '❌' : '✅'}</span>
                    {message}
                </div>
            )}
            <h2>Our Products</h2>


            <div className="product-layout">


                <div className="sidebar">
                    <h3>Categories</h3>
                    <ul className="category-list">
                        <li className={selectedcategory === "" ? "active" : ""} onClick={() => setSelectedcategory("")}>All</li>
                        {Categories.map((c) => (
                            <li key={c} className={selectedcategory === c ? "active" : ""} onClick={() => setSelectedcategory(c)}>{c}</li>
                        ))}
                    </ul>
                </div>


                <div className="product-main">


                    <div className="filters">
                        <div className="search-sort">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search products..."
                                className="input-field"
                            />
                            <select onChange={(e) => setSort(e.target.value)}>
                                <option value="">Sort By</option>
                                <option value="ascending">Price: Low to High</option>
                                <option value="descending">Price: High to Low</option>
                            </select>
                        </div>


                        <div className="view-toggles">
                            <button
                                className={`btn-view ${view === 'grid' ? 'active' : ''}`}
                                onClick={() => setView('grid')}
                                title="Grid View"
                            >
                                <span style={{ fontSize: '1.2rem' }}>⊞</span>
                            </button>
                            <button
                                className={`btn-view ${view === 'list' ? 'active' : ''}`}
                                onClick={() => setView('list')}
                                title="List View"
                            >
                                <span style={{ fontSize: '1.2rem' }}>≣</span>
                            </button>
                        </div>
                    </div>


                    <ul className={view === "grid" ? "shop-grid" : "shop-list"}>
                        {displayedProducts.map((p) => (
                            <li key={p._id}>
                                <div className="product-card">
                                    <strong>{p.name}</strong>
                                    <p className="price">Rs. {p.price}</p>
                                    <p className="category-badge">{p.category}</p>
                                    <p style={{ flex: 1, color: '#666', fontSize: '0.9rem' }}>{p.description}</p>
                                    <button className="btn-add" onClick={() => addtoCart(p)}>Add to Cart</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>
        </div>
    )
}

export default Products;