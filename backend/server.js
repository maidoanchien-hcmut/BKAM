const express = require("express");
const bodyParser = require('body-parser');
require("dotenv").config();
<<<<<<< HEAD
const cors = require("cors");
const syncDatabase = require("./src/models/index.js");

=======
import cors from "cors";
import initRoutes from "./src/routes/index";
const connectDatabase = require("./src/config/db");
>>>>>>> Khoa
const app = express();

app.use(bodyParser.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["POST", "GET", "PUT", "DELETE"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

<<<<<<< HEAD
// syncDatabase();

// You must comment (CTRL + /) all the routes below before syncing the database.
const routesV1 = require('./src/routes/v1/index.js')
app.use('/api/v1', routesV1);

=======
initRoutes(app);
connectDatabase();
>>>>>>> Khoa
const port = process.env.PORT || 8888;
const listener = app.listen(port, () => {
  console.log(`Server is running on port ${listener.address().port}`);
});
