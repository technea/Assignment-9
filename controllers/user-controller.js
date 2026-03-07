import data from '../fakedata/data.js';

export const getUsers = (req, res) => {
    res.json(data);
};

export const getUserById = (req, res) => {
    const id = req.params.id;
    const user = data.find(d => d.id === id);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
};

export const createUser = (req, res) => {
    const { name, age, email } = req.body;
    const newdata = {
        id: Date.now().toString(), // Sticking to string id to match data
        name,
        age,
        email,
    };
    data.push(newdata);
    res.status(201).json(data);
};

export const updateUser = (req, res) => {
    const id = req.params.id; // Taking id as string to match data
    const { name, age, email } = req.body;
    const user = data.find(d => d.id === id);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    user.name = name ?? user.name;
    user.age = age ?? user.age;
    user.email = email ?? user.email;
    res.json(data);
};

export const deleteUser = (req, res) => {
    const id = req.params.id; // String id
    const index = data.findIndex(d => d.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }
    data.splice(index, 1); // remove 1 item at 'index'
    res.json(data);
};
