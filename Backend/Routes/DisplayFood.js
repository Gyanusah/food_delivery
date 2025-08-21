const express = require("express");
const router = express.Router();
router.post('/displayfood', async (req, res) => {
    try {
    res.send([global.simple,food])
    }
    catch (error) {
        console.error("Error fetching food data:", error);
        res.status(500).json({ error: "Internal server error" });
    }
})

module.exports = router;