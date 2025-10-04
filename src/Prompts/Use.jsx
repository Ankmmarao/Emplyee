import React, { useState, useEffect } from "react";

const Use = () => {
  const [city, setCity
    
  ] = useState("Ongole");

  useEffect(() => {
    setCity("Prakasam");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div>
      <h1>I Love My District {city}.</h1>
    </div>
  );
};

export default Use;
