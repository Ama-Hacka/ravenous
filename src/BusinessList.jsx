import Business from './business.jsx'
  


const BusinessList = ({data}) => {
  return (
    <div className="business-list">
      {data.map((business) => (
        <Business
          key={business.imageSrc}
          name={business.name}
          address={business.address}
          city={business.city}
          state={business.state}
          zipCode={business.zipCode}
          rating={business.rating}
          category={business.category}
          reviewCount={business.reviewCount}
        />
      ))}
    </div>
  );
};

export default BusinessList