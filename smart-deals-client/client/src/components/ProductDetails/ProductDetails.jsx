import { useLoaderData } from "react-router-dom";
import React, { useRef, useState,useEffect } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { use } from "react";
import Swal from 'sweetalert2'
import { Link } from "react-router-dom";



const ProductDetails = () => {
  const {_id:productId,image,title,created_at:postDate,seller_name,seller_image,seller_contact,location,category} = useLoaderData();
  const [bids,setBids] = useState([])
  console.log(bids);
  
  const sellerImage = 'https://i.ibb.co.com/KcsLGPp9/empty-user.jpg'
  
  
  const bidModalRef = useRef(null);
  const {user} = use(AuthContext)

  useEffect(() => {
    fetch(`http://localhost:3000/products/bids/${productId}`)
    .then(res => res.json())
    .then(data => {
      console.log('bids for this product',data)
      setBids(data)
    })
  },[productId])

  const handleBidModalOpen = () => {
    bidModalRef.current.showModal();
  };

  const handleBidSubmit= (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = e.target.bid.value;
    console.log(productId,name,email,bid);
    const newBid = {
      product:productId,
      buyer_name:name,
      buyer_email:email,
      buyer_image:user?.photoURL,
      bid_price:bid,
      status:'pending'
    }

    fetch('http://localhost:3000/bids',{
      method:'POST',
      headers:{
        'content-type':'application/json'
      },
      body:JSON.stringify(newBid)
      }
    )
    .then(res => res.json())
    .then(data => {
      if (data.insertedId) {
        bidModalRef.current.close()
        Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Your bid has been place",
  showConfirmButton: false,
  timer: 1500
});

newBid._id = data.insertedId;
const newBids = [...bids, newBid];
newBids.sort((a,b) => b.bid_price - a.bid_price)
setBids(newBids)
      }
      console.log('after placing bid',data);
      
    })
    

  }
  // return (
  //   <div className="">
  //     <div className="flex">
  //       <div className="w-[40%]">
  //         <div><img src={image} alt="" /></div>
  //         <div>
  //           <p></p>
  //         </div>

  //       </div>
  //       <div>
  //         <h1 className="text-5xl">{title}</h1>

  //         <div>
  //           <h1 className="text-[24px]">Product Details</h1>
  //           <p><b>Product ID:</b>{productId}</p>
  //           <p><b>Posted:</b>{postDate}</p>
  //         </div>
  //         <div>
  //           <h3 className="text-[24px]">Seller Information</h3>
  //           <div className="flex"><img className="rounded-full" width={40} src = {sellerImage} alt="" /> {seller_name}</div>
  //           <p>{seller_contact}</p>
  //           <p>{location}</p>
  //         </div>
  //         <button onClick={handleBidModalOpen} className="btn btn-primary">
  //           I want to buy this product
  //         </button>
  //         {/* Open the modal using document.getElementById('ID').showModal() method */}

  //         <dialog
  //           ref={bidModalRef}
  //           className="modal modal-bottom sm:modal-middle"
  //         >
  //           <div className="modal-box">
  //             <h3 className="font-bold text-lg">Give the best offer</h3>
  //             <p className="py-4">Offer something seller can not resist</p>

  //             <form onSubmit={handleBidSubmit}>
  //               <fieldset className="fieldset">
  //                 <label className="label">Name</label>
  //                 <input type="text" name="name" defaultValue={user?.displayName} />
  //                 <label className="label">gmail</label>
  //                 <input
  //                   type="text"
  //                   name="email" readOnly
  //                   defaultValue={user?.email}
  //                 />
  //                 <label className="label">bids</label>
  //                 <input
  //                   type="text"
  //                   name="bid"
  //                   placeholder="enter your bids amount"
  //                 />
  //                 <div>
  //                   <a className="link link-hover">Forgot password?</a>
  //                 </div>
  //                 <button  className="btn btn-primary mt-4">place your bids</button>
  //               </fieldset>
  //             </form>
  //             <div className="modal-action">
  //               <form method="dialog">
  //                 {/* if there is a button in form, it will close the modal */}
  //                 <button className="btn">cancel</button>
  //               </form>
  //             </div>
  //           </div>
  //         </dialog>
  //       </div>
  //     </div>
  //     {/* bids for this product */}
  //     <div>
  //       <h3 className="text-3xl">Bids for this Product: <span className="text-primary">{bids.length}</span></h3>
  //       {/* bids table */}
  //       <div className="overflow-x-auto">
  // <table className="table">
  //   {/* head */}
  //   <thead>
  //     <tr>
  //       <th>
  //         SL No.
  //       </th>
  //       <th>Buyer Name</th>
  //       <th>Buyer Email</th>
  //       <th>Bid Price</th>
  //       <th>Actions</th>
  //     </tr>
  //   </thead>
  //   <tbody>
  //     {/* row 1 */}

  //     {
  //       bids.map((bid,index) =>  <tr>
  //       <th> {index+1}</th>
  //       <td>
  //         <div className="flex items-center gap-3">
  //           <div className="avatar">
  //             <div className="mask mask-squircle h-12 w-12">
  //               <img
  //                 src={bid.buyer_image}
  //                 alt="Avatar Tailwind CSS Component" />
  //             </div>
  //           </div>
  //           <div>
  //             <div className="font-bold">{bid.buyer_name}</div>
  //             <div className="text-sm opacity-50">United States</div>
  //           </div>
  //         </div>
  //       </td>
  //       <td>
  //         {/* Zemlak, Daniel and Leannon
  //         <br /> */}
  //         {bid.buyer_email}
  //       </td>
  //       <td>{bid.bid_price}</td>
  //       <th>
  //         <button className="btn btn-ghost btn-xs">details</button>
  //       </th>
  //     </tr>)
  //     }

  //   </tbody>

  // </table>
  //       </div>
  //     </div>
  //   </div>
  // );

