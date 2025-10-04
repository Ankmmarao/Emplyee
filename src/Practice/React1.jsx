import React from "react";

const React1 = () => {
  {/*const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [submittedData, setSubmittedData] = useState(null);

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = () => {
    setSubmittedData({ name, password });
  };

  return (
    <div>
      <h1>React Js Practice Activity </h1>

      <label>Enter Name:</label>
      <input onChange={handleNameChange} type="text" value={name} />
      <br />

      <label>Enter Password:</label>
      <input onChange={handlePasswordChange} type="password" value={password} />
      <br />

      <button onClick={handleSubmit}>Submit</button>

      {submittedData && (
        <div>
          <h2>Submitted Data:</h2>
          <p>Name: {submittedData.name}</p>
          <p>Password: {submittedData.password}</p>
        </div>
      )}
    </div>
  );*/}
    
  const list=["Ankammarao","Bhavani"]


    
   return(
    <div>
              <h1>React Js Practice Activity </h1>
              {list.map((data)=>
              <li>{data}</li>
            )}


           <div>
                     <h2>The current time is {new Date().toLocaleTimeString()}</h2>

            </div>  

    </div>
   )
};

export default React1;
