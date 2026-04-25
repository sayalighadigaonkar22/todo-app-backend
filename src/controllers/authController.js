const jwt  = require("jsonwebtoken");
const User = require("../models/user");

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "10d",
  });

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Email is already registered" });
    }

    const user = await User.create({ name, email, password });

    res.status(201).json({
      message: "Registration successful",
      token:   generateToken(user._id),
      user:    { id: user._id, name: user.name, email: user.email },
    });
  } 
  catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const login = async (req, res) =>{
    try{
        const { email, password } = req.body;

        if (!email || !password){
            return res.status(400).json({ message: "Please provide email and password" });
        }

        const user = await User.findOne({ email }).select("+password");

        if (!user || !(await user.matchPassword(password))){
            return res.status(401).json({ message: "Invalid email or password"});
        }

        res.status(200).json({
            message:"Login successful",
            token: generateToken(user._id),
            user: { id: user._id, name: user.name, email: user.email },
        });
    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
}

const getMe = async (req, res) =>{
    try{
        res.status(200).json({
            user:{id: req.user._id, name:req.user.name, email:req.user.email },
        });
    }
    catch (error){
        res.status(500).json({ message: error.message });
    }
}

module.exports = { register, login, getMe};