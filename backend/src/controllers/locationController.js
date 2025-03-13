const sequelize = require("../config/db");
const { Sequelize } = require("sequelize");

const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.location = require('../models/location')(sequelize, Sequelize);

exports.getLocations = async (req, res) => {
    try {
        const locations = await db.location.findAll();
        res.json(locations);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.createLocation = async (req, res) => {
    try {
        const location = await db.location.create(req.body);
        res.status(201).json(location);
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.createManyLocations = async (req, res) => {
    try {
        const locations = await db.location.bulkCreate(req.body);
        res.status(201).json(locations);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.getLocation = async (req, res) => {
    try {
        const location = await db.location.findByPk(req.params.locationId);
        if (location) {
            res.json(location);
        } else {
            res.status(404).json({ error: 'Location not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updateLocation = async (req, res) => {
    try {
        const location = await db.location.findByPk(req.params.locationId);
        if (!location) {
            return res.status(404).json({ error: 'Location not found' });
        }

        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'No data to update' });
        }

        await location.update(req.body);
        res.json(location);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.deleteLocation = async (req, res) => {
    try {
        const location = await db.location.findByPk(req.params.locationId);
        if (!location) {
            return res.status(404).json({ error: 'Location not found' });
        }

        await location.destroy();
        res.json({ message: 'Location deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
