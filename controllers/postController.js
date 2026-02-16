const { Post } = require("../models");

exports.createPost = async (req, res) => {
  try {
    const post = Post.build(req.body);

    await post.save();

    res.json({
      message: "Post created successfully.",
      post,
    });
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const postId = req.params.postId;
    const { userId } = req.body;

    const post = await Post.findByPk(postId);

    if (!post) {
      return res.json({
        message: "Post not found",
      });
    }

    if (post.userId !== userId) {
      return res.json({
        message: "You are not allowed to delete this post",
      });
    }

    await post.destroy();

    res.json({
      message: "Post deleted successfully",
    });
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};
const { User, Comment } = require("../models");

exports.getPostsDetails = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: ["id", "title"],

      include: [
        {
          model: User,
          attributes: ["id", "name"],
        },
        {
          model: Comment,
          attributes: ["id", "content"],
        },
      ],
    });

    res.json(posts);
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};
