
import { useState } from "react";
import "./CartPage.css";

function CartIcon({ count }) {
    return (
        <div className="cart-icon">
            <h3>🛒 Cart Icon</h3>
            <p>Cart Items: {count}</p>
        </div>
    );
}

function CartSummary({ count }) {
    return (
        <div className="cart-summary">
            <h3>Cart Summary</h3>
            <p>Total Items: {count}</p>
        </div>
    );
}

function CartPage() {

    // Shared state in common parent
    const [cartCount, setCartCount] = useState(0);

    const addItem = () => {
        setCartCount((count) => count + 1);
    };

    return (
        <div className="cart-page">

            <h2>Q7 - Shopping Cart</h2>

            <button onClick={addItem}>
                Add Item
            </button>

            <CartIcon count={cartCount} />

            <CartSummary count={cartCount} />

        </div>
    );
}

export default CartPage;
