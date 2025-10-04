import React from "react";
import './Practice/React1.css'
import EmployeeForm from "./components/EmployeeForm";
import EmployeeCard from "./components/EmployeeCard";
import EmployeeList from "./components/EmployeeList";
import FetchPost from './FetchApi/FetchPost'
import Fetch from "./FetchApi/Fetch";
import './Projects/FormAplication.css'

import OutsideData from './Practice/OutsideData'
import ListMap from './ReactDom/ListMap'
import FormApplication from './Projects/FormAplication';
import FormEvents from "./Prompts/FormEvents";
import FirstProps from './Prompts/FirstProps';
import Rdom from './ReactDom/Rdom'
import Secondprops from './Prompts/Secondprops';
import Thirdprops from './Prompts/Thirdprops';
import Fourthprops from './Prompts/Fourthprops';
import Basic from './Prompts/Basic';
import Fiveprops from './Prompts/Fiveprops';
import Classcom from "./ReactDom/Classcom";
 import Use from './Prompts/Use';

 import Data from "./FetchApi/Data";
import EventListener from "./Prompts/EventListener";
import Condiitional from "./ReactDom/Conditional";
import React1 from "./Practice/React1";
import Practice from "./FetchApi/Data";
import FormPractice from "./Practice/FormPractice";
import FetchApi from "./FetchApi/FetchApi";
import Home from "./components/Home";
import Restart from './Prompts/Restart'
import React3 from "./Practice/React3";

const user={
  name:"Reactjs",
  age:30
}
function App() {
  return (
    <div className="App">
      {/*
      <Form/>
      <Rdom/>
      <Classcom/>
      <Condiitional age={45}/>
      <ListMap/>
      <FormApplication/>
      <Fetch/>
      <FetchPost/>*/}
     {/* <Simple/>*/}
      {/*
      <First/>
      <Use/>
      <Basic/>
      <FormEvents/>
      <EventListener/>
      <FirstProps name="Manimela Ankammarao"/>
      <Secondprops name={user.name} age={user.age} />

      <Thirdprops name="Gubbala Rakesh"/>
      <Fourthprops name="Manimela Subbu"/>
      <Fiveprops name="Ungarala Raviteja"/>*/}

      {/*<React2/>
      <FormPractice/>

      <OutsideData/>*/}

      {/*<FetchApi/>
   
     
  <EmployeeForm/>
      <EmployeeList/>*/}
         <Home/>
      
    </div>
  );
}

export default App;