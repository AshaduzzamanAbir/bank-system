const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

/*
 * - user Register Controller
 * - POST /api/auth/register
 */

async function userRegisterController(req, res) {
  const { email, name, password } = req.body;

  const isUserExist = await userModel.findOne({ email: email });

  if (isUserExist) {
    return res
      .status(400)
      .json({ message: "User already exists", status: "error" });
  }

  const user = await userModel.create({
    email,
    name,
    password,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.cookie("token", token);

  res.status(201).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });
}

async function userLoginController(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }).select("+password");

  if (!user) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }

  const isValidPassword = await user.comparePassword(password);

  if (!isValidPassword) {
    return res.status(400).json({
      message: "Invalid email or password",
    });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.cookie("token", token);

  res.status(201).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
    token,
  });
}

module.exports = {
  userRegisterController,
  userLoginController,
};
