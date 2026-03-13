import User from "../models/User.js";

// Get all users from Database
export const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single user by ID
export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new user in Database
export const createUser = async (req, res) => {
    try {
        const { name, age, email } = req.body;
        const newUser = new User({ name, age, email });
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update user in Database
export const updateUser = async (req, res) => {
    try {
        const { name, age, email } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { name, age, email },
            { new: true, runValidators: true } // Return updated doc & run schema validations
        );

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            message: "User updated successfully",
            user: updatedUser
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete user from Database
export const deleteUser = async (req, res) => {
    try {
        await User.deleteOne({ _id: req.params.id });
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
