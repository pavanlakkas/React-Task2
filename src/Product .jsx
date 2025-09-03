import React from 'react'
function Product ({ data }) {
  return (
    <div>
        <h3>2. Product ....</h3>
        <p>Product Name : {data.productname}</p>
        <p>Price per Unit : {data.pricePerUnit}</p>
        <p>Quantity : {data.quantity}</p>
        <p>Total Price : {data.pricePerUnit * data.quantity}</p>
//============================================================================================

    </div>
  )
}


export default Product