import React from 'react';

function NotFound() {
    return ( 
         <div className='container p-5 mb-5'>
            <div className='row text-centre'>
              
                <h1 className='mt-5'style={{textAlign:"center"}}>404 Not Found</h1>
                <p style={{textAlign:"center"}}>Sorry, The page you are looking for is does not exist.</p>
               
            </div>

        </div>
     );
}

export default NotFound;