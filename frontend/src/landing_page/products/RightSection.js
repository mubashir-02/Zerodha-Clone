import React from "react";

export default function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore
}) {
  return(
    <div className="contanier mt-4">
      <div className="row  ">
        
        
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className="">
           
            <a href={learnMore} className="text-decoration-none">Learn More</a>
          </div>
          
          
        </div>
        <div className="col-6 ">
          <img src={imageURL} alt="" className="" />
        </div>
      </div>
    </div>
  );
}
