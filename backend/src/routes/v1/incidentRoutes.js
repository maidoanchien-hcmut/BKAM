const router = require("express").Router();
const middlewares = require("../../middlewares/authMiddleware");
const incidentController = require("../../controllers/incidentController");

router.post("/create", middlewares.ensureAuthenticated, incidentController.addIncident);
router.get("/all", middlewares.ensureAuthenticated, incidentController.getIncidentPage);
router.put("/edit/:id", middlewares.ensureAuthenticated, incidentController.editIncident);
router.delete("/delete/:id", middlewares.ensureAuthenticated, incidentController.deleteIncident);
router.get("/:id", middlewares.ensureAuthenticated, incidentController.getById);
module.exports = router