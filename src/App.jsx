import Header from "./components/Header";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Collection from "./pages/Collection";
import { Route, Routes } from "react-router-dom";
import ProductDetails from "./pages/ProductsD";  // 👈 Correct name
import Footer from "./components/Footer";
import FilterCategries from "./pages/FilterCategries";
import AddCard from "./components/AddCard";
import CheackOut from "./components/CheackOut";

const App = () => {
  return (
    <div>
      <Header />

      <Routes>
        <Route index element={<Home />} />

        {/* All Products Page */}
        <Route path="/products" element={<Collection />} />
        <Route path="/Addtocard" element={<AddCard/>} />
<Route path="/CheackOut" element={<CheackOut/>} />

        {/* Single Product Detail Page */}
        <Route path="/products/:id" element={<ProductDetails />} />
        {/* <Route path="/products/:id" element={<FilterCategries/>} /> */}


        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
