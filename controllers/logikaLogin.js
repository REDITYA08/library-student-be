import { users } from '../data.js';

export const login = (req, res) => {
    const { email, password } = req.body;

    // Proses pengecekan akun
    if (email === users.email && password === users.password) {
        res.json({ success: true, user: users });
    } else {
        res.status(401).json({ success: false, message: "Akun tidak terdaftar!" });
    }
};