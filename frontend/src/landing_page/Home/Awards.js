import React from 'react';

function Awards() {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src={`${process.env.PUBLIC_URL}/media/largestBroker.svg`} alt="Largest Broker Logo" />
                </div>
                 <div className='col-6 p-5 mt-5'>
                    <h1>Largest stock broker in India </h1>
                    <p>2+ million Zerodha clients contribute to over 15% of all retail order volume in India daily by trading and investing in:</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                        <li>
                            <p>Future and option</p>
                        </li>
                        <li>
                            <p>Commodity derivatives</p>
                        </li>
                        <li>
                            <p>Currency derivatives</p>
                        </li>
                    </ul>
                        </div>
                         <div className='col-6'>
                            <ul>
                        <li>
                            <p>stocks & IPOs</p>
                        </li>
                        <li>
                            <p>Direct mutual funds</p>
                        </li>
                        <li>
                            <p>bonds and Goverment Securities</p>
                        </li>
                    </ul>
                         </div>
                    </div>
                    <img src={`${process.env.PUBLIC_URL}/media/pressLogos.png`} style={{width:"90%"}} alt="Press Logos" />
                 </div>
            </div>
        </div>
     );
}

export default Awards;