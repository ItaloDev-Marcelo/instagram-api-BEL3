const express = require('express');
const router = express.Router();

router.get('/welcome', (req,res) => {
    res.status(200).json({success: true, message: 'Welcome to admin page'})
});

module.exports = router