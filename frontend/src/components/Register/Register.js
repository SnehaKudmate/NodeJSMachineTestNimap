import React, { useState } from 'react';
import './Register.css'
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [fname, setFname] = useState('');
  const [lname, setLname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const navigate = useNavigate();

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const requestBody = {
      fname,
      lname,
      email,
      password,
      mobile
    };

    try {
      const response = await fetch('http://localhost:8000/api/v1/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      const result = await response.json();

      if (response.ok) {
        alert('Registration successful!');
        navigate('/');
      } else {
        alert(result.message || 'An error occurred!');
      }
    } catch (error) {
      console.error('Error during registration:', error);
      alert('Something went wrong!');
    }
  };

  return (
    <form onSubmit={handleRegisterSubmit} className="form">
      <div className="form-group">
        <input 
          type="text" 
          placeholder="First Name" 
          value={fname} 
          onChange={(e) => setFname(e.target.value)} 
          required 
        />
      </div>
      <div className="form-group">
        <input 
          type="text" 
          placeholder="Last Name" 
          value={lname} 
          onChange={(e) => setLname(e.target.value)} 
          required 
        />
      </div>
      <div className="form-group">
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
      </div>
      <div className="form-group">
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
      </div>
      <div className="form-group">
        <input 
          type="password" 
          placeholder="Confirm Password" 
          value={confirmPassword} 
          onChange={(e) => setConfirmPassword(e.target.value)} 
          required 
        />
      </div>
      <div className="form-group">
        <input 
          type="text" 
          placeholder="Mobile Number" 
          value={mobile} 
          onChange={(e) => setMobile(e.target.value)} 
          required 
        />
      </div>
      <button type="submit" className="submit-btn">Register</button>
    </form>
  );
};

export default Register;
