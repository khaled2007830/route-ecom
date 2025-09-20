import React from 'react'
import MainSlider from './../../_component/navbar/mainSlider/page';
import AllCategories from '../../_component/AllCategories/page';
import Products from './../products/page';

export default function Home() {
  return (
    <div>
      <MainSlider />
      <AllCategories />
      <Products />
    </div>
  )
}
