import React, { useState, useEffect } from "react";

const Data = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetcha = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const da = await res.json();
        setData(da);
      } catch (error) {
        console.log(error);
      }
    };
    fetcha();
  }, []);

  return (
    <div>
      {data.map((item) => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
};

export default Data;  