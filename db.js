const sql = require("mssql/msnodesqlv8");

const config = {
  server: "LAPTOP-NVDJ8N0K",  // your server name
  database: "MyAppDB",        // newly created DB
  options: {
    trustedConnection: true,
    trustServerCertificate: true
  },
  driver: "msnodesqlv8"
};

async function connectDB() {
  try {
    await sql.connect(config);
    console.log("✅ Connected to MyAppDB");
  } catch (err) {
    console.error("❌ DB connection failed:", err);
  }
}

module.exports = connectDB;
