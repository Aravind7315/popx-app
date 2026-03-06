import React from 'react';
import { BrowserRouter as Router, Route, Routes, useNavigate } from 'react-router-dom';
import './App.css';

// Sign In screen (basic version for now)
const SignIn = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = React.useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = React.useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.password.trim()) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert('Login successful!\nEmail: ' + formData.email);
      // Later: navigate('/settings');
    }
  };

  return (
    <div className="mobile-container">
      <h1 className="title">Signin to your PopX account</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <form onSubmit={handleSubmit} className="signup-form">
        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email address"
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
          />
          {errors.password && <span className="error">{errors.password}</span>}
        </div>

        <button type="submit" className="login-btn-full">
          Login
        </button>
      </form>

      <button className="back-link" onClick={() => navigate('/')}>
        Back to Welcome
      </button>

      
    </div>
  );
};

// ... (keep the other imports and components the same)

const SignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = React.useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'No', // default
  });

  const [errors, setErrors] = React.useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.password.trim()) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate account creation
      alert(`Account created!\n\nName: ${formData.fullName}\nEmail: ${formData.email}\nAgency: ${formData.isAgency}`);
      
      // Go to settings screen (mock logged-in state)
      navigate('/settings');
    }
  };

  return (
    <div className="mobile-container">
      <h1 className="title">Create your PopX account</h1>
      <p className="subtitle">Step 1</p>

      <form onSubmit={handleSubmit} className="signup-form">
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Mary Doe"
          />
          {errors.fullName && <span className="error">{errors.fullName}</span>}
        </div>

        <div className="form-group">
          <label>Phone number *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label>Email address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@email.com"
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Password *</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
          />
          {errors.password && <span className="error">{errors.password}</span>}
        </div>

        <div className="form-group">
          <label>Company name</label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company name (optional)"
          />
        </div>

        <div className="form-group radio-group">
          <label>Are you an Agency? *</label>
          <div className="radio-options">
            <label>
              <input
                type="radio"
                name="isAgency"
                value="Yes"
                checked={formData.isAgency === 'Yes'}
                onChange={handleChange}
              />
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="isAgency"
                value="No"
                checked={formData.isAgency === 'No'}
                onChange={handleChange}
              />
              No
            </label>
          </div>
        </div>

        <button type="submit" className="create-btn">
          Create Account
        </button>
      </form>

      <button className="back-link" onClick={() => navigate('/')}>
        Back to Welcome
      </button>

    </div>
  );
};

// Placeholder for final screen
const Settings = () => {
  return (
    <div className="mobile-container">
      <h1 className="title">Account Settings</h1>

      <div className="profile-header">
        <div className="avatar-container">
          {/* Placeholder avatar - replace src with real image if you have one */}
          <img 
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80" 
            alt="User avatar" 
            className="avatar"
          />
        </div>

        <div className="user-info">
          <h2 className="user-name">Marry Doe</h2>
          <p className="user-email">Marry@gmail.com</p>
        </div>
      </div>

      <div className="bio-section">
        <p className="bio-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.
        </p>
      </div>

      {/* Logout button */}
      <button 
        className="logout-btn"
        onClick={() => {
          alert('Logged out successfully!');
          // Optional: navigate back to welcome
          window.location.href = '/'; // simple reset
        }}
      >
        Logout
      </button>

     
    </div>
  );
};

// Welcome screen
const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <h1 className="title">Welcome to PopX</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <button 
        className="create-account-btn"
        onClick={() => navigate('/signup')}
      >
        Create Account
      </button>

      <button 
        className="login-btn"
        onClick={() => navigate('/signin')}
      >
        Already Registered? Login
      </button>

      
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;