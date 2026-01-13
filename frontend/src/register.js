import React, { useState } from 'react';
import { useNavigate , Link} from 'react-router-dom';
import'./App.css';
function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneno: '',
    password: '',
    confirm_password: '',
    dob: '',
    gender: '',
    country: '',
    travelStyle: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        alert(`User ${data.name || data.username} registered successfully!`);
        setFormData({
          name: '',
          email: '',
          phoneno: '',
          password: '',
          confirm_password: '',
          dob: '',
          gender: '',
          country: '',
          travelStyle: '',
        });
        navigate("/login");
      } else {
        const error = await response.json();
        alert(`Error: ${error.detail[0]?.msg || error.detail}`);
      }
    } catch (err) {
      alert(`Request failed: ${err.message}`);
    }
  };

  return (
    <div className="glass-form-r">
      <form onSubmit={handleSubmit}>
        <h2>Sign Up</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        /><br />

        <input
          type="text"
          name="phoneno"
          placeholder="Phone Number"
          value={formData.phoneno}
          onChange={handleChange}
          required
        /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        /><br />

        <input
          type="password"
          name="confirm_password"
          placeholder="Confirm Password"
          value={formData.confirm_password}
          onChange={handleChange}
          required
        /><br />

      <input type="date" name="dob" placeholder="Date of Birth" value={formData.dob}
          onChange={handleChange}
          required />
<br />

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <br />

        <input
          type="text"
          name="country"
          placeholder="Country"
          value={formData.country}
          onChange={handleChange}
          required
        /><br />

        <select
          name="travelStyle"
          value={formData.travelStyle}
          onChange={handleChange}
          required
        >
          <option value="" disabled>
            Preferred Travel Style
          </option>
          <option value="Adventure">Adventure</option>
          <option value="Luxury">Luxury</option>
          <option value="Budget">Budget</option>
        </select>
        <br />

<p className="login-footer-text" style={{ color: '#555', fontSize: '0.8rem' }}>
  By signing up, you agree to our{' '}
  <Link to="/terms" style={{ color: '#068280', fontWeight: '600', textDecoration: 'underline' }}>
    Terms & Conditions
  </Link>
</p>

<br />

<button type="submit" className="submit-btn">Submit</button>   {/* ← THIS IS STILL HERE */}

<br /><br />

<p className="login-footer-text" style={{ color: '#666', fontSize: '1rem' }}>
  Already have an account?{' '}
  <span
    style={{
      color: '#068280',
      fontWeight: '500',
      cursor: 'pointer',
      textDecoration: 'underline',
      transition: 'color 0.2s ease'
    }}
    onMouseEnter={(e) => e.currentTarget.style.color = '#04a89a'}
    onMouseLeave={(e) => e.currentTarget.style.color = '#068280'}
    onClick={() => navigate("/login")}
  >
    Login
  </span>
</p>
      </form>
    </div>
  );
}

export default Register;