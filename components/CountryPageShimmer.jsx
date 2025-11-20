import React from 'react'
import "./EachCountryCardShimmer.css"

export default function CountryPageShimmer() {
  return (
    <div className='country-details  shimmer-main'>
        <div className='shimmer-img'></div>
        <div className='details-text-container shimmer-inner'>
            <div className='name'></div>
            <div className='details-text details-text-shimmer'></div>
        </div>

    </div>
  )
}
