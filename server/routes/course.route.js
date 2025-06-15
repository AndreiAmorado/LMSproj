// course.route.js
const express = require('express');
const router = express.Router();
const courseController = require('../controllers/course.controller');
const { authenticate } = require('../middlewares/auth');

// Create a new course
router.post('/', authenticate, courseController.createCourse);

// Get all courses
router.get('/', courseController.getCourses);

// Get a course by id
router.get('/:id', courseController.getCourseById);

// Update a course
router.patch('/:id', authenticate, courseController.updateCourse);

// Delete a course
router.delete('/:id', authenticate, courseController.deleteCourse);

module.exports = router;