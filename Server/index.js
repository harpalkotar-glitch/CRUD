const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "crud_app",
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected...");
});

// Routes
app.get("/users", (req, res) => {
  db.query("SELECT * FROM student", (err, result) => {
    if (err) return res.json(err);
    return res.json(result);
  });
});

app.post("/users", (req, res) => {
  const sql = "INSERT INTO student (`name`, `email`, `phone`,`department`,`password`) VALUES (?)";
  const values = [req.body.name, req.body.email, req.body.phone,req.body.department , req.body.password];
  db.query(sql, [values], (err, result) => {
    if (err) return res.json(err);
    return res.json("User Created");
  });
});

// SOFT DELETE API
app.delete("/users/:id", (req, res) => {
  const id = req.params.id;
  const sql = "UPDATE student SET deleted_at = NOW() WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error in soft deleting user:", err);
      return res.status(500).json({ error: "Database error" });
    }
    return res.json({ message: "User soft deleted successfully" });
  });
});

app.put("/users/:id", (req, res) => {
  const id = req.params.id;
  const { name, phone, department, password } = req.body;  // <- email hata diya

  const sql = "UPDATE student SET name=?, phone=?, department=?, password=? WHERE id=?";
  db.query(sql, [name, phone, department, password, id], (err, result) => {
    if (err) return res.json({ Error: err });
    return res.json({ Status: "Success" });
  });
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
