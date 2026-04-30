const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'task_manager',
  password: 'Sayangkamu90',
  port: 5432,
});

module.exports = pool;
