const express = require("express");
const router = express.Router();

const {
  getAllTeachers,
  addTeacher,
  deleteTeacher,
} = require("../controllers/teachers.controller");

router.get("/", getAllTeachers);
router.post("/", addTeacher);
router.delete("/:id", deleteTeacher);

module.exports = router;