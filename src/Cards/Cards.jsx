import React, { useContext } from "react";
import "./Cards.css";
import { data } from "../App";

const Cards = () => {
  const mul = useContext(data);

  const {fn,ln,con,mail,add,submit,multiple,} = mul;

  return (
    <div className="cards-container">
      <form onSubmit={submit}>
        <input
          ref={fn}
          type="text"
          placeholder="Enter First Name"
        />

        <input
          ref={ln}
          type="text"
          placeholder="Enter Last Name"
        />

        <input
          ref={mail}
          type="email"
          placeholder="Enter Email"
        />

        <input
          ref={con}
          type="tel"
          placeholder="Enter Contact"
        />

        <input
          ref={add}
          type="text"
          placeholder="Enter Address"
        />

        <button type="submit">Submit</button>
      </form>

      <div className="all-cards">
        {multiple.map((e, i) => {
          return (
            <div className="card" key={i}>
              <h2>
                Name is :{e.firstName} {e.lastName}
              </h2>

              <p>Email : {e.email}</p>

              <p>Contact : {e.contact}</p>

              <p>Address : {e.address}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Cards;