//get,post,put,delete
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());
PORT = 3001;
//route for get all empleados
app.get("/comments", (req, res) => {
  const sql = "SELECT * FROM comments";
  db.query(sql, (err, results) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "error al obtener los datos del comentario" });
    }
    return res.json(results);
  });
});

app.post("/comments", (req, res) => {
  const { name, email, message } = req.body;
  const sql = "INSERT INTO comments (name, email, message) VALUES (?,?,?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "error al guardar los datos del empleado" });
    }
    return res.json({
      message: "empleado guardado correctamente",
      id: result.insertId,
      name,
      email,
      message,
    });
  });
});

app.put("/empleados/:id", (req, res) => {
  const { id } = req.params;
  const { name, email, message } = req.body;
  const sql =
    "UPDATE empleados SET nombre=?,edad=?,pais=?,cargo=?,anios=? WHERE id=?";
  db.query(sql, [id, nombre, edad, pais, cargo, anios], (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "error al actualizar los datos del empleado" });
    }
    return res.json({
      message: "empleado actualizado correctamente",
    });
  });
});

app.delete("/empleados/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM empleados WHERE id=?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      return res
        .status(500)
        .json({ error: "error al eliminar los datos del empleado" });
    }
    return res.json({
      message: "empleado eliminado correctamente",
    });
  });
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
