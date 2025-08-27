const express = require('express');
const router = express.Router();
const LuxuryOption = require('../models/LuxuryOption');
const upload = require('../middleware/upload');
const fs = require('fs');

// CREATE luxury option (with multiple images)
router.post('/luxury-options', upload.fields([
    { name: 'dashboardImage', maxCount: 1 },
    { name: 'signatureExperiences', maxCount: 5 },
    { name: 'luxuryResorts', maxCount: 5 }
]), async (req, res) => {
    try {
        const { city, heading, subheading } = req.body;

        const dashboardImage = req.files['dashboardImage'] 
            ? `/uploads/${req.files['dashboardImage'][0].filename}` 
            : null;

        const signatureExperiences = (req.body.signatureExperiences || []).map((exp, i) => ({
            url: `/uploads/${req.files['signatureExperiences'][i].filename}`,
            heading: exp.heading,
            subheading: exp.subheading
        }));

        const luxuryResorts = (req.body.luxuryResorts || []).map((resort, i) => ({
            url: `/uploads/${req.files['luxuryResorts'][i].filename}`,
            heading: resort.heading,
            subheading: resort.subheading
        }));

        const newOption = new LuxuryOption({
            city,
            dashboardImage,
            heading,
            subheading,
            signatureExperiences,
            luxuryResorts
        });

        await newOption.save();
        res.json({ message: 'Luxury Option created successfully', newOption });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET all luxury options
router.get('/luxury-options', async (req, res) => {
    try {
        const options = await LuxuryOption.find();
        res.json(options);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET by city
router.get('/luxury-options/:city', async (req, res) => {
    try {
        const option = await LuxuryOption.findOne({ city: req.params.city });
        if (!option) return res.status(404).json({ message: 'Not found' });
        res.json(option);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// UPDATE luxury option
router.put('/luxury-options/:id', upload.single('dashboardImage'), async (req, res) => {
    try {
        const option = await LuxuryOption.findById(req.params.id);
        if (!option) return res.status(404).json({ message: 'Not found' });

        if (req.file) {
            // delete old image
            if (option.dashboardImage && fs.existsSync(option.dashboardImage)) {
                fs.unlinkSync(option.dashboardImage);
            }
            option.dashboardImage = `/uploads/${req.file.filename}`;
        }

        option.city = req.body.city || option.city;
        option.heading = req.body.heading || option.heading;
        option.subheading = req.body.subheading || option.subheading;

        await option.save();
        res.json({ message: 'Updated successfully', option });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE luxury option
router.delete('/luxury-options/:id', async (req, res) => {
    try {
        const option = await LuxuryOption.findByIdAndDelete(req.params.id);
        if (!option) return res.status(404).json({ message: 'Not found' });

        res.json({ message: 'Deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
