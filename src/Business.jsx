import React from 'react'


function Business(props) {
  return (
    <>
    <div>
        <img src={props.imageSrc} alt="Business" />
        <h2>{props.name}</h2>
        <h3>{props.address}, {props.city}, {props.state}, {props.zipCode}</h3>
    </div>
    <div>
        <h3>{props.category} {props.rating}</h3>
        <h3>{props.reviewCount}</h3>
    </div>
    </>
    
  )
}

export default Business