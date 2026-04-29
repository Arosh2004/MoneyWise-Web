import React from "react";

function Team(){
    return(
        <div className="container">
      
      <div className="row p -5 mt-5 text-center border-top ">
         <div className="col-8 p-4 text-muted ">
           <a href=""style={{textDecoration:"none"}}><h3 className="fs-5">Brokerage Calculator</h3></a>
           <ul className="text-muted fs-6" style={{textAlign:"left",lineHeight:"2.5", fontSize:"18px"}}>
            <li>
                Call & trade and RMS autosquareo:Off Additional Charges of ₹50 + GST per order
                </li>
               <li>Digital Contract notes send via e-mail</li> 
                <li>Physical copies of contract note. Courier charges apply for NRI account</li>
            
           </ul>
           </div>
           <div className="col-4 p-4 text-muted ">
            <a href="" style={{textDecoration:"none"}}><h3 className="fs-5">List of Charges</h3></a>
          </div> 
      </div>
      
    </div>
    );
}
export default Team;