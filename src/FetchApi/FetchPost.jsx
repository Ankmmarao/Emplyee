import React, { useEffect, useState } from "react";

const FetchPost=()=>{

    const [name,setname]=useState([])

    const UserNam="https://jsonplaceholder.typicode.com/posts"

    const Datahandler=async(e)=>{
        const responce=await fetch(UserNam)
        const data=await responce.json()
        setname(data)

    }

   useEffect(()=>{
       Datahandler()
   },[])
    return(

        <div>
            {name.map((item)=>
            {
                return(
                   <p> {item.title}</p>
                )

                
            }
            )}
        </div>
    )
}

export default FetchPost