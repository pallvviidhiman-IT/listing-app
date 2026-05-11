import { useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import productsData from "./data/products";
import "./App.css";

function App() {
 const [search, setSearch] = useState("");

 const filteredProducts = productsData.filter((item) =>
 item.name.toLowerCase().includes(search.toLowerCase())
 );

 return (
 <div>
 <Navbar />
 <SearchBar search={search} setSearch={setSearch} />
 <ProductList products={filteredProducts} />
 </div>
 );
}
export default App;