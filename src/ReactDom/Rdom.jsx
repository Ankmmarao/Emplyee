import React, { useState, useEffect } from 'react';

function Rdom() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer); // cleanup
  }, []);

  return <h2>The current time is {time.toLocaleTimeString()}</h2>;
}

export default Rdom;
