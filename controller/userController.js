const users = require("../model/userModel");
const jwt = require("jsonwebtoken")
// register
exports.registerController = async (req, res) => {
    // logic
    const { username, password, email } = req.body
    console.log(username, password, email);
    // res.status(200).json("Register request received")

    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(406).json("User Already Exists")
        } else {
            const newUser = new users({
                username,
                email,
                password,
            })

            await newUser.save()
            res.status(200).json(newUser)
        }

    } catch (err) {
        res.status(500).json(err)
    }
}

// login
exports.loginController = async (req, res) => {
    console.log(`Inside Login Controller`);

    const { password, email } = req.body
    console.log(password, email);

    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            if (existingUser.password == password) {
                const token = jwt.sign({ userMail: existingUser.email }, process.env.secretKey)
                res.status(200).json({ existingUser, token })
            } else {
                res.status(406).json("Incorrect credentials")
            }
        } else {
            res.status(406).json("User not exist. please register")
        }
    } catch (err) {
        res.status(500).json(err)
    }



}