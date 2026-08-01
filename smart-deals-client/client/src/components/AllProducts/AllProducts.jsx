import React, { useEffect, useState } from "react";
import { use } from "react";
import { useLoaderData } from "react";
import Product from "../Product/Product";

const AllProducts = () => {
  const [allProducts, setAllProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        setAllProducts(data);
      });
  }, []);
  return (
    <div>
      <h2 className="text-5xl text-center mt-8 mb-8">
        ALL <span className="text-primary">Products</span>
      </h2>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3" >
        {allProducts.map((product) => (
          <Product key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};



export default AllProducts;
