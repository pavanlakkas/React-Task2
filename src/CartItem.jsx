import React from "react";

export default function CartItem({ item, quantity, price }) {
  const total = quantity * price;

  return (
    <div>
      <h3>8. Shopping Cart Item Component</h3>
      <p>Item: {item}</p>
      <p>Quantity: {quantity}</p>
      <p>Price per unit: ₹{price}</p>
      <p><strong>Total Cost: ₹{total}</strong></p>
      <hr />
//==================================================================================      
    </div>
  );
}
