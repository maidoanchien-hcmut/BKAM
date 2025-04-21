module.exports = {
  ensureAuthenticated: (req, res, next) => {
    // if (req.isAuthenticated()) {
    //   return next();
    // }
    // res.status(401).json({ message: "Unauthorized" });
    return next(); // For testing purposes, always allow access
  },
};
