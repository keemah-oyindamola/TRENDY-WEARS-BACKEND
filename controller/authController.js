const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../model/User')

const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '30d' })
}

exports.register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body

        if (!fullName || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' })
        }

        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: 'An account with this email already exists' })
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const user = await User.create({ fullName, email, password: hashedPassword })

        res.status(201).json({
            message: 'Account created successfully',
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            token: generateToken(user._id),
        })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' })
        }

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password' })
        }

        res.json({
            message: 'Login successfully',
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            token: generateToken(user._id),
        })
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

exports.getProfile = async (req, res) => {
  // req.user is already attached by the protect middleware
  res.json({
    _id: req.user._id,
    fullName: req.user.fullName,
    email: req.user.email,
    createdAt: req.user.createdAt,
  })
}