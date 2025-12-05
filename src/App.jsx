import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import Cart from "./Pages/Cart";
import ProductDetails from "./Pages/ProductDetails";
import Footer from "./Components/Footer";
import Account from "./Pages/Account";
import Login from "./Pages/Login";
import SingUP from "./Pages/SingUP";
import Checkout from "./Pages/Checkout";
import NotFound from "./Pages/NotFound";




function App() {
  return (

    <BrowserRouter>
      <Navbar />
      <Routes>
         <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SingUP/>} />
        <Route path="/Checkout" element={<Checkout />} />
        <Route path="/account" element={<Account />} />
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetails />} />
         <Route path="*" element={<NotFound />} />
        
      </Routes>
      <Footer/>
    </BrowserRouter>

  );
}

export default App;
