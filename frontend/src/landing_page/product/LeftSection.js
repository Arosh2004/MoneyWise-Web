import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5 ">
      <div className="row">
        <div className="col-6">
          <img src={imageURL}></img>
        </div>
        <div className="col-6 p-3 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={tryDemo} style={{ textDecoration: "none" }}>
              Try demo<i class="bi bi-arrow-right"></i>
            </a>
            <a
              href={learnMore}
              style={{ marginLeft: "70px", textDecoration: "none" }}
            >
              Learn more<i class="bi bi-arrow-right"></i>
            </a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src={`${process.env.PUBLIC_URL}/media/googlePlayBadge.svg`} alt="Google Play" />
            </a>
            <a href={appStore} style={{ marginLeft: "20px" }}>
              <img src={`${process.env.PUBLIC_URL}/media/appstoreBadge.svg`} alt="App Store" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
export default LeftSection;
