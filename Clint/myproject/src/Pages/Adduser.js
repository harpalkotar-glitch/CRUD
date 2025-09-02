import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import '../App.css';

function AddUser() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(""); // 👈 error message ke liye

  const navigate = useNavigate();

  // ✅ Password validation function
  const validatePassword = (password) => {
    if (password.length < 8 || password.length > 12) {
      return "Password must be 8–12 characters long.";
    }
    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least 1 uppercase letter.";
    }
    if (!/[0-9]/.test(password)) {
      return "Password must contain at least 1 number.";
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      return "Password must contain at least 1 special character.";
    }
    return "";
  };

  const handlePasswordChange = (e) => {
    const newPassword = e.target.value;
    setValues({ ...values, password: newPassword });
    setError(validatePassword(newPassword)); // 👈 real time validation
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validatePassword(values.password);
    if (validationError) {
      setError(validationError);
      return;
    }

    axios.post("http://localhost:5000/users", values)
      .then(() => navigate("/"))
      .catch(err => console.log(err));
  };

  return (
    <div className="form-container">
      <h2>Add User</h2>
      <form onSubmit={handleSubmit} className="user-form">
        
        <input
          type="text"
          placeholder="Full Name"
          onChange={e => setValues({...values, name: e.target.value})}
          required
        />

        <input
          type="email"
          placeholder="Email ID"
          onChange={e => setValues({...values, email: e.target.value})}
          required
        />

        <input
          type="text"
          placeholder="Phone Number"
          onChange={e => setValues({...values, phone: e.target.value})}
          maxLength={10}
          minLength={10}
          required
        />

        <input
          type="text"
          placeholder="Department"
          onChange={e => setValues({...values, department: e.target.value})}
          required
        />

        <div style={{ position: "relative", width: "100%" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onChange={handlePasswordChange}
            required
            style={{ width: "100%", paddingRight: "0px" }}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              color: "blue",
              fontSize: "14px"
            }}
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        {/* 👇 Error message */}
        {error && (
          <p style={{ color: "red", fontSize: "14px", marginTop: "5px" }}>
            {error}
          </p>
        )}

        <button type="submit" className="btn-submit">Save</button>
      </form>
    </div>
  );
}

export default AddUser;
