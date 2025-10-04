import React, { useState } from "react";

const FetchApi = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("Male"); // default value
  const [skills, setSkills] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Fresher");
  const [bio, setBio] = useState("");

  const fullNameHandler = (e) => setFullName(e.target.value);
  const emailHandler = (e) => setEmail(e.target.value);
  const phoneHandler = (e) => setPhone(e.target.value);
  const cityHandler = (e) => setCity(e.target.value);
  const stateHandler = (e) => setState(e.target.value);
  const countryHandler = (e) => setCountry(e.target.value);
  const dobHandler = (e) => setDob(e.target.value);
  const genderHandler = (e) => setGender(e.target.value);
  const skillsHandler = (e) => setSkills(e.target.value);
  const experienceLevelHandler = (e) => setExperienceLevel(e.target.value);
  const bioHandler = (e) => setBio(e.target.value);

  const handleData = async (e) => {
    e.preventDefault();

    const userData = {
      fullName,
      email,
      phone,
      city,
      state,
      country,
      dob,
      gender,
      skills: skills.split(',').map(skill => skill.trim()), // convert to array
      experienceLevel,
      bio
    };

    try {
      const response = await fetch("http://localhost:5000/employees/add-post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
      });

      const result = await response.json();
      alert("Data Posted Sucessfully")
      console.log("Response from API:", result);
    } catch (error) {
      console.error("Error submitting data:", error);
    }
  };

  return (
    <div>
      <form >
        <label>Full Name:</label>
        <input type="text" onChange={fullNameHandler} value={fullName} />
        <br />

        <label>Email:</label>
        <input type="email" onChange={emailHandler} value={email} />
        <br />

        <label>Phone:</label>
        <input type="text" onChange={phoneHandler} value={phone} />
        <br />

        <label>City:</label>
        <input type="text" onChange={cityHandler} value={city} />
        <br />

        <label>State:</label>
        <input type="text" onChange={stateHandler} value={state} />
        <br />

        <label>Country:</label>
        <input type="text" onChange={countryHandler} value={country} />
        <br />

        <label>Date of Birth:</label>
        <input type="date" onChange={dobHandler} value={dob} />
        <br />

        <label>Gender:</label>
        <select onChange={genderHandler} value={gender}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <br />

        <label>Skills (comma-separated):</label>
        <input type="text" onChange={skillsHandler} value={skills} />
        <br />

        <label>Experience Level:</label>
        <select onChange={experienceLevelHandler} value={experienceLevel}>
          <option value="Fresher">Fresher</option>
          <option value="Junior">Junior</option>
          <option value="Mid">Mid</option>
          <option value="Senior">Senior</option>
        </select>
        <br />

        <label>Bio:</label>
        <textarea onChange={bioHandler} value={bio}></textarea>
        <br />

        <button type="submit" onClick={handleData}>Submit</button>
      </form>
    </div>
  );
};

export default FetchApi;
