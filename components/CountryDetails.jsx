import { useState,useEffect } from 'react';
import  "./countryDetail.css"
import { useLocation , useParams } from 'react-router-dom';
import Error from './Error';
import { Link } from 'react-router-dom';
import CountryPageShimmer from './CountryPageShimmer';
import { themeelems } from '../Hooks/themeContextHook';


// const isdark = useOutletContext();

export default function CountryDetails() {
  const [isdark,setDark] =  themeelems();
  // const countryName = new URLSearchParams(location.search).get('name');
  const params =  useParams();      // url se data fetch krna h to we use params so what happened is when we use routers vhan pe hmne dynamic routing ki thi :/country usee krke to useParams will help us to find ki country ki place pe url me kya fill kiia gya h,so that we can show the information according to that 
  const {state} = useLocation();   // to get the data from the link tag 
  const countryName = params.country;

  const [countryData, setCountryData] = useState(null)
  const [errorState,setErrorState] = useState(false)

  function setDatainState(data)
  {
    setCountryData({
      name: data.name.common,
      nativeName: Object.values(data.name.nativeName)[0].common,
      population: data.population,
      region: data.region,
      subregion: data.subregion,
      domain: data.tld,
      currencies: Object.values(data.currencies)
      .map((currency) => currency.name)
      .join(','),
      capital: data.capital,
      languages: Object.values(data.languages).join(','),
      flag: data.flags.svg,
      border: []
    })

    if(!data.borders) data.borders = [];
      Promise.all(data.borders?.map(
        (brdr) => {
        return fetch(`https://restcountries.com/v3.1/alpha/${brdr}`)
        .then((res) => res.json())
        .then(([borderCountry]) => {return borderCountry.name.common})
        }
      ))
      .then((countrynames) => {
        setCountryData((prevstate => ({...prevstate, border: countrynames})))
      })
  }

  useEffect(() => {

    if(state)
    {
      setDatainState(state);
      return;
    }

    fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
    .then((res) => res.json())
    .then(([data]) => { 
      setDatainState(data);
    })
    .catch((err) => {
      setErrorState(true);
    })
  },[countryName])

  if(errorState)
  {
    return (<div>Country not found</div>);
  }
  return countryData === null ? (<CountryPageShimmer/>)  : (
    <main className={isdark ? 'dark' : ''}>
      <div className="country-details-container">
        <span className="back-button" onClick={() => {history.back()}}>
          <i className="fa-solid fa-arrow-left" ></i>&nbsp; Back
        </span>
        <div className="country-details">
          <img src={countryData.flag} alt={countryData.name} />
          <div className="details-text-container">
            <h1>{countryData.name}</h1>
            <div className="details-text">
              <p><b>Native Name:</b><span className="native-name">{countryData.nativeName}</span></p>
              <p><b>Population: </b><span className="population">
                {countryData.population.toLocaleString('en-IN')}</span></p>
              <p><b>Region: </b><span className="region">{countryData.region}</span></p>
              <p><b>Sub Region: </b><span className="sub-region"></span>{countryData.subregion}</p>
              <p><b>Capital: </b><span className="capital">{countryData.capital.join(',')}</span></p>
              <p>
                <b>Top Level Domain: </b><span className="top-level-domain">{countryData.domain}</span>
              </p>
              <p><b>Currencies: </b><span className="currencies">
                {countryData.currencies}</span></p>
              <p><b>Languages: </b><span className="languages">{countryData.languages}</span></p>
            </div>
            {countryData.border.length != 0 && <div className="border-countries"><b>Border Countries: </b>&nbsp;
            {
              countryData.border.map((borderCountry)=> 
               <Link key={borderCountry} to={`/${borderCountry}`}>{borderCountry}</Link>)
            }
            </div>}
          </div>
        </div>
      </div>
    </main>
  )
}
