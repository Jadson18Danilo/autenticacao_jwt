const { Sequelize } = require('sequelize');
const dbConfig = require('../config/database');
const defineUserModel = require('../domain/user/models/User');

const env = process.env.NODE_ENV || 'development';
const config = dbConfig[env];

const sequelize = new Sequelize(config.database, config.username, config.password, {
  host: config.host,
  port: config.port,
  dialect: config.dialect,
  logging: config.logging
});

const models = {
  User: defineUserModel(sequelize)
};

module.exports = {
  sequelize,
  models
};
