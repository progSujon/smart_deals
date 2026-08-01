import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { Navigate } from "react-router-dom";

const MyProducts = () => {
  const { user } = useContext(AuthContext);

  const [myProducts, setMyProducts] = useState([]);
  const myEmail = user?.email;
  console.log(myEmail);
  
  useEffect(() => {
    fetch(`http://localhost:3000/products?email=${myEmail}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setMyProducts(data)
      });
  }, [user]);

console.log(myProducts);

  if(!user){
    return <Navigate to={"/"}/>
  }
  return (
    <div>
      <h2 className="px-4">Total Products: {myProducts.length}</h2>

            <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>SL No.</th>
              <th>Product</th>
              {/* <th>Buyer Name</th> */}
              <th>Bid Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}

            {myProducts.map((product, index) => (
              <tr>
                <th> {index + 1}</th>
                <td>
                          {product?.title}
                </td>
                {/* <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={product?.seller_image}
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{product?.seller_name}</div>
                      <div className="text-sm opacity-50">{product?.location}</div>
                    </div>
                  </div>
                </td> */}
                <td>{product?.price_max}</td>
                <td>
                  {product.status === "pending" ? (
                    <div className="badge badge-warning">{product.status}</div>
                  ) : (
                    <div className="badge badge-success">{product.status}</div>
                  )}
                </td>
                <th>
                  <button
                    onClick={() => handleDeleteBid(product._id)}
                    className="btn btn-outline btn-xs"
                  >
                    Remove Bid
                  </button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyProducts;

