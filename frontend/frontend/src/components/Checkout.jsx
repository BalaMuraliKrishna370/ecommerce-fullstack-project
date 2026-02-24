function Checkout() {
    const handlecheckout = (e) => {
        e.preventDefault();
        alert("order placed successfully");
    }


    return (
        <div className="checkout-container">
            <h2>checkout</h2>
            <p>enter your details to complete the order</p>
            <form className="checkout-form" onSubmit={handlecheckout}>
                <input type="text" placeholder="full name" required />
                <input type="number" placeholder="phone number" required />

                <button type="submit">place order</button>
            </form>
        </div>
    );
}

export default Checkout;