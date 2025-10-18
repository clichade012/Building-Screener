// config/db.js
const { Pool } = require('pg');

const pool = new Pool({
  user: 'screenor_user',
  host: 'dpg-d3nu76k9c44c73ccrtig-a.singapore-postgres.render.com',
  database: 'screenor',
  password: 'xAB8yVophk7Mnu1tZr0BsPvJwDkDgZv1',
  port: 5432,
  ssl: {
    require: true,
    rejectUnauthorized: false,
  },
});

pool.connect()
  .then(() => console.log('✅ Connected to PostgreSQL'))
  .catch(err => console.error('❌ PostgreSQL connection error:', err));

module.exports = pool;
