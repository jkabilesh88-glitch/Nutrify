const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userSchema');

const Register = async (req, res) => {
    const body = { ...req.body };
    try {
        const plainPassword = body.password || body.Password;
        if (!plainPassword || String(plainPassword).length < 6) {
            return res.status(400).send({ message: "Password must be at least 6 characters" });
        }

        const hashedPassword = await bcrypt.hash(plainPassword, 10);
        body.password = hashedPassword;
        delete body.Password;

        if (!body.role) {
            body.role = "User";
        }

        await userModel.create(body);
        return res.status(201).send({ message: "Inserted Success" });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).send({ message: "Email is Already Registered" });
        }
        if (err.name === "ValidationError") {
            const firstError = Object.values(err.errors)[0]?.message || "Validation failed";
            return res.status(400).send({ message: firstError });
        }
        return res.status(500).send({ message: err.message || "Registration failed" });
    }
};

const Login = async (req, res) => {
    const userCred = req.body || {};
    const email = userCred.email || userCred.Email;
    const password = userCred.password || userCred.Password;

    if (!email || !password) {
        return res.status(400).send({ message: "Email and Password are required" });
    }

    try {
        const data = await userModel.findOne({ email });
        if (!data) {
            return res.status(404).send({ message: "User Not Found" });
        }

        const success = await bcrypt.compare(password, data.password);
        if (!success) {
            return res.status(401).send({ message: "Incorrect Password" });
        }

        jwt.sign(
            { id: data._id, role: data.role, email: data.email },
            process.env.SECRET_KEY,
            (err, token) => {
                if (err || !token) {
                    return res.status(500).send({ message: "Token Not Generated" });
                }
                return res.send({ message: "Login SuccessFull", Token: token });
            }
        );
    } catch (err) {
        return res.status(500).send({ message: err.message || "Login failed" });
    }
};

module.exports = { Login, Register };
