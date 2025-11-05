import mysql from 'mysql2';
import dotenv from 'dotenv';

dotenv.config();

// Create a MySQL database connection using environment variables
const db = mysql.createConnection({
  host: process.env.DB_HOST,       // e.g., 127.0.0.1
  user: process.env.DB_USER,       // e.g., root
  password: process.env.DB_PASSWORD, // your MySQL password
  database: process.env.DB_NAME,   // e.g., planmeet
});

// Connect to the database
db.connect((err) => {
  if (err) {
    // If there is an error, log the message and stop
    console.error("❌ Error connecting to the database:", err.message);
    return;
  }
  // If connection succeeds
  console.log("✅ MySQL connected (planmeet-core)");
});

export default db;