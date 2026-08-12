import React from "react"; 
import Student from "./Component/Student"; 
import "./App.css";
 
function App() { 
  return ( 
    <div> 
      <h1>Student Details</h1> 
 
      <Student 
        name="jay" 
        rollNo="101" 
        course="BCA" 
        marks="85%" 
      /> 
      <Student 
        name="Preet" 
        rollNo="102" 
        course="BCA" 
        marks="80%" 
      /> 
 
      <Student 
        name="Aditi" 
        rollNo="103" 
        course="BCA" 
        marks="70%" 
        />
        
      <Student
      name="Aman" 
        rollNo="104" 
        course="BCA" 
        marks="75%" 
      /> 
    </div> 
  ); 
} 
 
export default App;