import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signupController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "user already exists" });
    }

    const hash = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hash });
    await newUser.save();

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(500).json({ message: "JWT_SECRET is not set" });
    }

    const token = jwt.sign(
      { id: newUser._id },
      secret,
      { expiresIn: "1d" }
    );

    return res.status(201).json({
      message: "user created successfully",
      token,
    });
  } catch (error) {
    return res.status(500).json({ message: "something went wrong", error });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ message: "user not found" });
    }

    const comparePassword = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!comparePassword) {
      return res.status(400).json({ message: "invalid password" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(500).json({ message: "JWT_SECRET is not set" });
    }

    const token = jwt.sign(
      { id: existingUser._id },
      secret,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      message: "login successful",
      token,
    });
  } catch (error) {
    return res.status(500).json({
      message: "server error",
      error,
    });
  }
};
  
  