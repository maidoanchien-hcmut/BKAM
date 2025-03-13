const sequelize = require("../config/db");
const { Sequelize } = require("sequelize");

const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.vendor = require('../models/vendor')(sequelize, Sequelize);

exports.getVendors = async (req, res) => {
    try {
        const vendors = await db.vendor.findAll();
        res.json(vendors);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.createVendor = async (req, res) => {
    try {
        const vendor = await db.vendor.create(req.body);
        res.status(201).json(vendor);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.createManyVendors = async (req, res) => {
    try {
        const vendors = await db.vendor.bulkCreate(req.body);
        res.status(201).json(vendors);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.getVendor = async (req, res) => {
    try {
        const vendorInfo = await db.vendor.findByPk(req.params.id);
        if (vendorInfo) {
            res.json(vendorInfo);
        } else {
            res.status(404).json({ error: 'Vendor not found' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updateVendor = async (req, res) => {
    try {
        const vendor = await db.vendor.findByPk(req.params.id);
        if (!vendor) {
            return res.status(404).json({ error: 'Vendor not found' });
        }

        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({ error: 'No data to update' });
        }

        await vendor.update(req.body);
        res.json(vendor);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deleteVendor = async (req, res) => {
    try {
        const vendor = await db.vendor.findByPk(req.params.id);
        if (!vendor) {
            return res.status(404).json({ error: 'Vendor not found' });
        }

        await vendor.destroy();
        res.json({ message: 'Vendor deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
