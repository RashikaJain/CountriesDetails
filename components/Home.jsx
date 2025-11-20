import SearchBar from "./SearchBar" 
import SelectMenu from "./SelectMenu"
import CountriesContainer from "./CountriesContainer"
import {useState} from "react"
import { themeelems } from '../Hooks/themeContextHook'

export default function Home() {


  const [query, setQuery] = useState("");
  const [countriesData,setCountriesData] = useState([]);
  const [isdark,setDark] = themeelems();
  return (
    <main className={isdark ? 'dark' : ''}>
      <div className="search-filter-container">
        <SearchBar setQuery={setQuery} />
        <SelectMenu setQuery={setQuery}/>
      </div>
      <CountriesContainer
        query={query}
        countriesData={countriesData}
        setCountriesData={setCountriesData}
      />
    </main>
  );
}
