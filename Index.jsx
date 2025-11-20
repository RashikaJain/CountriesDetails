import { createRoot } from "react-dom/client";
import React from "react";
import App from "./App";
import { createBrowserRouter,RouterProvider } from "react-router-dom";
import Contact from "./components/Contact";
import Header from "./components/Header";
import Home from "./components/Home.jsx";
import Error from "./components/Error.jsx";
import CountryDetails from "./components/CountryDetails.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    errorElement: <Error/>,
    children:[
      {
        path: "/",
        element: <Home/>
      },
      {
        path: "/contact",
        element:  <Contact/>
      },
      {
        path:"/:country",
        element: <CountryDetails/>
      }
    ]
  },
  
]);

const root = createRoot(document.querySelector('#root'));

root.render(
    <>
        <RouterProvider router={router} />
    </>
)