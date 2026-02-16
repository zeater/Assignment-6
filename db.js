const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "assignment_db",
  "root",
  "112233",
  {
    host: "localhost",
    dialect: "mysql",
  }
);

module.exports = sequelize;
