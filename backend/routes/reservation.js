const router = require("express").Router();

const Reservation = require("../models/Reservation");

router.post("/", async (req, res) => {

    try {

        const reservation = new Reservation(req.body);

        await reservation.save();

        res.json({
            message: "Table Reserved Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: "Reservation Failed",
            error: err.message
        });

    }

});

module.exports = router;