import React from "react";

export default function SelectMenu({setQuery}){
    return (
        <select className="filter-by-region"
        onChange={((ev) => {
            setQuery(ev.target.value.toLowerCase());
            console.log(ev.target.value)
        })} >
            <option hidden >Filter By Region</option>
            <option value="Africa">Africa</option>
            <option value="America">Americas</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="Oceania">Oceania</option>
        </select>
    )
}