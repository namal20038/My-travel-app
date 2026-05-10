const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./models/User'); // Model එක import කරන්න

const router = express.Router();

// --- 1. ලියාපදිංචි වීමේ රූට් එක (Register) ---
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        // දැනටමත් කෙනෙක් ඉන්නවාදැයි බැලීම
        let user = await User.findOne({ username });
        if (user) return res.status(400).json({ msg: "මෙම නම දැනටමත් භාවිතා වේ" });

        // Password එක Encrypt (Hash) කිරීම
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({ username, password: hashedPassword });
        await user.save();

        res.status(201).json({ msg: "සාර්ථකව ලියාපදිංචි වුණා!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- 2. ඇතුළු වීමේ රූට් එක (Login) ---
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        // User ඉන්නවාදැයි බැලීම
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ msg: "පරිශීලකයා හමු නොවීය" });

        // Password එක පරීක්ෂා කිරීම
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Password එක වැරදියි" });

        // JWT Token එකක් සෑදීම
        const token = jwt.sign({ id: user._id }, 'your_secret_key', { expiresIn: '1h' });

        res.json({
            token,
            user: { id: user._id, username: user.username }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;