//   return (
//   <div className="max-w-7xl mx-auto px-4 py-10">

//     <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

//       {/* Left Side */}
//       <div>

//         <img
//           src={image}
//           alt={title}
//           className="w-full h-[520px] object-cover rounded-xl bg-gray-200"
//         />

//         <div className="bg-white rounded-xl shadow-md p-6 mt-6">

//           <h2 className="text-3xl font-bold mb-6">
//             Product Description
//           </h2>

//           <div className="flex justify-between border-b pb-4 mb-5">

//             <p>
//               <span className="font-semibold text-purple-600">
//                 Condition :
//               </span>{" "}
//               New
//             </p>

//             <p>
//               <span className="font-semibold text-purple-600">
//                 Usage Time :
//               </span>{" "}
//               3 Month
//             </p>

//           </div>

//           <p className="text-gray-500 leading-8">
//             Lorem ipsum dolor sit amet consectetur adipisicing elit.
//             Quisquam, dolores. Lorem ipsum dolor sit amet consectetur
//             adipisicing elit. Deleniti, molestiae.
//           </p>

//         </div>

//       </div>

//       {/* Right Side */}

//       <div>

//         <button className="mb-5 font-medium hover:text-primary">
//           ← Back To Products
//         </button>

//         <h1 className="text-5xl font-bold leading-tight">
//           {title}
//         </h1>

//         <span className="inline-block mt-4 px-4 py-1 rounded-full bg-purple-100 text-purple-600 text-sm">
//           Art And Hobbies
//         </span>

//         {/* Price */}

//         <div className="bg-white rounded-xl shadow-md p-6 mt-6">

//           <h2 className="text-4xl font-bold text-green-500">
//             $22.5 - 30
//           </h2>

//           <p className="mt-2 text-gray-500">
//             Price starts from
//           </p>

//         </div>

//         {/* Product Details */}

//         <div className="bg-white rounded-xl shadow-md p-6 mt-6">

//           <h2 className="text-2xl font-bold mb-5">
//             Product Details
//           </h2>

//           <p className="mb-2">
//             <span className="font-semibold">
//               Product ID:
//             </span>{" "}
//             {productId}
//           </p>

//           <p>
//             <span className="font-semibold">
//               Posted:
//             </span>{" "}
//             {postDate}
//           </p>

//         </div>

//         {/* Seller */}

//         <div className="bg-white rounded-xl shadow-md p-6 mt-6">

//           <h2 className="text-2xl font-bold mb-6">
//             Seller Information
//           </h2>

//           <div className="flex items-center gap-4">

