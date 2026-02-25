import { useState } from "react";
import logo from "../assets/cooking-logo-clipart-xl.png";
function SearchBar({ setSearch, setIsVeg, showFavs, setShowFavs }) {
  return (
    <>
      <div className="flex items-center bg-green-200 h-15 w-full">
        <img src={logo} alt="Logo" className=" h-10 pl-10" />

        <h1 className="pl-110 font-mono">Put the ingredients name here-</h1>
        <div className="pl-8">
          <input
            className="border-black bg-white"
            type="text"
            onChange={(e) => setSearch(e.target.value)}
          ></input>
        </div>
        <label className="flex gap-2 font-mono pl-50">
          <input type="checkbox" className="accent-green-600" onChange={(e) => setIsVeg(e.target.checked)}/>
          Veg-only
        </label>
        <div className="pl-35">
          <button className="font-mono" onClick={() => setShowFavs(!showFavs)}>❤️My Favs</button>
        </div>
      </div>
    </>
  );
}

export default SearchBar;
