import sql from 'mssql';
import dotenv from 'dotenv';
dotenv.config();


console.log('Connecting to DB with:');
console.log(process.env.DB_SERVER);
console.log(process.env.DB_DATABASE);
console.log(process.env.DB_USER);
console.log(process.env.DB_PASSWORD);

// Use the connection string directly
const connectionString = `Server=${process.env.DB_SERVER},1433;Database=${process.env.DB_DATABASE};User Id=${process.env.DB_USER};Password=${process.env.DB_PASSWORD};Encrypt=false;TrustServerCertificate=true;`;

const poolPromise = sql.connect(connectionString)
  .then(pool => {
    console.log('✅ Connected to SQL Server');
    return pool;
  })
  .catch(err => {
    console.error('❌ Database Connection Failed:', err);
    throw err;
  });

export { sql, poolPromise };
