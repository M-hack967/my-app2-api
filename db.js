require("dotenv").config();
const sql = require("mssql");

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  options: {
    encrypt: false, // set true if using Azure
    trustServerCertificate: true, // needed for local SQL Server
  },
};

let pool;

async function connectDB() {
  try {
    if (!pool) {
      pool = await sql.connect(config);
      console.log(`✅ Connected to ${process.env.DB_NAME}`);
    }
    return pool;
  } catch (err) {
    console.error("❌ DB connection failed:", err);
    throw err;
  }
}

module.exports = { sql, connectDB };
