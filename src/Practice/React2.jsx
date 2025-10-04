import React from "react";

class Car extends React.Component {
  constructor(props) {
    super(props); 

   
    this.state = {
      message: "Welcome to the Class Component",
      Name:"Ankammarao",
    };
  }

  render() {
    return (
      <div>
        <h1>{this.state.message}</h1>
        <h1>{this.state.Name}</h1>
      </div>
    );
  }
}

export default Car;
