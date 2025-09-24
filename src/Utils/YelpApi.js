const apiKey = 'e8BlyNumT8f_4HIef-9hbGdPWhrBiBkmHocckf4GnR5mfZjXFsOXiZ8G-09bESEjMyq5rU7Y4V27OcIjvjvvYAqvoTfB0X1zN7jn_hw5_gbRSHZ9ecYrV4jjy8zTaHYx';
const corsProxy = 'https://cors-anywhere.herokuapp.com/';
const apiAddress = 'https://api.yelp.com/v3/businesses/search';

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    authorization: `Bearer ${apiKey}`,
    'x-requested-with': 'XMLHttpRequest'
  }
};

const search = async (term, location, sortBy = 'best_match') => {
  try {
    const params = new URLSearchParams({
      term,
      location,
      sort_by: sortBy,
      limit: '20'
    });
    
    const url = `${corsProxy}${apiAddress}?${params.toString()}`;
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data.businesses || [];
  } catch (err) {
    console.error('Error fetching from Yelp:', err);
    return [];
  }
};

export default search;