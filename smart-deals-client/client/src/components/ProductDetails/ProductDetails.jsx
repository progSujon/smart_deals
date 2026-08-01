import { useLoaderData } from "react-router-dom";
import React, { useRef, useState,useEffect, useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { use } from "react";
import Swal from 'sweetalert2'
import { Link } from "react-router-dom";
 



const ProductDetails = () => {
  const {_id:productId,image,title,created_at:postDate,email,seller_name,seller_image,seller_contact,price_max,location,category} = useLoaderData();
  const [bids,setBids] = useState([])
  const {user} = useContext(AuthContext)
  console.log('print user from product page - ',user?.email);
  
  const sellerImage = 'https://i.ibb.co.com/KcsLGPp9/empty-user.jpg'
  
  
  const bidModalRef = useRef(null);

  useEffect(() => {
    fetch(`http://localhost:3000/products/bids/${productId}`)
    .then(res => res.json())
    .then(data => {
      console.log('bids for this product',data)
      setBids(data)
    })
  },[productId])


const handleBidModalOpen = () => {
  if (!user) {
    Swal.fire({
      icon: "warning",
      title: "Please Login First",
      text: "You need to login to place a bid.",
      confirmButtonText: "Login",
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/login");
      }
    });

    return;
  }

  bidModalRef.current.showModal();
};

//   const handleBidSubmit= (e) => {
//     e.preventDefault();

//     if(!user){
//       Swal.fire({
//   icon: "error",
//   title: "Oops...",
//   text: "Please Login First!",
//   footer: "<a href=\"#\">Why do I have this issue?</a>"
//     });
//     }else{
//     const name = e.target.name.value;
//     const email = e.target.email.value;
//     const bid = e.target.bid.value;
//     console.log(productId,name,email,bid);
//     const newBid = {
//       product:productId,
//       buyer_name:name,
//       buyer_email:email,
//       buyer_image:user?.photoURL,
//       bid_price:bid,
//       status:'pending'
//     }

//     fetch('http://localhost:3000/bids',{
//       method:'POST',
//       headers:{
//         'content-type':'application/json'
//       },
//       body:JSON.stringify(newBid)
//       }
//     )
//     .then(res => res.json())
//     .then(data => {
//       if (data.insertedId) {
//         bidModalRef.current.close()
//         Swal.fire({
//   position: "top-end",
//   icon: "success",
//   title: "Your bid has been place",
//   showConfirmButton: false,
//   timer: 1500
// });

// newBid._id = data.insertedId;
// const newBids = [...bids, newBid];
// newBids.sort((a,b) => b.bid_price - a.bid_price)
// setBids(newBids)
//       }
//       console.log('after placing bid',data);
      
//     })
//     }
//   }

const handleBidSubmit = async (e) => {
  e.preventDefault();

  if (!user) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please Login First!",
    });
    return;
  }

  const form = e.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const bid = Number(form.bid.value);

  if (!bid || bid <= 0) {
    Swal.fire({
      icon: "warning",
      title: "Invalid Bid",
      text: "Please enter a valid bid amount.",
    });
    return;
  }

  const newBid = {
    product: productId, // শুধু string পাঠাও
    buyer_name: name,
    buyer_email: email,
    buyer_image: user?.photoURL || "",
    bid_price: bid,
    status: "pending",
  };

  try {
    const res = await fetch("http://localhost:3000/bids", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBid),
    });

    const data = await res.json();

    if (data.insertedId) {
      bidModalRef.current.close();

      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Your bid has been placed",
        showConfirmButton: false,
        timer: 1500,
      });

      const updatedBid = {
        ...newBid,
        _id: data.insertedId,
      };

      const updatedBids = [...bids, updatedBid].sort(
        (a, b) => b.bid_price - a.bid_price
      );

      setBids(updatedBids);

      form.reset();
    }
  } catch (error) {
    console.error(error);

    Swal.fire({
      icon: "error",
      title: "Something went wrong",
      text: "Please try again later.",
    });
  }
};
  
  const condition =  email == user?.email 

  

  return (
    <section className="bg-slate-100 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-5 ">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* LEFT */}

          <div className="lg:col-span-5">

            <img
              src={image}
              alt={title}
              loading="lazy"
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
                  {price_max}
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
                disabled={!user || email == user.email}
                className="h-16 rounded-2xl bg-gradient-to-r from-violet-700 to-purple-500 text-xl font-semibold text-white transition hover:opacity-90 w-full"
              >
                  {condition ? (
    <span>Update My Product</span>
  ) : (
    <span>I Want Buy This Product</span>
  )}
                {/* I Want Buy This Product */}
              </button>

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
