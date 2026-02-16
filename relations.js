const User = require("./models/User");
const Post = require("./models/Post");
const Comment = require("./models/Comment");

User.hasMany(Post, { foreignKey: "userId" });
Post.belongsTo(User, { foreignKey: "userId" });

Post.hasMany(Comment, { foreignKey: "postId" });
Comment.belongsTo(Post, { foreignKey: "postId" });

User.hasMany(Comment, { foreignKey: "userId" });
Comment.belongsTo(User, { foreignKey: "userId" });

module.exports = { User, Post, Comment };

const sequelize = require("./db");

sequelize.sync({ force: true }).then(() => {
  console.log("DB Synced");
});
