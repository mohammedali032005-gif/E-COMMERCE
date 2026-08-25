import React, { useContext } from "react";
import "./Contact.css";
import { data } from "../App";

const Contact = () => {
  const received = useContext(data);

  const { fn, ln, con, mail, add, sub, profile, india, card } = received;

  return (
    <div>
      <div className="contact-container" style={{ display: india }}>
        <form onSubmit={sub}>
          <input ref={fn} type="text" placeholder="Enter First Name" />

          <input ref={ln} type="text" placeholder="Enter Last Name" />

          <input ref={mail} type="email" placeholder="Enter Email" />

          <input ref={con} type="tel" placeholder="Enter Contact" />

          <input ref={add} type="text" placeholder="Enter Address" />

          <button type="submit">Submit</button>
        </form>
      </div>
      <div className="card" style={{ display: card }}>
        <h2>{profile.firstName}</h2>
        <p>{profile.lastName}</p>
        <p>{profile.email}</p>
        <p>{profile.contact}</p>
        <p>{profile.address}</p>
      </div>
    </div>
  );
};

export default Contact;
