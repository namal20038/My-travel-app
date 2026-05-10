const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Register Route
router.post('/register', async (req, res) => {
    const { username, password } = req.body;

    // Password එක Encrypt කිරීම
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
        username,
        password: hashedPassword // Encrypt කළ එක තමයි database යවන්නේ
    });

    await newUser.save();
    res.send("User Registered!");
});