// Import mongoose
const mongoose = require('mongoose');

// Define a User schema (structure of the data)
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true // field is required
  },
  email: {
    type: String,
    required: true,
    unique: true // must be unique
  },
  age: {
    type: Number
  }
});

// Export the model to use it in other files
module.exports = mongoose.model('User', userSchema);
