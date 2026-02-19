const users = require('../models/UserModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const signup = async (req, res) => {
    try {
        const {name,email,password,role} = req.body
        if(!name || !email || !password || !role){
            return res.status(400).json({message: "All fields are required"})
        }
        // validate role
        if(!["organizer", "attendee"].includes(role)){
            return res.status(400).json({message: "Role must be either organizer or attendee"})
        }
        // check if user already exists
        const existingUser = users.find(user => user.email === email);
        if(existingUser){
            return res.status(400).json({message: "User already exists"})
        }
        
        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // create user
        const newUser = {
            id: users.length + 1,
            name,
            email,
            password: hashedPassword,
            role
        }
        
        users.push(newUser);
        
        res.status(201).json({
            message: "User created successfully",
            user:{name: newUser.name, email: newUser.email, role: newUser.role} 
        })  
    } catch (error) {
        return res.status(500).json({message: "Internal server error during signup"})
    }


}

const login = async (req, res) => {
    try {
        const {email, password} = req.body
        if(!email || !password){
            return res.status(400).json({message: "Email and password are required"})
        }
        // check if user exists
        const user = users.find(user => user.email === email);
        if(!user){
            return res.status(400).json({message: "Invalid email or password"})
        }

        // compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(401).json({message: "Invalid email or password"})
        }

        // create token
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role,
                email: user.email
            },
            process.env.JWT_SECRET,
            {expiresIn: "1h"}
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user:{user:user.name, role: user.role}
        })

    } catch (error) {
        return res.status(500).json({message: "Internal server error during login"})
    }
}


module.exports = {login,signup}