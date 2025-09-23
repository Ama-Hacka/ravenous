import React from 'react';
import BusinessList from './BusinessList.jsx'
function SearchBar() {
    function handleSearch(e) {
        //This function should take the current search term entered in the input field and location, and use them to perform a search in BusinessList component and return the results. 
        e.target.textContent = "Searching...";
    }

  return (
    <ul className="SearchBar">
      <li><input placeholder="Search Businesses" /></li>
      <li><input placeholder="Where?" /></li>
      <li><button onClick={(e)=> handleSearch(e)}>Search</button></li>
     <li> <button>Best Match</button></li>
     <li><button>Highest Rated</button></li>
     <li> <button>Most Reviewed</button></li>
    </ul>
  );
}

export default SearchBar;