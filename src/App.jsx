import React, { createContext, useEffect, useRef, useState } from "react";
import Navbar from "./Navbar/Navbar";
import Home from "./Home/Home";
import Contact from "./Contact/Contact";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cards from "./Cards/Cards";
import axios from 'axios'
import Products from "./Products/Products";
import Page from "./Page/Page";
import Cart from "./Cart/Cart";

export const data = createContext();

const App = () => {
  const fn = useRef();
  const ln = useRef();
  const con = useRef();
  const mail = useRef();
  const add = useRef();

  const [profile, setProfile] = useState({});
  const [india, setindia] = useState("block");
  const [card, setcard] = useState("none");

  const sub = (e) => {
    e.preventDefault();

    setProfile({
      firstName: fn.current.value,
      lastName: ln.current.value,
      email: mail.current.value,
      contact: con.current.value,
      address: add.current.value,
    });

    fn.current.value = "";
    ln.current.value = "";
    mail.current.value = "";
    con.current.value = "";
    add.current.value = "";

    setindia("none");
    setcard("block");
  };

  const [multiple, setmultiple] = useState([]);
  const submit = (e) => {
    e.preventDefault();

    const newProfile = {
      firstName: fn.current.value,
      lastName: ln.current.value,
      email: mail.current.value,
      contact: con.current.value,
      address: add.current.value,
    };

    let copy = [...multiple];
    copy.push(newProfile);

    setmultiple(copy);

    fn.current.value = "";
    ln.current.value = "";
    mail.current.value = "";
    con.current.value = "";
    add.current.value = "";
  };

  const [fake, setFake] = useState([]);
  const [cart, setCart] = useState([]);
  const [read, setRead] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get("https://fakestoreapi.com/products");
      setFake(res.data);
    };

    fetchData();
  }, []);

  const add_item = (item) => {
    let found = false;
    

    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id === item.id) {
        found = true;
        break;
      }
    }

    if (found) {
      alert("Product is already in the cart");
    } else {
      let result = window.confirm(
        "Do you want to add this product to the cart?",
      );

      if (result) {
        let copy = [...cart];
        copy.push(item);
        setCart(copy);
        setdisplay('block')
        alert("Product added successfully");
      } else {
        alert("Product not added");
      }
    }
  };
  const del = (index) => {
    let result = confirm("Do you want to delete this product?");

    if (result) {
      let copy = [...cart];
      copy.splice(index, 1);
      setCart(copy);
      if (copy.length==0){
        setdisplay('none')
      }

      alert("Product removed successfully");
      
    } else {
      alert("Deletion cancelled");
    }
  };

  const readme = (item) => {
    let copy=[]
    copy.push(item)
    setRead(copy)
  };

  const [display,setdisplay]=useState('none')

  

  const totalPrice = () => {
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total = total + cart[i].price;
  }

  return total;
};

  return (
    <data.Provider
      value={{
        fn,
        ln,
        con,
        mail,
        add,
        sub,
        profile,
        india,
        card,
        multiple,
        submit,
        fake,
        read,
        cart,
        del,
        add_item,
        readme,
        totalPrice,
        display,
      }}
    >
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path='' element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cards" element={<Cards />}></Route>
          <Route path="/products" element={<Products />}></Route>
          <Route path="/pages" element={<Page />}></Route>
          <Route path="/cart" element={<Cart />}></Route>
        </Routes>
      </BrowserRouter>
    </data.Provider>
  );
};

export default App;
