const express = require("express");
const router = express.Router();

const {Enrollment, Student, Course}=require("../models");

router.post("/", async (req, res) => {
    try {
        const enrollment = req.body
        await Enrollment.create(enrollment);
        res.status(200).send({
            message: "New enrollee added.",
        });
    } catch (error) {
        res.status(500).send({
            message: "An error occured during data insertion.",
            error,
        });
    }
})

module.exports = router;