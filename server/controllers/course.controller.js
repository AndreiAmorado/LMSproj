const { createCourseService } = require('../services/course.service');
const Course = require('../models/Course');

const coursesService = createCourseService(Course);

module.exports.createCourse = async (req, res) => {
  try {
    const courseData = req.body;
    const course = await coursesService.createCourse(courseData);
    res.json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports.getCourses = async (req, res) => {
  try {
    const courses = await coursesService.getCourses();
    res.json(courses);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports.getCourseById = async (req, res) => {
  try {
    const id = req.params.id;
    const course = await coursesService.getCourseById(id);
    res.json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports.updateCourse = async (req, res) => {
  try {
    const id = req.params.id;
    const courseData = req.body;
    const course = await coursesService.updateCourse(id, courseData);
    res.json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports.deleteCourse = async (req, res) => {
  try {
    const id = req.params.id;
    const course = await coursesService.deleteCourse(id);
    res.json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};