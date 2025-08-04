const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Signup
exports.register = async (req, res) => {
  const { firstname, lastname, email, password, dob } = req.body;

  if (!firstname || !lastname || !email || !password || !dob) {
    return res.status(400).json({ status: 'fail', message: 'Missing fields' });
  }

  try {
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(400).json({ status: 'fail', message: 'User already registered' });
    }

    const newUser = await User.create({ firstname, lastname, email, password, dob });
    res.status(201).json({ status: 'success', user: newUser, message: 'Successfully registered' });

  } catch (err) {
    res.status(500).json({ status: 'fail', error: err.message });
  }
};

// Signin
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ where: { email } });

    if (!user) return res.status(400).json({ message: 'Not registered' });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) return res.status(400).json({ message: 'Invalid password' });

    const token = jwt.sign(
      { TOKENID: user.id},
      'token-key-111', 
      { expiresIn: '10h' }
    );

    res.status(200).json({ message: 'Login successful', token });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
