import React,{useState,useEffect } from 'react';
import {Navigate,useNavigate } from 'react-router-dom';
import './App.css';


  function Register() 
{
  const[data,setdata]=useState()
  const Navigate=useNavigate();
 
  function Handlesubmit() {
  
    if (data.password !== data.confirm_password) {
      alert("Passwords do not match!");
      return;
    }
    
  console.log(data);
  localStorage.setItem("userData",JSON.stringify(data));
  alert("Registration successful!");
    Navigate("/Login");
  };


  return(
    <div className="glass-form">
  
  <form>
 <h2>Registration Form</h2>
  <input type="text" value={data?.name} name="name" placeholder="Full Name" onChange={(e)=>setdata({...data,name:e.target.value}) }/><br></br>
  <input type="text" value={data?.email} name="email" placeholder="Email"onChange={(e)=>setdata({...data,email:e.target.value})}/><br></br>
  <input type="number" value={data?.phoneno}  name="phoneno" placeholder="Phoneno"onChange={(e)=>setdata({...data,phoneno:e.target.value})}/><br></br>
  <input type="password" value={data?.password}  name="password" placeholder="Password"onChange={(e)=>setdata({...data,password:e.target.value})}/><br></br>
  <input type="password" value={data?.confirm_password}  name="confirm_password" placeholder="Confirm Password"onChange={(e)=>setdata({...data,confirm_password:e.target.value})}/><br></br>
  <input type="date" value={data?.dob}  name="dob" placeholder="Date of Birth"onChange={(e)=>setdata({...data,dob:e.target.value})}/><br></br>
  <select name="gender" value={data?.gender} onChange={(e) => setdata({ ...data, gender: e.target.value })}>
    <option value="">Select Gender</option>
    <option value="male">Male</option>
  <option value="female">Female</option>
    <option value="other">Other</option>
    </select>
<input type="text" value={data?.country}  name="country" placeholder="Country"onChange={(e)=>setdata({...data,Country:e.target.value})}/><br></br>
<select value={data?.travelStyle} name="travelStyle"onChange={(e) => setdata({ ...data, TravelSytle: e.target.value })} required>
  <option value="" disabled selected>Preferred Travel Style</option>
  <option value="Adventure">Adventure</option>
  <option value="Luxury">Luxury</option>
  <option value="Budget">Budget</option>
</select>

 <button type="button" onClick={Handlesubmit}>Submit</button>
  </form>
 
 </div>
  );
}



export default Register;