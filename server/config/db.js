const mongoose = require("mongoose");

module.exports.dbconnect = () => {
	mongoose.connect(process.env.MONGO_LINK)
	mongoose.connection.once('open', () => console.log('Connected to database.'))
}

