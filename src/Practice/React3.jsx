import React, { useEffect, useState } from "react";



const constan=()=>{
    const a=20;
    const b=90;
    if(a>b){
        console.log(a)
    }
    else{
        console.log(b)
    }
}
const React3=()=>{
    const [data,setdata]=useState([]);
    const url="https://jsonplaceholder.typicode.com/posts"


    const getdata=async()=>{


        try{
      const re=await fetch(url)
        const da=await re.json()
        setdata(da)
        }
        catch(error){
            console.log(error)
        }

       constan();

    }
    
    useEffect(()=>{
        getdata()
    },[])

    return(
        <div>
            {data.map((item)=>{

                return <h3>{item.title}</h3>
            })}

           

        </div>
    )
}


export default React3;