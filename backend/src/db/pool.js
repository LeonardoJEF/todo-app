const { Pool } = require("pg");
require("dotenv").config();

// A "pool" reuses database connections instead of opening a new one
// for every query — this is the standard way to talk to Postgres in Node.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;
