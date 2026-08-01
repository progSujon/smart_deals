import React from 'react'
import Hero from '../Hero/Hero';

import LatestProducts from '../LatestProducts/LatestProducts';

const LatestProductsPromise = fetch('http://localhost:3000/latest-products').then(res => res.json());
const Home = () => {
  return (
    <>
      <Hero/>
      <LatestProducts LatestProductsPromise={LatestProductsPromise} />
    </>
  )
}

export default Home