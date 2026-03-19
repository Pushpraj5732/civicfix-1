const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

const signup = async (req, res) => {
  try {
    const { name, email, password, phone, district } = req.body;

    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ detail: 'Email already registered' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      district,
    });

    if (user) {
      res.status(201).json({
        access_token: generateToken(user.id),
        token_type: "bearer",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          is_google: user.is_google,
        }
      });
    } else {
      res.status(400).json({ detail: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });

    if (user && !user.is_google && (await bcrypt.compare(password, user.password))) {
      res.json({
        access_token: generateToken(user.id),
        token_type: "bearer",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          is_google: user.is_google,
        }
      });
    } else {
      res.status(401).json({ detail: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

const googleAuth = async (req, res) => {
  try {
    const { id_token, type } = req.body;
    
    // In a real app, verify the token via Google APIs.
    // For now, decoded mock payload is handled here:
    const payloadBuffer = Buffer.from(id_token.split('.')[1], 'base64');
    const googlePayload = JSON.parse(payloadBuffer.toString('utf-8'));
    
    const email = googlePayload.email;
    const name = googlePayload.name || googlePayload.email.split('@')[0];
    const google_id = googlePayload.sub;

    let user = await User.findOne({ where: { email } });

    if (!user) {
      // Create user
      user = await User.create({
        name,
        email,
        password: "GOOGLE_SSO_PLACEHOLDER",
        is_google: true,
        google_id,
      });
    } else if (!user.is_google) {
      // Update existing user
      user.is_google = true;
      user.google_id = google_id;
      await user.save();
    }

    res.json({
      access_token: generateToken(user.id),
      token_type: "bearer",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        is_google: user.is_google,
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ detail: 'Google authentication failed' });
  }
};

const logout = async (req, res) => {
  // Since we use JWTs, logout is purely a client-side thing (deleting the token)
  res.json({ message: "Successfully logged out" });
};

module.exports = {
  signup,
  login,
  googleAuth,
  logout
};
