require('dotenv').config();

const baseConfig = {
  dialect: process.env.DB_DIALECT || 'mysql',
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  logging: false,
  dialectOptions: process.env.DB_SSL === 'true' ? {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  } : undefined,
};

if (process.env.DATABASE_URL) {
  module.exports = {
    use_env_variable: 'DATABASE_URL',
    dialect: baseConfig.dialect,
    logging: baseConfig.logging,
    dialectOptions: baseConfig.dialectOptions,
  };
} else {
  module.exports = baseConfig;
}
