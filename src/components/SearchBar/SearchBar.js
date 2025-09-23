import React from "react";
import styles from "./SearchBar.module.css";
import { useState } from "react";
const sortByOptions = {
  "Best Match": "best_match",
  "Highest Rated": "rating",
  "Most Reviewed": "review_count",
};
const people= [{
    name: 'John',
    age: 30
},
{
    name: 'Jane',
    age: 25
}]
const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationSearch, setlocationSearch] = useState('');
  const [sortSearch, setSortSearch] = useState('best_match');

  const getSortClass = (sortByOptionValue) => {
    return sortSearch === sortByOptionValue ? styles.active : '';
  };

  const handleSortByChange = (sortByOptionValue) => {
    setSortSearch(sortByOptionValue);
  };

  const renderSortByOptions = () => {
    return Object.keys(sortByOptions).map((sortByOption) => {
      let sortByOptionValue = sortByOptions[sortByOption];
      return (
        <li 
          key={sortByOptionValue}
          className={getSortClass(sortByOptionValue)}
          onClick={() => handleSortByChange(sortByOptionValue)}
          value={sortByOptionValue}
        >
          {sortByOption}
        </li>
      );
    });
  };

  function handleSearch(event) {
    setSearchTerm(event.target.value)
  }

  function handleLocation(event) {
    setlocationSearch(event.target.value)
  }
 function handleAllSearch(){
    alert(`Searching for ${searchTerm} in ${locationSearch} sorted by ${sortSearch}`);
 }
  
  return (
    <div className={styles.SearchBar}>
      <div className={styles.SearchBarSortOptions}>
        <ul>{renderSortByOptions()}</ul>
      </div>
      <div className={styles.SearchBarFields}>
        <input placeholder="Search Businesses" value={searchTerm} onChange={handleSearch}/>
        <input placeholder="Enter Location" value={locationSearch} onChange={handleLocation}/>
       
      </div>
      <div className={styles.SearchBarSubmit}>
        <button onClick={handleAllSearch}>Let's Go</button>
      </div>
    </div>
  );
};

export default SearchBar;
