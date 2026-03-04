const User = require('../models/User')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const authController = async (req,res) => {
   try {
      const {email,name,username,password} = req.body;

      const userAlreadyExist = await User.findOne({$or: [{email},{name},{username}]});
      
      if(userAlreadyExist) {
        return res.status(400).json({
            success: false,
            message: 'User exist with same email,password or username, Please try again'
        })
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password,salt);

      const newlyCreateUser = new User({
        email,
        name,
        username,
        password: hashedPassword
      })

      await newlyCreateUser.save()

      if(newlyCreateUser) {
        return res.status(201).json({
            success: true,
            message: 'User registered with success!',
        })
      } else {
        return res.status(401).json({
            success: false,
            message: 'unable to registration user please try again '
        })
      }

   }catch(e) {
    console.log(e)
       res.status(500).json({
        success: false,
        message: 'some error ocurred, please try again !'
       })
   }
}

const loginController = async (req,res) => {
    try {
     const {email, password} = req.body;

     const user = await User.findOne({email});

     if(!user) {
         return res.status(400).json({
            success: false,
            message: 'Invalid credentials!'
         })
     }

     const isPasswordMatched = await bcrypt.compare(password, user.password);

     if(!isPasswordMatched) {
        return res.status(400).json({
            success: false,
            message: 'invalid password, please try again'
        })
     }


     const accessToken = jwt.sign(
    {
        userId:user._id,
        username: user.username,
        email: user.email,
     }, process.env.JWT_SECRET_KEY, {expiresIn: "30m" })


    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      accessToken,
    });




    }catch(e) {
       console.log(e)
       res.status(500).json({
        success: false,
        message: 'some error ocurred, please try again !'
       })
    }
}


module.exports = {
    authController,
    loginController
}