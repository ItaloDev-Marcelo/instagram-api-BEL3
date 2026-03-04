const express = require('express');
const router = express.Router();

router.get('/welcome', (req,res) => {
   return res.status(200).json({success: true, message: 'Welcome to home page'})
})

module.exports = router