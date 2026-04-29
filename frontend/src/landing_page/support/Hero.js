import React from "react";

function Team(){
    return(
    <section className="container-fluid" id="supportHero">
      <div className="p-3" id="supportWrapper">
       <h4>Support Portal</h4>
       <a href="">Track ticket</a>
      </div>
      <div className="row p-5 mx-5 ">
         <div className="col-6 p-5 ">
            <h2 className="fs-3">Search for an answer or browser help topics to create a ticket</h2>
            <input placeholder="Eg:how do I activate F&O,why is my order gwtting rejected "></input><br/>
            <a href="">Track account opening</a>
            <a href="">Track segment activation</a>
            <a href="">Intraday</a>
            <a href="">margins</a>
            <a href="">Kite user manual</a>
         </div>
         <div className="col-6 p-5">
            <h2 className="fs-3">Featured</h2>
            <ol>
            <li><a href="">Current Takeover and Delisting-January 2024</a></li>
            <li><a href="">Latest Intraday leverage-MIS & CO</a></li>
             </ol>
         </div>

      </div>
    </section>
    )
}
export default Team;