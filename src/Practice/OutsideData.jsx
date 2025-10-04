import React from "react";
import { userdata } from "./data";

const OutsideData = () => {
  return (
    <div>
      {userdata.map((data, index) => (
        <h3 key={index}>{data.body}</h3>
      ))}
    </div>
  );
};

export default OutsideData;
