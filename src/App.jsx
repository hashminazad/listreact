import { useState } from "react";
import Navbar from "./component/Navbar"
import Filters from "./component/Filter"
import ProductList from "./component/productlist"
import products from "./component/product"

function App() {
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  let filteredProducts = products.filter((p) =>
    category ? p.category === category : true
  );

  if (sort === "priceLow") filteredProducts.sort((a, b) => a.price - b.price);
  if (sort === "priceHigh") filteredProducts.sort((a, b) => b.price - a.price);
  if (sort === "rating") filteredProducts.sort((a, b) => b.rating - a.rating);

  return (
    <div>
      <Navbar />
      <Filters
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />
      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;

