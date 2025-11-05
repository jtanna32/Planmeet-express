import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { createUsers, findUserByEmail } from "../models/userModel.js"; 

dotenv.config();

// Register User
export const registerUser = (req, res) => {
    const {name, email, password} = req.body;

    // Check if user already exists
    findUserByEmail(email, async (err, user) => {
        if (err) return res.status(500).json({ message: 'DB error'});
        if (user) return res.status(201).json({ message: 'User already exists'});

        // Hash password before saving
        const hashPassword = await bcrypt.hash(password, 10);
        
        createUsers(name, email, hashPassword, (err, result) => {
            console.log("got it here");
            if(err) return res.status(500).json({ message: "Registration failed"});
            res.status(200).json({ message: "User Registered Successfully"});
        });
    })
}

export const loginUser = (req, res) => {
    const {email, password} = req.body;

    findUserByEmail(email, async (err, user) => {
        if (err) return res.status(500).json({ message: 'Login failed'});
        if (!user) return res.status(404).json({ message: 'User not found'});

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials'});

        // Generate JWT token
        const token = jwt.sign(
            {id: user.id, email: user.email},
            process.env.JWT_SECRET,
            { expiresIn: '1h'}
        );

        res.status(200).json({ message: 'Login successful', token });
    });  
}