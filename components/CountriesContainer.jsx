import React, { useEffect, useState } from 'react'
// import countriesData from '../countriesData.js'
 import CountryCard from "./CountryCard.jsx"
import CountriesCardsShimmer from "./CountriesCardsShimmer.jsx"

export default function CountriesContainer({query,countriesData,setCountriesData}) {


    // let countriesData = []; 

    // fetch ye data lekr aa rha h from a very distant place due to which it takes alot of time to figure out the data. So reactHook usne data ko update kr dia hoga as per the initial value of countriesData that is [] empty array , later on countries h vo update ho rhe honge but show ni honge => so we already know the way to make it work use useState instead of casual countriesData component.

    useEffect(() => {
        fetch('https://restcountries.com/v3.1/independent?status=true')
        .then((res) => res.json())
        .then((data) => {
            setCountriesData((val) => {return (val = data)});
        })
    }, [])


    const countryCards =(countriesData.filter((country) => {
        return  (country.name.common.toLowerCase().includes(query) || 
    country.region.toLowerCase().includes(query));
    }).map((country) => {
        return (
            <CountryCard 
                name={country.name.common} 
                flag={country.flags.svg} 
                population={country.population} 
                region={country.region} 
                capital={country.capital?.[0]} 
                key={country.name.common} 
                data={country}
            />
        )
    }) )

    return countryCards.length == 0 ? (<CountriesCardsShimmer />) : (
        <>
            <div className='countries-container'>
                {countryCards}
            </div>
        </>
    )
}