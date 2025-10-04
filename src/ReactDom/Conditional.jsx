import React, { useState } from "react";

const Conditional=()=>{
     const [isauthenticate,setauthenticate]=useState(false)

    return(
        <div>
            {isauthenticate ? (<h1>User Profile</h1>) : (<button onClick={()=>setauthenticate(true)}>Please login...</button>)

            } 
        
        </div>
    )
}
export default Conditional;
