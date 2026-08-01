import React from 'react'
import { NavLink } from 'react-router-dom'

const Hero = () => {
  return (
    
    <div className="hero bg-base-200 h-[400px]">
  <div className="hero-content text-center">
    <div className="max-w-md">
      <h1 className="text-5xl font-bold">Deal Your <span className='text-primary'>Products</span> </h1>
      <h1 className="text-5xl font-bold">In A <span className='text-primary' >Smart</span>  Way!</h1>
      <p className="py-6 t-color">
        SmartDeals helps you spell,resell,and shop from trusted local sellers -- all in one place!
      </p>
      {/* <button ">Watch All Products</button> */}
      <NavLink className="btn btn-primary" to="/allProducts">All Products</NavLink>
    </div>
  </div>
</div>

  )
}

export default Hero