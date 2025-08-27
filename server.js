require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// connect once at startup
connectDB();

// ✅ Test DB endpoint
app.get("/testdb", async (req, res) => {
  try {
    const pool = await connectDB(); // reuse the connection
    const result = await pool.request().query("SELECT GETDATE() AS CurrentTime");
    res.json(result.recordset);
  } catch (err) {
    console.error("❌ Test query failed:", err);
    res.status(500).send("DB Test Failed");
  }
});

// ✅ Example: GET all Marks
app.get("/marks", async (req, res) => {
  try {
    const pool = await connectDB();
    const result = await pool.request().query("SELECT * FROM Marks");
    res.json(result.recordset);
  } catch (err) {
    console.error("❌ Fetch Marks failed:", err);
    res.status(500).send("Failed to fetch Marks");
  }
});

// ✅ Add a new mark using stored procedure
app.post("/marks", async (req, res) => {
  const { Student_Id, Maths, Science } = req.body;
  try {
    const pool = await sql.connect();
    const result = await pool.request()
      .input("Student_Id", sql.Int, Student_Id)
      .input("Maths", sql.Int, Maths)
      .input("Science", sql.Int, Science)
      .execute("AddMark");   // 🔹 Call stored procedure

    res.status(201).json(result.recordset[0]); // return inserted row
  } catch (err) {
    console.error("❌ Failed to insert mark:", err);
    res.status(500).send("Error inserting mark");
  }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 API running at http://localhost:${PORT}`)
);
