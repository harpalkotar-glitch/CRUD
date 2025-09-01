import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../App.css";

function UpdateUser() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    password: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/users")
      .then(res => {
        const user = res.data.find(u => u.id === parseInt(id));
        if (user) setValues(user);
      })
      .catch(err => console.log(err));
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();

    // email ko exclude karke sirf baki fields update karenge
    const { email, ...updateValues } = values;

   axios.put(`http://localhost:5000/users/${id}`, updateValues)
    .then(() => navigate("/"))
    .catch(err => console.log(err));
};

  return (
    <div className="form-container">
      <form onSubmit={handleUpdate} className="update-form">
        <h2>✏️ Update User</h2>

        <label>Name</label>
        <input
          type="text"
          value={values.name}
          onChange={e => setValues({ ...values, name: e.target.value })}
          required
        />

        <label>Email (Not Editable)</label>
        <input
          type="email"
          value={values.email}
          disabled
        />

        <label>Phone</label>
        <input
          type="text"
          value={values.phone}
          onChange={e => setValues({ ...values, phone: e.target.value })}
          max={10}
          min={10}
          required
        />

        <label>Department</label>
        <input
          type="text"
          value={values.department}
          onChange={e => setValues({ ...values, department: e.target.value })}
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={values.password}
          onChange={e => setValues({ ...values, password: e.target.value })}
          required
        />

        <button type="submit" className="btn-update">
          ✅ Save Changes
        </button>
      </form>
    </div>
  );
}

export default UpdateUser;
