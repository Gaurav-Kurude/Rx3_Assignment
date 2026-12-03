
const express = require("express");

const router = express.Router();

const {
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/students.controller");

// GET all students
router.get("/", getAllStudents);

// ADD a new student
router.post("/", addStudent);

// UPDATE a student
router.post("/:id", updateStudent);

// DELETE a student
router.delete("/:id", deleteStudent);

module.exports = router;
