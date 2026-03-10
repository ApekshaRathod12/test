const express = require("express");
const { loginUser, registerUser } = require("./auth.controller");

const authRoutes = express.Router();

authRoutes.post("/register", registerUser);
authRoutes.post("/login", loginUser);

module.exports = authRoutes;
