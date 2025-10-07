const express = require("express");
const router = express.Router();

const { Course } = require("../models");

//create course
router.post("/", async (req, res) => {
  try {
    const course = req.body;
    // <= console.log(customer); //post_debug (remove comment syntax to enable)
    await Course.create(course);
    res.status(200).send({
      message: "New course added.",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during data insertion.",
      error,
    });
  }
});

//view course
router.get("/:id", async (req, res) => {
  try {
    const courseInfo = await Course.findAll({
      where: { courseID: courseID },
    });
    res.status(200).json(courseInfo);
  } catch (error) {
    res.status(500).send({
      message: "Course does not exist.",
      error,
    });
  }
});

module.exports = router;
