// import React, { useEffect, use, useState } from "react";
// import { AuthContext } from "../../contexts/AuthContext";
// import { Navigate } from "react-router-dom";
// import Swal from "sweetalert2";

// const MyBids = () => {
//   const { user } = use(AuthContext);
//   const [bids, setBids] = useState([]);
//   useEffect(() => {
//     if (user?.email) {
//       fetch(`http://localhost:3000/bids?email=${user.email}`)
//         .then((res) => res.json())
//         .then((data) => {
//           console.log(data);
//           setBids(data);
//         });
//     }
//   }, [user?.email]);
// console.log('product title - ',bids);

//   const handleDeleteBid = (_id) => {
//     Swal.fire({
//       title: "Are you sure?",
//       text: "You won't be able to revert this!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//       cancelButtonColor: "#d33",
//       confirmButtonText: "Yes, delete it!",
//     }).then((result) => {
//       if (result.isConfirmed)
//         fetch(`http://localhost:3000/bids/${_id}`,{
//             method:'DELETE'
//         })
//         .then(res => res.json())
//         .then(data => {
//             // console.log('after delete',data);
//             if(data.deletedCount){

//                 Swal.fire({
//                   title: "Deleted!",
//                   text: "Your bid has been deleted.",
//                   icon: "success",
//                 });

//                 const remainingBids = bids.filter(bid => bid._id !== _id);
//                 setBids(remainingBids)
//             }
            
//         })
//     });
//   };

  
//   if(!user){
//     return <Navigate to={"/"}/>
//   }

//   return (
//     <div>
//       <h3 className="ml-4">Total Bids : {bids.length}</h3>

//       <div className="overflow-x-auto">
//         <table className="table">
//           {/* head */}
//           <thead>
//             <tr>
//               <th>SL No.</th>
//               <th>Title</th>
//               <th>Buyer Email</th>
//               <th>Bid Price</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {/* row 1 */}

//             {bids.map((bid, index) => (
//               <tr>
//                 <th> {index + 1}</th>
//                 <td>
//                   <div className="flex items-center gap-3">
//                     {bid.product_title}
//                     {/* <div className="avatar">
//                       <div className="mask mask-squircle h-12 w-12">
//                         {/* <img
//                           src={bid.buyer_image}
//                           alt="Avatar Tailwind CSS Component"
//                         /> 
//                       </div>
//                     </div>
//                     <div>
//                       <div className="font-bold">{bid.buyer_name}</div>
//                     </div> */}
//                   </div>
//                 </td>
//                 <td>
//                   {/* Zemlak, Daniel and Leannon
//           <br /> */}
//                   {bid.buyer_email}
//                 </td>
//                 <td>{bid.bid_price}</td>
//                 <td>
//                   {bid.status === "pending" ? (
//                     <div className="badge badge-warning">{bid.status}</div>
//                   ) : (
//                     <div className="badge badge-success">{bid.status}</div>
//                   )}
//                 </td>
//                 <th>
//                   <button
//                     onClick={() => handleDeleteBid(bid._id)}
//                     className="btn btn-outline btn-xs"
//                   >
//                     Remove Bid
//                   </button>
//                 </th>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default MyBids;


import React, { useEffect, use, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { Navigate } from "react-router-dom";
import Swal from "sweetalert2";

const MyBids = () => {
  const { user } = use(AuthContext);

  const [bids, setBids] = useState([]);
  const [products, setProducts] = useState([]);

  // Fetch Products
  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => console.log(err));
  }, []);

  // Fetch User Bids
  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:3000/bids?email=${user?.email}`)
        .then((res) => res.json())
        .then((data) => {
          setBids(data);
        })
        .catch((err) => console.log(err));
    }
  }, [user?.email]);

  // Merge Product Title
  const myBids = bids.map((bid) => {
    const product = products.find(
      (item) => item._id.toString() === bid.product.toString()
    );

    return {
      ...bid,
      product_title: product?.title || "Product Not Found",
    };
  });

  const handleDeleteBid = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your bid has been deleted.",
                icon: "success",
              });

              const remainingBids = bids.filter(
                (bid) => bid._id !== _id
              );
              setBids(remainingBids);
            }
          });
      }
    });
  };

  if (!user) {
    return <Navigate to="/" />;
  }

  return (
    <div>
      <h3 className="ml-4 text-xl font-semibold">
        Total Bids : {myBids.length}
      </h3>

      <div className="overflow-x-auto mt-5">
        <table className="table">
          <thead>
            <tr>
              <th>SL No.</th>
              <th>Title</th>
              <th>Buyer Email</th>
              <th>Bid Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {myBids.map((bid, index) => (
              <tr key={bid._id}>
                <th>{index + 1}</th>

                <td>{bid.product_title}</td>

                <td>{bid.buyer_email}</td>

                <td>${bid.bid_price}</td>

                <td>
                  {bid.status === "pending" ? (
                    <div className="badge badge-warning">
                      {bid.status}
                    </div>
                  ) : (
                    <div className="badge badge-success">
                      {bid.status}
                    </div>
                  )}
                </td>

                <td>
                  <button
                    onClick={() => handleDeleteBid(bid._id)}
                    className="btn btn-outline btn-xs"
                  >
                    Remove Bid
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBids;