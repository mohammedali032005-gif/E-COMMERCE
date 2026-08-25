import React, { useContext } from "react";
import { data } from "../App";
import "./Page.css"
const Page = () => {
  const red = useContext(data);
  const { read } = red;

  return (
    <div>
      <div className="page-container">
        {read.map((e, i) => {
          const { id, title, description, price, image } = e;

          return (
            <div key={i} className="cards">
              <h1>{id}</h1>
              <h2>{title}</h2>
              <img src={image} alt={title} />
              <p><span>Description:</span> {description}</p>
              <h4>Price: {price}</h4>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Page;
