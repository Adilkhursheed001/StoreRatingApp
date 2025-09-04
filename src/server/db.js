import mysql from "mysql2";


//  dotenv.config();
// DB_HOST=127.0.0.1
// DB_PORT=3306
// DB_USER=root
// DB_PASSWORD=password
// DB_NAME=storerating

const connection = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "password",
  database: "storerating",
  port: 3306,
});


// Connect and check
connection.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed: " + err.stack);
    return;
  }
  console.log("✅ Connected to MySQL as id " + connection.threadId);
});

export default connection;
