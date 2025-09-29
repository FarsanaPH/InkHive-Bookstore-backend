// import express
const express = require("express")

// const userController = require("./controller/userController")
const { registerController, loginController } = require("./controller/userController")

// instance
const routes = new express.Router()

// path to register a user
// routes.post("/register", userController.registerController)
routes.post("/register", registerController)

// login
routes.post("/login", loginController)

// export
module.exports = routes