import React from 'react'
import "./CountriesCardShimmer.css"

export default function CountriesCardsShimmer() {

  const arrayElements = Array.from({length: 10}).map((el,ind) => {
    return (<div key={ind} className='country-card shimmer-card'>
      <div className='img-class'></div>
      <div className='sub-class'></div>
      <div className='sub-class'></div>
      <div className='sub-class'></div>
      <div className='sub-class'></div>
    </div>);
  })
  return (
    <div className='countries-container'>
        {arrayElements}
    </div>

  )
}
