import React, { useContext } from 'react'
import SearchBar from './SearchBar'
import { useState } from 'react';
import { themeelems } from '../Hooks/themeContextHook';

export default function Header() {
  const [isdark,setDark] = themeelems();
  return (
    <header className={`header-container ${isdark ? 'dark' : ''}`}>
        <div className="header-content">
            <h2 className="title">
                <a href="/">Where in the world?</a>
            </h2>
            <p className="theme-changer" onClick={() => {
              setDark(!isdark)
               localStorage.setItem('isDarkMode', !isdark)}
              }><i className={`fa-solid fa-${isdark ? 'sun' : 'moon'}`}>{`${isdark ? ' Light Mode' : ' Dark Mode'}`}</i></p>
        </div>
    </header>
  )
}
