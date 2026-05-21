const express = require("express");
const { registerController, loginController , getMeController , logoutController} = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");


const router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.get("/get-me", authMiddleware, getMeController);
router.get("/logout", logoutController); // Add logout route



module.exports = router;