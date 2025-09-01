import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
// import "./Users.css"; // CSS styling alag rakha
import '../App.css';

function Users() {
  const [users, setUsers] = useState([]);
  console.log(users);
  

  useEffect(() => {
    axios.get("http://localhost:5000/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

const handleDelete = (id) => {
  axios.delete(`http://localhost:5000/users/${id}`)
    .then(() => {
      alert("User Deleted!");
      window.location.reload(); // ya state se user hata sakte ho
    })
    .catch(err => console.log(err));
};


  return (
    <div className="container">
      <h1 className="title">📋 User Management</h1>
      <Link to="/add" className="btn-add">➕ Add User</Link>

      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email ID</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Password</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>

          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.phone}</td>
              <td>{u.department}</td>
              <td>{u.password}</td> {/* password hide karna ho to mat dikhana */}
              <td>
                <Link to={`/update/${u.id}`} className="btn-update">✏️ Update</Link>
                <button onClick={() => handleDelete(u.id)} className="btn-delete">🗑 Delete</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default Users;
