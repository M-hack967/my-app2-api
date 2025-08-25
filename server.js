const express = require("express");
const cors = require("cors");
const sql = require("mssql/msnodesqlv8");
const connectDB = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to DB
connectDB();

app.get("/students", async (req, res) => {
  try {
    const result = await sql.query`SELECT * FROM Students`;
    res.json(result.recordset);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 API running at http://localhost:${PORT}`));
