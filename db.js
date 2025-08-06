const mysql = require('mysql2/promise');
require('dotenv').config();
const pool = mysql.createPool({
  host: process.env.dbhost,
  user: process.env.dbuser,
  password:process.env.dbpassword,
  database: process.env.dbname,
});

module.exports = pool;
