const { Comment } = require("../models");

exports.bulkCreate = async (req, res) => {
  try {
    const comments = req.body.comments;

    await Comment.bulkCreate(comments);

    res.json({
      message: "Comments created successfully.",
    });
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};
exports.updateComment = async (req, res) => {
  try {
    const commentId = req.params.commentId;
    const { userId, content } = req.body;

    const comment = await Comment.findByPk(commentId);

    if (!comment) {
      return res.json({
        message: "Comment not found",
      });
    }

    if (comment.userId !== userId) {
      return res.json({
        message: "You are not allowed to update this comment",
      });
    }

    comment.content = content;
    await comment.save();

    res.json({
      message: "Comment updated successfully",
      comment,
    });
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};
exports.findOrCreateComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    const [comment, created] = await Comment.findOrCreate({
      where: {
        postId,
        userId,
        content,
      },
    });

    res.json({
      comment,
      created,
    });
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};
exports.newestComments = async (req, res) => {
  try {
    const postId = req.params.postId;

    const comments = await Comment.findAll({
      where: { postId },

      order: [["createdAt", "DESC"]],
      limit: 3,

      attributes: ["id", "content", "createdAt"],
    });

    res.json(comments);
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};
const { User, Post } = require("../models");

exports.commentDetails = async (req, res) => {
  try {
    const id = req.params.id;

    const comment = await Comment.findByPk(id, {
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
        {
          model: Post,
          attributes: ["id", "title", "content"],
        },
      ],
    });

    if (!comment) {
      return res.json({
        message: "no comment found",
      });
    }

    res.json(comment);
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};
