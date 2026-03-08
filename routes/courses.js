const express = require("express");
const supabase = require("../supabaseClient");
const validateEnrollment = require("../middleware/validateEnrollment");

const router = express.Router();


// GET ALL COURSES
router.get("/courses", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("courses")
      .select("*");

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ENROLL STUDENT
router.post("/enroll", validateEnrollment, async (req, res) => {
  try {
    const { student_name, course_id } = req.body;

    const { data, error } = await supabase
      .from("enrollments")
      .insert([
        {
          student_name,
          course_id
        }
      ])
      .select();

    if (error) throw error;

    res.status(201).json({
      message: "Enrollment successful",
      data
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// GET ENROLLMENTS FOR A COURSE
router.get("/courses/:id/enrollments", async (req, res) => {
  try {
    const courseId = req.params.id;

    const { data, error } = await supabase
      .from("enrollments")
      .select("student_name, course_id")
      .eq("course_id", courseId);

    if (error) throw error;

    res.json(data);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD COURSE
router.post("/courses", async (req, res) => {
  try {

    const { title, instructor } = req.body;

    if (!title || !instructor) {
      return res.status(400).json({
        error: "title and instructor are required"
      });
    }

    const { data, error } = await supabase
      .from("courses")
      .insert([
        {
          title,
          instructor
        }
      ])
      .select();

    if (error) throw error;

    res.status(201).json({
      message: "Course added successfully",
      data
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = router;