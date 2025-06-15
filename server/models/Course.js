const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  category: String,
  lessons: [
    {
      title: String,
      content: String,
      materials: [String]
    }
  ],
  enrolledStudents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  createdAt: Date,
  updatedAt: Date
}, { timestamps: true });

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;