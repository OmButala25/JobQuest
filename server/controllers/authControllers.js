import User from '../models/user.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
  const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

res.status(201).json({
  _id: newUser._id,
  name: newUser.name,
  email: newUser.email,
  token
});

};

export const login = async (req, res) => {
  res.json({
  _id: user._id,
  name: user.name,
  email: user.email,
  token
});

};
