import React from "react";
import { Link } from "react-router-dom";

const Product = ({ product }) => {
  console.log(product);
  const { _id,title, price_min, price_max, image } = product;

  

  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure className="px-10 pt-10">
          <img
            src={image}
            loading="lazy"
            alt="Product_image"
            className="rounded-xl h-[200px]"
          />
        </figure>
        <div className="card-body ">
          <h2 className="card-title">{title}</h2>
          <p>{price_min}$ - {price_max}$</p>
          <div className="card-actions">
            <Link to={`/productDetails/${_id}`} className="btn w-full btn-primary">Bid Now</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
