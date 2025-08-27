const express = require('express');
const router = express.Router();
const GroupPackage = require('../models/GroupPackage');
const upload = require('../middleware/upload'); // your multer setup
const fs = require('fs');
const path = require('path');

// POST: create a group package
router.post('/group-packages', 
    upload.fields([
        { name: 'dashboardImage', maxCount: 1 },
        { name: 'packagesImages', maxCount: 20 } // multiple images for packages
    ]), 
    async (req, res) => {
        try {
            const { heading, subheading, packages } = req.body;

            // Convert packages JSON string to object if sent as string
            const parsedPackages = typeof packages === 'string' ? JSON.parse(packages) : packages;

            const dashboardImage = req.files['dashboardImage'] ? req.files['dashboardImage'][0].path : null;

            const packagesImages = req.files['packagesImages'] || [];

            // Assign images to packages
            parsedPackages.forEach((pkg, index) => {
                if (packagesImages[index]) {
                    pkg.image = packagesImages[index].path;
                }
            });

            const groupPackage = new GroupPackage({
                heading,
                subheading,
                dashboardImage,
                packages: parsedPackages
            });

            await groupPackage.save();
            res.json({ message: 'Group package created', groupPackage });
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: err.message });
        }
    }
);

// PUT: update group package
router.put('/group-packages/:id', 
    upload.fields([
        { name: 'dashboardImage', maxCount: 1 },
        { name: 'packagesImages', maxCount: 20 }
    ]), 
    async (req, res) => {
        try {
            const { heading, subheading, packages } = req.body;
            const parsedPackages = typeof packages === 'string' ? JSON.parse(packages) : packages;

            const groupPackage = await GroupPackage.findById(req.params.id);
            if (!groupPackage) return res.status(404).json({ message: 'Group package not found' });

            if (heading) groupPackage.heading = heading;
            if (subheading) groupPackage.subheading = subheading;

            if (req.files['dashboardImage']) {
                // Delete old image
                if (groupPackage.dashboardImage && fs.existsSync(groupPackage.dashboardImage)) {
                    fs.unlinkSync(groupPackage.dashboardImage);
                }
                groupPackage.dashboardImage = req.files['dashboardImage'][0].path;
            }

            if (req.files['packagesImages']) {
                // Assign new images
                parsedPackages.forEach((pkg, index) => {
                    if (req.files['packagesImages'][index]) {
                        pkg.image = req.files['packagesImages'][index].path;
                    }
                });
                groupPackage.packages = parsedPackages;
            }

            await groupPackage.save();
            res.json({ message: 'Group package updated', groupPackage });
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: err.message });
        }
    }
);

// GET all group packages
router.get('/group-packages', async (req, res) => {
    try {
        const packages = await GroupPackage.find();
        res.json(packages);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single group package
router.get('/group-packages/:id', async (req, res) => {
    try {
        const pkg = await GroupPackage.findById(req.params.id);
        if (!pkg) return res.status(404).json({ message: 'Group package not found' });
        res.json(pkg);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE a group package
router.delete('/group-packages/:id', async (req, res) => {
    try {
        const pkg = await GroupPackage.findById(req.params.id);
        if (!pkg) return res.status(404).json({ message: 'Group package not found' });

        // Delete images
        if (pkg.dashboardImage && fs.existsSync(pkg.dashboardImage)) fs.unlinkSync(pkg.dashboardImage);
        pkg.packages.forEach(p => {
            if (p.image && fs.existsSync(p.image)) fs.unlinkSync(p.image);
        });

        await pkg.remove();
        res.json({ message: 'Group package deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
