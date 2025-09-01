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

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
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

        {/* <select
          onChange={e => setValues({...values, department: e.target.value})}
          required
        >
          <option value="">-- Select Department --</option>
          <option value="BCA">BCA</option>
          <option value="BCOM">BCOM</option>
          <option value="MCA">MCA</option>
          <option value="MBA">MBA</option>
        </select> */}

        <input
          type="text"
          placeholder="department"
          onChange={e => setValues({...values, department: e.target.value})}
          required
        />
        <input
          type="password"
          placeholder="Password"
          onChange={e => setValues({...values, password: e.target.value})}
          required
        />

        <button type="submit" className="btn-submit">Save</button>
      </form>
    </div>
  );
}

export default AddUser;
