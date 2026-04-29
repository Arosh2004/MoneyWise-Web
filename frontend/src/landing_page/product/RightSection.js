import React from "react";

function RightSection({  imageURL,
  productName,
  productDescription,
  tryDemo}){
    return(
       <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-3 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={tryDemo} style={{ textDecoration: "none" }}>
              Learn more <i class="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>
        <div className="col-6">
          <img src={imageURL}></img>
        </div>
      </div>
    </div>
    )
}
export default RightSection;