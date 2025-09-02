import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import '../App.css';

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");   // 🔍 search ke liye
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5; // ek page pe kitne dikhane hai

  useEffect(() => {
    axios.get("http://localhost:5000/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleDelete = (id) => {
    axios.delete(`http://localhost:5000/users/${id}`)
      .then(() => {
        alert("User Deleted!");
        setUsers(prev => prev.filter(user => user.id !== id));
      })
      .catch(err => console.log(err));
  };

  // 🔍 Search filter
  const filteredUsers = users.filter(u =>
    Object.values(u).some(value =>
      value?.toString().toLowerCase().includes(search.toLowerCase())
    )
  );

  // 📄 Pagination calculation
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage) || 1;

  return (
    <div className="container">
      <h1 className="title">📋 User Management</h1>
      <Link to="/add" className="btn-add">➕ Add User</Link>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="🔎 Search users..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1); // search karte hi page reset
        }}
        className="search-bar"
      />

      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email ID</th>
            <th>Phone</th>
            <th>Department</th>
            {/* <th>Password</th>  <-- password hide kar diya hai */}
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.length > 0 ? (
            currentUsers.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>
                <td>{u.department}</td>
                {/* <td>{u.password}</td> */}
                <td>
                  <Link to={`/update/${u.id}`} className="btn-update">✏️ Update</Link>
                  <button onClick={() => handleDelete(u.id)} className="btn-delete">🗑 Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>No users found</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 📄 Pagination Controls */}
      <div className="pagination">
        <button 
          disabled={currentPage === 1} 
          onClick={() => setCurrentPage(prev => prev - 1)}
        >
          ⬅ Prev
        </button>

        <span> Page {currentPage} of {totalPages} </span>

        <button 
          disabled={currentPage === totalPages} 
          onClick={() => setCurrentPage(prev => prev + 1)}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}

export default Users;
