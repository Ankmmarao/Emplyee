import React, { useState } from "react";

const FormPractice=()=>{

       const [data,setdata]=useState("")

       const [formdata,setformdata]=useState("")

      const submitdata=()=>{
             setformdata(data)
      }
       const handledata=(event)=>{
            setdata(event.target.value)
       }
    return(
     <section>
        <div>
           
            <h1>React Form Applications:::</h1>
            <h2>Hi,{formdata}</h2>
            <input type="text" placeholder="Enter the Text"  onChange={handledata}/>
            <button onClick={submitdata}>Submit</button>  
        </div>
     </section>

    )
}

export default FormPractice