const jwt = require('jsonwebtoken')
// import User from "../../models/User";
const User = require('../../models/User');
const generateToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn:'7d'
    });
}

const registerUser = async (req , res) => {
    try {
        const { name , email , password} = req.body;

        if(!name || !email || !password) return res.status(400).json({message : "All Fields Required"});

        const userExist = await User.findOne({ email });
        if(userExist) return res.status(400).json({ message : "User already exist"});

        const user = await User.create({name , email ,password});

        res.status(201).json({
            id: user._id,
            name : user.name,
            email : user.email,
            token : generateToken(user._id),
            message : "Register Successfully"
        });
    } catch (error) {
        res.status(500).json({ message : "Something went wrong"});
    }
}

const loginUser = async (req,res) => {
    try {
        const {email , password} = req.body;

        if(!email || !password) return res.status(400).json({ message : "All field required"});

        const user = await User.findOne({ email });
        if(!user || !(await user.comparePassword(password))) return res.status(400).json({ message : "Invalid credentials"});
        
        res.status(200).json({
            id : user._id,
            name : user.name,
            email : user.email,
            token : generateToken(user._id)
        })
    } catch (error) {
        res.status(500).json({ message : error});
    }
}

module.exports = { registerUser, loginUser };
