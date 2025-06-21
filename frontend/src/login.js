import React, { useState } from 'react';
import {Navigate,useNavigate } from 'react-router-dom';

function Login() {

  const[data, setData]=useState()
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
    const Navigate=useNavigate();
  

  function handleLoginSubmit()
   {
    console.log('Login Data:', loginData);
    const userData=JSON.parse(localStorage.getItem('userData'));
    if(loginData?.email===userData?.email && loginData?.password===userData?.password)
    {
             localStorage.setItem("loginData",JSON.stringify(loginData));
        alert("Login successful");
            Navigate("/dashboard");

    }
    else
    {
      alert("Incorrect password or username");
    }
  }
  return (
    <div className="glass-form">
      <form>
        <center><h2>Login Form</h2></center>
        <input type="text" name="email" placeholder="Email or Username" value={loginData?.email} onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
        /><br/>
        <input type="password" name="password" placeholder="Password" value={loginData?.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
        /><br/>
        <button type="button" onClick={handleLoginSubmit}>Login</button>
      </form>
    </div>
  );
}
export default Login;