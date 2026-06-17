const mongoose = require('mongoose')

// Define Item schema
const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a name'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters']
    }
  },
  {
    timestamps: true // Automatically adds createdAt and updatedAt
  }
)

// Create and export Item model
module.exports = mongoose.model('Item', itemSchema)
