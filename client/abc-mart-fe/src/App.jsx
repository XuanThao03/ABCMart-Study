import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Home from "./pages/home/Home";
import { BrowserRouter, Routes, Route } from "react-router";
import Collection from "./pages/collection/Collection";
import Product from "./pages/product/Product";
import Account from "./pages/account/Account";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product" element={<Product />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </BrowserRouter>
      ,
    </>
  );
}

export default App;
