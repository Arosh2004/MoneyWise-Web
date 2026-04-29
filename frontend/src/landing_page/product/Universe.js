import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      
      <div className="col-4 p-3 mt-5">
        <img src="media/smallcaseLogo.png"></img>
        <p className="text-small text-muted">Thematic investing platform</p>
      </div>

      <div className="col-4 p-3 mt-5">
        <img src="media/streakLogo.png" style={{width:"160px"}}></img>
         <p className="text-small text-muted">Algo & Strategy platform</p>
      </div>

      <div className="col-4 p-3 mt-5">
        <img src="media/zerodhaFundhouse.png" style={{width:"180px"}}></img>
        <p>Asset management</p>
      </div>

       <div className="col-4 p-3 mt-5">
        <img src="media/sensibullLogo.svg"style={{width:"160px"}}></img>
        <p className="text-small text-muted">Option Trading platform</p>
      </div>

      <div className="col-4 p-3 mt-5">
        <img src="media/dittoLogo.png" style={{width:"120px"}}></img>
         <p className="text-small text-muted">Insurance</p>
      </div>

      <div className="col-4 p-3 mt-5">
        <img src="media/goldenpiLogo.png"style={{width:"160px"}}></img>
        <p>Bond trading platform</p>
      </div>
       <button className='p-2 btn btn-primary fs-5 mb-5'style={{width:"20%", margin:'0 auto'}}>Sign up for free</button>
    </div>
    </div>
  );
}
export default Universe;
