const db = require("../models/index");

module.exports = {
  deleteIncident: async (req, res) => {
    try {
      const { id } = req.params;
      const incident = await db.Incident.findOne({ where: { Incident_ID: id } });
      if (!incident) {
        return res.status(404).json({ message: "Incident not found" });
      }
      await incident.destroy();
      res.status(200).json({ message: "Incident deleted successfully" });
    } catch (error) {
      console.error("Error deleting incident:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },
  addIncident: async (req, res) => {
    try {
      // const { Asset_ID, Description, User_ID, Status, Note, IsAffectLifeCycle = false } = req.body;
      const { Asset_ID, Description, User_ID, Status, Note } = req.body;
      const incident = await db.Incident.create({
        Asset_ID: Asset_ID,
        Description: Description,
        User_ID: User_ID,
        Status: Status,
        Note: Note,
      })
      // if (IsAffectLifeCycle) {
      //   const asset = await db.Asset.findOne({ where: { Asset_ID: Asset_ID } });
      //   if (asset) {
      //     await asset.update({ Status: 'In Repair' });
      //   } else {
      //     return res.status(404).json({ message: "Asset not found" });
      //   }
      // }
      res.status(201).json(incident);
    } catch (error) {
      console.error("Error adding incident:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },
  getIncidentPage: async (req, res) => {
    try {
      const { page = 1, limit = 10 } = req.query;
      const offset = (page - 1) * limit;
      const { count, rows } = await db.Incident.findAndCountAll({
        limit: parseInt(limit),
        offset: parseInt(offset),
        include: [
          {
            model: db.User,
            attributes: ["Full_Name"],
          },
          {
            model: db.Asset,
            attributes: ["Asset_Name"],
          },
        ],
      });
      const formattedRows = rows.map((row) => {
        row.setDataValue("User", row.User.Full_Name)
        row.setDataValue("Asset", row.Asset.Asset_Name)
        return row;
      })
      const totalPages = Math.ceil(count / limit);
      res.status(200).json({
        totalRecords: count,
        totalPages: totalPages,
        incidents: formattedRows,
      });
    } catch (error) {
      console.error("Error fetching incident:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  },

}