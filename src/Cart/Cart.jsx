import React from "react";
import { useContext } from "react";
import { data } from "../App";
import './Cart.css'
const Cart = () => {
  const moose = useContext(data);
  let { cart ,del,totalPrice,display} = moose;
  return (
    <div>
      <div className="cart-container">

        <h1>There are <span>{cart.length}</span> number of products available in this section</h1>
        {cart.map((e, i) => {
          let { id, description, image, title, price } = e;
          return (
            <div className="carts-container">
            
              <h1>{i+1}</h1>
              <h2>{title}</h2>
              <img src={image} alt={title} />
              <p>
                
                {description}
              </p>

              <h4>Price: {price}</h4>
              <div className="btn">
                <button onClick={() => del(i)}>delete</button>
              </div>
            </div>
          );
        })}
        
      </div>
      <div className="text">

      <h1 style={{display :display}}> your total amount is <span> {totalPrice()}</span></h1>
      </div>
    </div>
  );
};

export default Cart;
