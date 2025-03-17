const bcrypt = require("bcryptjs");
const passport = require("passport");
const db = require("../models");
const User = db.User;

exports.register = async (req, res) => {
  try {
    const { Full_Name, Email, Password, Role_ID, Department_ID } = req.body;

    const hashedPassword = await bcrypt.hash(Password, 10);

    const user = await User.create({
      Full_Name,
      Email,
      Role_ID,
      Department_ID,
      Password: hashedPassword,
      Created_At: new Date(),
      Created_By: "System",
      Last_Modified: new Date(),
      Last_Modified_By: "System",
    });

    res.status(201).json({ message: "User registered successfully", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ message: info.message });

    req.login(user, (err) => {
      if (err) return next(err);
      return res.json({ message: "Login successful", user });
    });
  })(req, res, next);
};

exports.logout = (req, res) => {
  req.logout((err) => {
    if (err) return res.status(500).json({ message: "Logout failed" });
    res.clearCookie("connect.sid"); // Clear session cookie
    res.json({ message: "Logged out successfully" });
  });
};
