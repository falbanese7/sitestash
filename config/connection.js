const Sequelize = require('sequelize');
require('dotenv').config();

let sequelize;

if (process.env.AIVEN_SERVICE_URI) {
  // Aiven signs its certificates with a private project CA, so verifying the
  // server requires that CA (Aiven Console > service > Overview > CA certificate).
  if (!process.env.AIVEN_CA_CERT) {
    throw new Error(
      'AIVEN_CA_CERT must contain the Aiven CA certificate (PEM) when AIVEN_SERVICE_URI is set'
    );
  }

  // An sslmode in the URI would override the ssl options below.
  const uri = new URL(process.env.AIVEN_SERVICE_URI);
  uri.searchParams.delete('sslmode');

  sequelize = new Sequelize(uri.toString(), {
    dialect: 'postgres',
    dialectOptions: {
      ssl: { ca: process.env.AIVEN_CA_CERT, rejectUnauthorized: true },
    },
  });
} else {
  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: 'localhost',
      dialect: 'postgres',
      port: process.env.DB_PORT || 5432,
    }
  );
}

module.exports = sequelize;
