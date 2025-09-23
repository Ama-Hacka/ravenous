import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import BusinessList from './BusinessList.jsx'
import SearchBar from './SearchBar.jsx'
const businesses = [
   {
      imageSrc: 'https://via.placeholder.com/250',
    name: 'Business 1 ',
    address: 'Address',
    city: 'City',
    state: 'State',
    zipCode: 'Zip Code',
    category: 'Category',
    rating: 4.5,
    reviewCount: 95,
    },
{
    imageSrc: 'https://via.placeholder.com/250',
    name: 'Business 2',
    address: 'Address',
    city: 'City',
    state: 'State',
    zipCode: 'Zip Code',
    category: 'Category',
    rating: 4.5,
    reviewCount: 97
    },
    {
    imageSrc: 'https://via.placeholder.com/250',
    name: 'Business 3',
    address: 'Address',
    city: 'City',
    state: 'State',
    zipCode: 'Zip Code',
    category: 'Category',
    rating: 4.5,
    reviewCount: 100
    }
];

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SearchBar />
    <BusinessList data={businesses}/>
  </StrictMode>,
)
