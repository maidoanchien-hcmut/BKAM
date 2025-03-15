const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");
const connectDatabase = require("./src/config/db");
const app = express();

// Load Passport configuration
require("./src/config/passport")(passport);

app.use(bodyParser.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["POST", "GET", "PUT", "DELETE"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDatabase();

// Passport middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET, // Change this to a strong secret
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 30 * 60 * 1000, // 30 minutes
      httpOnly: true,
      secure: false,
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

// You must comment (CTRL + /) all the routes below before syncing the database.
const routesV1 = require("./src/routes/v1/index.js");
app.use("/api/v1", routesV1);

const port = process.env.PORT || 8888;
const listener = app.listen(port, () => {
  console.log(`Server is running on port ${listener.address().port}`);
});
