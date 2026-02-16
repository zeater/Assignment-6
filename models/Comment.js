const { Model, DataTypes } = require("sequelize");
const sequelize = require("../db");

class Comment extends Model {}

Comment.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    content: DataTypes.TEXT,

    postId: DataTypes.INTEGER,
    userId: DataTypes.INTEGER,
  },
  {
    sequelize,
    modelName: "Comment",
    timestamps: true,
  }
);

module.exports = Comment;
