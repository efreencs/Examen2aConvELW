const mongoose = require('mongoose');

// Definir esquema de bug
const bugSchema = new mongoose.Schema({
  bug_description: {
    type: String,
    required: true,
    trim: true
  },
  reproduction_steps: {
    type: String,
    required: true,
    min: 1000,
    max: new Date().getFullYear()
  },
  severity: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  additionalComments:{
    type: [String],
    default:[]
  },
  status: {
    type: String,
    required: true,
    enum: ['Open', 'Work in progress', 'Solved'],
    default: 'Open'
  }
}, { timestamps: true });

// Crear model
const Bug = mongoose.model('Bug', bugSchema);

module.exports = Bug;
