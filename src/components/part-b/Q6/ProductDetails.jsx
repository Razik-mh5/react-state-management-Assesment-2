
import { useState } from "react";
import "./ProductDetails.css";

function ProductDetails() {

    // Local State
    const [quantity, setQuantity] = useState(1);

    // Decrease Quantity
    const decreaseQuantity = () => {
        setQuantity((q) => Math.max(1, q - 1));
    };

    // Increase Quantity
    const increaseQuantity = () => {
        setQuantity((q) => q + 1);
    };

    return (
        <div className="product-card">

            <h2>Q6 - Product Details</h2>

            <h3>Wireless Headphones</h3>

            <p>Price: ₹2,000</p>

            <div className="quantity-control">

                <button onClick={decreaseQuantity}>
                    -
                </button>

                <span>{quantity}</span>

                <button onClick={increaseQuantity}>
                    +
                </button>

            </div>

            <p>Selected Quantity: {quantity}</p>

            <p>Total Price: ₹{quantity * 2000}</p>

        </div>
    );
}

export default ProductDetails;