//             <img
//               src={sellerImage}
//               alt=""
//               className="w-16 h-16 rounded-full object-cover"
//             />

//             <div>

//               <h3 className="text-lg font-semibold">
//                 {seller_name}
//               </h3>

//               <p className="text-gray-500">
//                 {seller_contact}
//               </p>

//             </div>

//           </div>

//           <div className="mt-5 space-y-2">

//             <p>
//               <span className="font-semibold">
//                 Location:
//               </span>{" "}
//               {location}
//             </p>

//             <p>
//               <span className="font-semibold">
//                 Status:
//               </span>

//               <span className="ml-2 bg-yellow-400 text-black rounded-full px-3 py-1 text-xs">
//                 On Sale
//               </span>

//             </p>

//           </div>

//         </div>

//         {/* Button */}

//         <button
//           onClick={handleBidModalOpen}
//           className="w-full mt-6 h-14 rounded-xl bg-gradient-to-r from-violet-700 to-purple-500 text-white text-lg font-semibold hover:opacity-90 transition"
//         >
//           I Want Buy This Product
//         </button>

//       </div>

//     </div>

//     {/* Bids Table */}

//     <div className="mt-16">

//       <h2 className="text-3xl font-bold mb-6">
//         Bids ({bids.length})
//       </h2>

//       <div className="overflow-x-auto rounded-xl border">

//         <table className="table">

//           <thead>

//             <tr>

//               <th>#</th>

//               <th>Buyer</th>

//               <th>Email</th>

//               <th>Bid Price</th>

//             </tr>

//           </thead>

//           <tbody>

//             {bids.map((bid, index) => (

//               <tr key={bid._id}>

//                 <td>{index + 1}</td>

//                 <td className="flex items-center gap-3">

//                   <img
//                     src={bid.buyer_image}
//                     className="w-10 h-10 rounded-full"
//                     alt=""
//                   />

//                   {bid.buyer_name}

//                 </td>

//                 <td>{bid.buyer_email}</td>

//                 <td>${bid.bid_price}</td>

//               </tr>

//             ))}

//           </tbody>

//         </table>

//       </div>

//     </div>

