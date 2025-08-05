const asyncHandler = require("express-async-handler")
const User = require("../models/usermodel")
const jwt = require("jsonwebtoken")
const bcrypt = require('bcrypt')
//@desc Register the users
//@route POST /api/users/register
//@access public

const registerUser = asyncHandler(async(req,res) => {
    const {username,email,password} = req.body;
    if(!username || !email || !password ){
        res.status(400);
        throw new Error("all fiels are mandotory")
    }
    const useravailable = await User.findOne({email})
    if(useravailable){
        res.status(400);
        throw new Error("user is already exist")
    }
    //hash password
    const hashedpassword = await bcrypt.hash(password,10);
    console.log(hashedpassword);
    const user = await User.create({
        username,
        email,
        password:hashedpassword,
    })
    console.log(`user created ${user}`);
    if(user){
        res.status(201).json({_id:user.id,email:user.email})
    }else{
        res.status(400)
        throw new Error("user data not valid")
    }
    res.json({message:"register the user"})
    
});

//@desc login the users
//@route POST /api/users/login
//@access public

const loginUser = asyncHandler(async(req,res,next) => {
    const {email,password} = req.body;
    if(!email || !password){
        res.status(400)
        throw new Error("All fiels are mandatory")
    }
    const user = await User.findOne({email});
    if(user && (await bcrypt.compare(password,user.password))){
        const accessToken = jwt.sign({
            user:{
                username:user.username,
                email:user.email,
                id:user._id           }
        },process.env.ACCESS_TOKEN_SECRET,
        {expiresIn: "1h" }
    );
        res.status(200).json({accessToken})
    }else{
        res.status(401);
        throw new Error("email or oassword not valid")
    }
});


//@desc current users
//@route GEt /api/users/current
//@access private

const currentUser = asyncHandler(async(req,res) => {
    res.json(req.user)
});

module.exports = {registerUser,loginUser,currentUser}