import React from "react";

export default function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="contanier mt-4">
      <div className="row  ">
        <div className="col-6 ">
          <img src={imageURL} alt="" className="ms-5" />
        </div>
        
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className="">
            <a href={tryDemo} className="text-decoration-none">Try Demo</a>
            <a href={learnMore} className="text-decoration-none" style={{ marginLeft: '50px' }}>Learn More</a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
            <img src="media/images/googlePlayBadge.svg" alt="" />
          </a>
          <a href={appStore}>
            <img src="media/images/appstoreBadge.svg" alt="" style={{ marginLeft: '50px' }}/>
          </a>
          </div>

          
        </div>
      </div>
    </div>
  );
}
