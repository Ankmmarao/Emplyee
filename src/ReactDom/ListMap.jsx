import React from "react";

const ListMap=()=>{
    const list=['Ankammarao','Hari','Nagesh','Giri','Rakesh']

    return(
        <div>
            <h1>Welcome the Iteratvie Maps:::</h1>
            <ul>
             {list.map((li, index) => (
          <li key={index}>{li}</li>
        ))}
            </ul>
        </div>
    )
}

export default ListMap