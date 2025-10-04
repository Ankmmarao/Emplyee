import React, { useState } from "react";
 

function FormApplication() {
    const [fname, setFname] = useState("");
    const [lname, setLname] = useState("");
    const [email, setEmail] = useState("");
    const [cemail, setCemail] = useState("");
    const [pass, setPass] = useState("");
    const [cpass, setCpass] = useState("");
    const [submitMessage, setSubmitMessage] = useState("");

    const Handlereset=()=>{
        setFname("")
        setLname("")
        setCemail("")
        setEmail("")
        setCpass("")
        setCpass("")
    }
    const handleSubmit = (event) => {
        event.preventDefault();

      
        if (!fname || !lname || !email || !cemail || !pass || !cpass) {
            setSubmitMessage("❌ Please fill out all fields.");
            return;
        }

        if (email !== cemail) {
            setSubmitMessage("❌ Emails do not match.");
            return;
        }

        if (pass !== cpass) {
            setSubmitMessage("❌ Passwords do not match.");
            return;
        }

      
        setSubmitMessage(`✅ Thank you, ${fname} ${lname}. Form submitted successfully!`);
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>Enter First Name:</label>
                <input type="text" onChange={(e) => setFname(e.target.value)} value={fname} />

                <label>Enter Last Name:</label>
                <input type="text" onChange={(e) => setLname(e.target.value)} value={lname} />

                <label>Enter Email:</label>
                <input type="email" onChange={(e) => setEmail(e.target.value)} value={email} />

                <label>Confirm Email:</label>
                <input type="email" onChange={(e) => setCemail(e.target.value)} value={cemail} />

                <label>Enter Password:</label>
                <input type="password" onChange={(e) => setPass(e.target.value)} value={pass} />

                <label>Confirm Password:</label>
                <input type="password" onChange={(e) => setCpass(e.target.value)} value={cpass} />

                <button type="submit">Submit</button>
                <button type="submit" onClick={Handlereset}>Re-Set</button>
            </form>

            {submitMessage && <p style={{ marginTop: '20px' }}>{submitMessage}</p>}

           
        </div>
    );
}

export default FormApplication;
