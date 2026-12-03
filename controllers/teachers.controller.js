const { Teacher } = require("../models/teachers.model");

// GET all teachers
const getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find();

    res.status(200).json(teachers);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch teachers",
      error: error.message,
    });
  }
};

// ADD a teacher
const addTeacher = async (req, res) => {
  try {
    const { name, email, subject, experience } = req.body;

    const newTeacher = new Teacher({
      name,
      email,
      subject,
      experience,
    });

    const savedTeacher = await newTeacher.save();

    res.status(201).json(savedTeacher);
  } catch (error) {
    res.status(400).json({
      message: "Failed to add teacher",
      error: error.message,
    });
  }
};

// DELETE a teacher
const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTeacher = await Teacher.findByIdAndDelete(id);

    if (!deletedTeacher) {
      return res.status(404).json({
        message: "Teacher not found",
      });
    }

    res.status(200).json({
      message: "Teacher deleted successfully",
      teacher: deletedTeacher,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete teacher",
      error: error.message,
    });
  }
};

module.exports = {
  getAllTeachers,
  addTeacher,
  deleteTeacher,
};
