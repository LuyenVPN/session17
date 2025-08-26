import React, { useState } from 'react'

export default function B2() {
 const [product, setProduct] = useState({
    id: 1,
    name: 'Coca cola',
    price: 1000,
    quantity: 10,
  });

  return (
    <div>
      <h2>Thong tin san pham</h2>
      <div>
        <div>Id: {product.id}</div>
        <div>Name: {product.name}</div>
        <div>Price: {product.price} $</div>
        <div>Quantity: {product.quantity}</div>
      </div>
    </div>
  );
}
