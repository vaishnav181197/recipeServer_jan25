const users = require('../Models/userModel')
const jwt = require('jsonwebtoken')

exports.regUser = async (req, res) => {
    try {
        const { email, username, password } = req.body
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(406).json("User Already Existis!!")
        }
        else {
            const newUser = new users({ username, email, password, profile: "",userType:"user" })
            await newUser.save()
            res.status(200).json(newUser)
        }
    }
    catch (err) {
        console.log(err)
        res.status(400).json(err)
    }

}


exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const existingUser = await users.findOne({ email, password })
        if (existingUser) {
            const token = jwt.sign({userId:existingUser._id}, process.env.SECRETKEY)
            res.status(200).json({ token, user: existingUser.username,
                profile:existingUser.profile,userType:existingUser.userType })
        }
        else {
            res.status(406).json("invalid Email or Password!")
        }
    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }
    
}

exports.updateProfile=async(req,res)=>{
 try {
        const {profile}=req.body
        const userId=req.payload
        const userObj=await users.findById(userId)
        userObj.profile=profile
        await userObj.save()
        console.log("profile")
        res.status(200).json(userObj)
    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }
}


exports.userList=async(req,res)=>{
    try{
        const userlist=await users.find({userType:'user'})
        res.status(200).json(userlist)
    }
    catch(err){
        console.log(err)
        res.status(400).json(err)
    }
}