//   </div>
// );

  return (
    <section className="bg-slate-100 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-5 ">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* LEFT */}

          <div className="lg:col-span-5">

            <img
              src={image}
              alt={title}
              className="w-full aspect-square object-cover rounded-2xl"
            />

            <div className="bg-white rounded-2xl p-8 mt-8">

              <h2 className="text-2xl font-bold text-slate-900">
                Product Description
              </h2>

              <div className="flex justify-between mt-8 pb-5 border-b text-black">

                <p className="text-base">
                  <span className="font-semibold text-violet-600">
                    Condition :
                  </span>{" "}
                  New
                </p>

                <p className="text-base">
                  <span className="font-semibold text-violet-600">
                    Usage Time :
                  </span>{" "}
                  3 Month
                </p>

              </div>

              <p className="mt-6 text-gray-500 leading-6 text-[16px]">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Perferendis laboriosam officiis asperiores suscipit fugiat
                quaerat doloremque consequatur optio natus recusandae.
              </p>

            </div>

          </div>

          {/* RIGHT */}

          <div className="lg:col-span-7 flex flex-col">

            <Link
              to="/allProducts"
              className="text-lg font-medium text-slate-600 hover:text-violet-600 "
            >
              ← Back To Products
            </Link>

            <h1 className=" text-5xl font-bold leading-tight text-slate-900 mb-2">
              {title}
            </h1>

            <span className="inline-flex self-start rounded-full bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700">
              {category}
            </span>

            <div className="space-y-6 mt-4">

              {/* PRICE */}

              <div className="bg-white rounded-2xl p-4">

                <h2 className="text-2xl  text-green-500">
                  $22.5 - 30
                </h2>

                <p className="mt-2 text-black">
                  Price starts from
                </p>

              </div>

              {/* DETAILS */}

              <div className="bg-white rounded-2xl p-8">

                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  Product Details
                </h2>

                <div className="space-y-2 text-black">

                  <p className="text-l text-black">
                    <span>
                      Product ID:
                    </span>{" "}
                    {productId}
                  </p>

                  <p className="text-l">
                    <span >
                      Posted:
                    </span>{" "}
                    {postDate}
                  </p>

                </div>

              </div>

              {/* SELLER */}

              <div className="bg-white rounded-2xl p-8 text-black">

                <h2 className="text-2xl font-bold mb-2">
                  Seller Information
                </h2>

                <div className="flex items-center gap-5">

                  <img
                    src={sellerImage}
                    alt=""
                    className="w-16 h-16 rounded-full object-cover"
                  />

                  <div>

                    <h3 className=" text-black font-semibold">
                      {seller_name}
                    </h3>

                    <p className="text-black">
                      {seller_contact}
                    </p>

                  </div>

                </div>

                <div className="mt-2 space-y-2">

                  <p className="text-l">
                    <span className="font-semibold">
                      Location:
                    </span>{" "}
                    {location}
                  </p>

                  <p className="text-l">
                    <span className="font-semibold">
                      Status:
                    </span>

                    <span className="ml-3 rounded-full bg-yellow-400 px-3 py-1 text-sm font-medium">
                      On Sale
                    </span>

                  </p>

                </div>

              </div>

              {/* BUTTON */}

              <button
                onClick={handleBidModalOpen}
                className="h-16 rounded-2xl bg-gradient-to-r from-violet-700 to-purple-500 text-xl font-semibold text-white transition hover:opacity-90 w-full"
              >
                I Want Buy This Product
              </button>

            {/* <dialog
            ref={bidModalRef}
            className="modal modal-bottom sm:modal-middle"
          >
            <div className="modal-box">
              <h3 className="font-bold text-lg">Give the best offer</h3>
              <p className="py-4">Offer something seller can not resist</p>

              <form onSubmit={handleBidSubmit}>
                <fieldset className="fieldset">
                  <label className="label">Name</label>
                  <input type="text" name="name" defaultValue={user?.displayName} />
                  <label className="label">gmail</label>
                  <input
                    type="text"
                    name="email" readOnly
                    defaultValue={user?.email}
                  />
                  <label className="label">bids</label>
                  <input
                    type="text"
                    name="bid"
                    placeholder="enter your bids amount"
                  />
                  <div>
                    <a className="link link-hover">Forgot password?</a>
                  </div>
                  <button  className="btn btn-primary mt-4">place your bids</button>
                </fieldset>
              </form>
              <div className="modal-action">
                <form method="dialog">
                  //if there is a button in form, it will close the modal 
                  <button className="btn">cancel</button>
                </form>
              </div>
            </div>
          </dialog> */}
          <dialog
  ref={bidModalRef}
  className="modal modal-bottom sm:modal-middle"
>
  <div className="modal-box max-w-lg rounded-2xl p-8">

    {/* Header */}
    <div className="text-center mb-8">
      <h2 className="text-3xl font-bold">
        Place Your Bid
      </h2>

      <p className="text-base-content/70 mt-2">
        Make your best offer. The seller will review the highest bid.
      </p>
    </div>

    <form onSubmit={handleBidSubmit} className="space-y-5">

      {/* Name */}
      <div>
        <label className="label">
          <span className="label-text font-semibold">
            Full Name
          </span>
        </label>

        <input
          type="text"
          name="name"
          defaultValue={user?.displayName}
          readOnly
          className="input input-bordered focus:outline-none w-full bg-base-200"
        />
      </div>

      {/* Email */}
      <div>
        <label className="label">
          <span className="label-text font-semibold">
            Email
          </span>
        </label>

        <input
          type="email"
          name="email"
          defaultValue={user?.email}
          readOnly
          className="input input-bordered focus:outline-none w-full bg-base-200"
        />
      </div>

      {/* Bid */}
      <div>
        <label className="label">
          <span className="label-text font-semibold">
            Bid Amount ($)
          </span>
        </label>

        <input
          type="number"
          name="bid"
          placeholder="Enter your offer"
          className="input input-bordered w-full focus:outline-none focus:input-primary"
          required
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 pt-4">

        <form method="dialog">
          <button
            type="submit"
            className="btn btn-ghost"
          >
            Cancel
          </button>
        </form>

        <button
          type="submit"
          className="btn btn-primary px-8"
        >
          💰 Place Bid
        </button>

      </div>

    </form>

  </div>
</dialog>


            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ProductDetails;
