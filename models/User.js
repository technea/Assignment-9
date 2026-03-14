import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    name: {
        type: String,
        required: [true, "Please enter your name"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Please enter your email"],
        unique: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address']
    },
    password: {
        type: String,
        required: [true, "Please enter your password"],
        min: [6, "Password must be at least 6 characters long"]
    },
    roles: {
        type: String,
        enum: ["admin", "instructor", "student"],
        default: "student"
    },
    age: {
        type: Number,
        required: [true, "Please enter your age"],
        min: [16, "Age must be at least 16"]
    }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);


export default User;