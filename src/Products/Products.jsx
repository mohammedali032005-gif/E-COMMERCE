import React, { useContext } from "react";
import { data } from "../App";
import "./Products.css";
import { Link } from "react-router-dom";

const Products = () => {
  let datas = useContext(data);
  let { fake, add_item, readme } = datas;
  return (
    <div>
      <div className="products-container">
        {fake.map((e, i) => {
          let { title, id, description, image, price } = e;
          return (
            <div key={id} className="cards">
              <h1>{id}</h1>
              <h2>{title}</h2>
              <img src={image} alt={title} />
              <p>
                <Link to="/pages" onClick={() => readme(e)}>
                  read me:
                </Link>{" "}
                {description}
              </p>

              <h4>Price: {price}</h4>
              <div className="btn">
                <button onClick={() => add_item(e)}>add to cart</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
