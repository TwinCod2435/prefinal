const express = require("express");
const router = express.Router();

const { Student } = require("../models");

//register a new student
router.post("/", async (req, res) => {
  try {
    const student = req.body;
    // <= console.log(customer); //post_debug (remove comment syntax to enable)
    await Student.create(student);
    res.status(200).send({
      message: "New student added.",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during data insertion.",
      error,
    });
  }
});

//view student profile
router.get("/:id", async (req, res) => {
  const studentID = req.params.id;
  try {
    const studentInfo = await student.findAll({
      where: { StudentID: studentID },
    });
    res.status(200).json(studentInfo);
  } catch (error) {
    res.status(500).send({
      message: "Student profile does not exist.",
      error,
    });
  }
});

module.exports = router;