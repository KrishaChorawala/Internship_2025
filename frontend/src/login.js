import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Login() {
  const [loginData, setLoginData] = useState({
    username_or_email: '',
    password: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8000/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache',
  },
  body: JSON.stringify(loginData),
});


      if (response.ok) {
        const data = await response.json();
     


        toast.success(`Welcome, ${data.name}`);
localStorage.setItem('loginData', JSON.stringify(data));
setTimeout(() => {
  navigate("/dashboard");
}, 4000); // 1.2 seconds delay
      } else {
        const error = await response.json();
        toast.error(`Error: ${error.detail || 'Login failed'}`);
      }
    } catch (err) {
      toast.error(`Login failed: ${err.message}`);
    }
  };

  return (
    <div className="glass-form">
      <form onSubmit={handleSubmit} noValidate>
        <h2 className="login-title">Login Form</h2>
        <input
          id="username_or_email"
          name="username_or_email"
          placeholder=" Email or username"
          value={loginData.username_or_email}
          onChange={handleChange}
          required
          className="login-input"
          type="text"
        />

        <input
          id="password"
          name="password"
          type="password"
          placeholder="Password"
          value={loginData.password}
          onChange={handleChange}
          required
          className="login-input"
        />

        <button type="submit" className="login-button">
          Login
        </button>

        <p className="login-footer-text">
          Don't have an account?{' '}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </form>
     
    </div>
  );
}

export default Login;