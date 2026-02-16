const { Model, DataTypes } = require("sequelize");
const sequelize = require("../db");

class Post extends Model {}

Post.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    title: DataTypes.STRING,
    content: DataTypes.TEXT,

    userId: DataTypes.INTEGER,
  },
  {
    sequelize,
    modelName: "Post",
    paranoid: true,
    timestamps: true,
  }
);

module.exports = Post;
