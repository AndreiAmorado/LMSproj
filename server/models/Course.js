const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
	title:  {
	    type: String,
	    required: true
  	},
	description:  {
	    type: String,
	    unique: true,
    },
	instructor: {
		type: mongoose.Schema.Types.ObjectId,
		ref: 'User',
		required: true
	},
	category: {
	    type: String,
	    required: true
  	},
	lessons: [
	    {
	    title: String,
	    content: String,
	    materials: [String]
	    }
	],
	enrolledStudents: [{
		type: mongoose.Schema.Types.ObjectId,
		ref: 'user'
	}]
}
