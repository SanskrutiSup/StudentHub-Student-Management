
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const Student = require('./models/Student')

const app = express()

app.use(cors())
app.use(express.json())

// Test route
app.get('/', (req, res) => {
  res.send('Student Management API is running!')
})

// Get all students
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find()
    res.json(students)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add a student
app.post('/api/students', async (req, res) => {
  try {
    const student = new Student(req.body)
    const savedStudent = await student.save()
    res.status(201).json(savedStudent)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Update a student
app.put('/api/students/:id', async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!updatedStudent) {
      return res.status(404).json({ message: 'Student not found' })
    }

    res.json(updatedStudent)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Delete a student
app.delete('/api/students/:id', async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id)

    if (!deletedStudent) {
      return res.status(404).json({ message: 'Student not found' })
    }

    res.json({ message: 'Student deleted successfully' })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully!')
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch(error => {
    console.error('MongoDB connection failed:', error.message)
  })
