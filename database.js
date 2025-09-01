const mysql2 = require("mysql2");

const pool = mysql2.createPool({
  port: process.env.DB_PORT,
  host: process.env.DB_HOST,
  password: process.env.DB_PASS,
  database: process.env.MYSQL_DB_FOOTBALL,
  user: process.env.DB_USER,
  connectionLimit: 100,
  acquireTimeout: 1000000,
});

module.exports = pool;



// const mysql = require("mysql2/promise");

// const pool = mysql.createPool({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASS,
//   database: process.env.MYSQL_DB_FOOTBALL,   // 👈 IMPORTANT
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
// });

// module.exports = pool;

// console.log("Connecting to DB:", {
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   database: process.env.MYSQL_DB_FOOTBALL
// });