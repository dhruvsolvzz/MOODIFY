const UserModel = require("../models/user.model");
const BlacklistModel = require("../models/blacklist.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerController = async (req, res) => {
         const {username , email , password} = req.body;

         // check karna hai ki user pehle se exist karta hai ya nahi
         const isUserExist = await UserModel.findOne({
            $or: [{ email }, { username }]
         });

         if (isUserExist) {
            return res.status(400).json({ message: "User already exists" });
         }

            // password ko hash karna hai
            const hash = await bcrypt.hash(password, 10);

            // user ko database me save karna hai
            const user = await UserModel.create({
                username,
                email,
                password: hash
            });

            // token generate karna hai
            const token = jwt.sign({ userId: user._id , username: user.username }, process.env.JWT_SECRET, {
                expiresIn: "3d"
            });
            res.cookie("token", token, { httpOnly: true });

            // response send karna hai
            res.status(201).json({ message: "User registered successfully" , user: { username: user.username, email: user.email } });

}

const loginController = async (req, res) => {
    const { email, password, username } = req.body;

    // check karna hai ki user exist karta hai ya nahi
    const user = await UserModel.findOne({ 
        $or: [{ email }, { username }]
     }).select("+password"); // Include password explicitly

    if (!user) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    // password ko check karna hai
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    // token generate karna hai
    const token = jwt.sign({ userId: user._id, username: user.username }, process.env.JWT_SECRET, {
        expiresIn: "3d"
    });
    res.cookie("token", token, { httpOnly: true });

    // response send karna hai
    res.status(200).json({ message: "User logged in successfully", user: { username: user.username, email: user.email } });
}

const getMeController = async (req, res) => {
    // req.user ke andar user ka data hoga jo auth middleware me set kiya gaya hai
    const user = await UserModel.findById(req.user.userId);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }   
    res.status(200).json({ user: user });
}

const logoutController = async (req, res) => {

  try {

    const token = req.cookies?.token;

    if (!token) {
      return res.status(400).json({
        message: "No token found"
      });
    }

    // decode token
    const decoded = jwt.decode(token);

    // expiry calculate
    const expiresIn =
      decoded.exp - Math.floor(Date.now() / 1000);

    // save in redis
    await redisClient.set(
      token,
      Date.now().toString(),
      "EX",
      expiresIn
    );

    // clear cookie
    res.clearCookie("token");

    res.status(200).json({
      message: "User logged out successfully"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });

  }

};

module.exports = { registerController, loginController, getMeController , logoutController };