const { User } = require("../models");

exports.signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exist = await User.findOne({
      where: { email },
    });

    if (exist) {
      return res.json({
        message: "Email already exists.",
      });
    }

    const user = User.build({
      name,
      email,
      password,
      role,
    });

    await user.save();

    res.json({
      message: "User added successfully.",
    });
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};

exports.createOrUpdate = async (req, res) => {
  try {
    const id = req.params.id;

    await User.upsert(
      {
        id,
        ...req.body,
      },
      {
        validate: false, 
      }
    );

    res.json({
      message: "User created or updated successfully",
    });
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};

exports.getByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.json({
        message: "no user found",
      });
    }

    res.json({
      user,
    });
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = req.params.id;

    const user = await User.findByPk(id, {
      attributes: {
        exclude: ["role"],
      },
    });

    if (!user) {
      return res.json({
        message: "no user found",
      });
    }

    res.json(user);
  } catch (err) {
    res.status(400).json({
      error: err.message,
    });
  }
};
