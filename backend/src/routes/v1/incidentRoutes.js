const router = require("express").Router();
const middlewares = require("../../middlewares/authMiddleware");
const incidentController = require("../../controllers/incidentController");

router.post("/create", middlewares.ensureAuthenticated, incidentController.addIncident);
router.get("/all", middlewares.ensureAuthenticated, incidentController.getIncidentPage);
router.delete("/delete/:id", middlewares.ensureAuthenticated, incidentController.deleteIncident);
module.exports = router