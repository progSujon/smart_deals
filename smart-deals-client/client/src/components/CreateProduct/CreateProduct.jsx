import React from "react";
import { useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { Navigate } from "react-router-dom";


const CreateProduct = () => {
    const { user } = useContext(AuthContext);
    console.log(user);

    const handleSubmit = (e) => {
      e.preventDefault();
      const title = e.target.title.value;
      const price_min = e.target.minPrice.value;
      const price_max = e.target.maxPrice.value;
      const email= e.target.email.value;
      const category = e.target.productCategory.value;
    //   const create_at = e.target.
      const image = e.target.image.value
    //   const status = e.target.status.value;
      const Location = e.target.sellerlocation.value;
      const seller_image=e.target.sellerImage.value;
      const seller_name= e.target.sellerName.value
      const condition = e.target.condition.value;
      const usage = e.target.usage.value;
      const description = e.target.productCategory.value;
      const seller_contact = e.target.seller_contact.value;
    //   console.log(title, price_min, price_max, email,category,image,location,seller_image,seller_name,condition,usage,description,seller_contact);
      const product = {
        title,
        price_min,price_max,email,category,image,Location,seller_image,seller_name,condition,usage,description,seller_contact
      }
      console.log(product);

      fetch("http://localhost:3000/products",{
        method:'POST',
        headers:{
            'content-type':"application/json"
        },
        body:JSON.stringify(product)
      }
      )
      .then(res => res.json())
      .then(data => {
        console.log('after fetching data :',data);
      })
      form.reset()
      
    };

    if (!user) {
      return <Navigate to={'/'}/>
    }
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-4xl font-bold text-center mb-6">
        Create <span className="text-primary">A Product</span>
      </h1>

      <form onSubmit={handleSubmit} className="bg-base-200 border border-base-300 rounded-2xl shadow-xl p-6 space-y-4">
        {/* Row 1 */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Title</label>
            <input
              type="text"
              placeholder="e.g. iPhone 15 Pro"
              name="title"
              className="input input-bordered bg-base-100 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Category</label>

            <select
              name="productCategory"
              className="select select-bordered bg-base-100 w-full"
            >
              <option>Select Category</option>
              <option>Mobile</option>
              <option>Laptop</option>
              <option>Camera</option>
              <option>Watch</option>
            </select>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2 ">
              Min Price ($)
            </label>

            <input
              type="number"
              placeholder="Minimum Price"
              name="minPrice"
              className="input input-bordered bg-base-100 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Max Price ($)
            </label>

            <input
              type="number"
              placeholder="Maximum Price"
              name="maxPrice"
              className="input input-bordered bg-base-100 w-full"
            />
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Product Condition
            </label>

            <div className="flex items-center gap-6 mt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="condition"
                  className="radio radio-primary radio-sm"
                />
                <span>Brand New</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="condition"
                  className="radio radio-primary radio-sm"
                />
                <span>Used</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Product Usage Time
            </label>

            <input
              type="text"
              placeholder="e.g. 1 Year"
              name="usage"
              className="input input-bordered bg-base-100 w-full"
            />
          </div>
        </div>

        {/* Product Image */}

        <div>
          <label className="block text-sm font-semibold mb-2">
            Product Image URL
          </label>

          <input
            type="text"
            placeholder="https://..."
            name="image"
            className="input input-bordered bg-base-100 w-full"
          />
        </div>

        {/* Seller */}

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Seller Name
            </label>

            <input
              type="text"
              placeholder="Seller Name"
              defaultValue={user?.displayName}
              name="sellerName"
              className="input input-bordered bg-base-100 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Seller Email
            </label>

            <input
              type="email"
              placeholder="Seller Email"
              defaultValue={user?.email}
              name="email"
              className="input input-bordered bg-base-100 w-full"
            />
          </div>
        </div>

        {/* Contact */}

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Seller Contact
            </label>

            <input
              type="text"
              placeholder="+8801XXXXXXXXX"
              name="seller_contact"
              className="input input-bordered bg-base-100 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Seller Image URL
            </label>

            <input
              type="text"
              placeholder="https://..."
              defaultValue={user?.photoURL}
              name="sellerImage"
              className="input input-bordered bg-base-100 w-full"
            />
          </div>
        </div>

        {/* Location */}

        <div>
          <label className="block text-sm font-semibold mb-2">Location</label>

          <input
            type="text"
            placeholder="City, Country"
            name="sellerlocation"
            className="input input-bordered bg-base-100 w-full"
          />
        </div>

        {/* Description */}

        <div>
          <label className="block text-sm font-semibold mb-2">
            Product Description
          </label>

          <textarea
            rows="3"
            placeholder="Write something about your product..."
            name="product_description"
            className="textarea textarea-bordered bg-base-100 w-full"
          ></textarea>
        </div>

        {/* Button */}

        <button type="submit" className="btn btn-primary w-full text-lg">
          Create Product
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;
