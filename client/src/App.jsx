
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/students'

function App() {
  const [students, setStudents] = useState([])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState('')
  const [phone, setPhone] = useState('')

  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [searchTerm, setSearchTerm] = useState('')
  const [courseFilter, setCourseFilter] = useState('All')

  // Fetch students from MongoDB
  const fetchStudents = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Unable to fetch students.')
      }

      const data = await response.json()
      setStudents(data)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  // Add student
  const addStudent = async (e) => {
    e.preventDefault()

    try {
      setError('')

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, course, phone })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to add student.')
      }

      resetForm()
      fetchStudents()
    } catch (err) {
      setError(err.message)
    }
  }

  // Delete student
  const deleteStudent = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return
    }

    try {
      setError('')

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete student.')
      }

      fetchStudents()
    } catch (err) {
      setError(err.message)
    }
  }

  // Load student details into form for editing
  const editStudent = (student) => {
    setName(student.name)
    setEmail(student.email)
    setCourse(student.course)
    setPhone(student.phone)
    setEditId(student._id)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  // Update student
  const updateStudent = async (e) => {
    e.preventDefault()

    try {
      setError('')

      const response = await fetch(`${API_URL}/${editId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, course, phone })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update student.')
      }

      resetForm()
      fetchStudents()
    } catch (err) {
      setError(err.message)
    }
  }

  // Reset form
  const resetForm = () => {
    setName('')
    setEmail('')
    setCourse('')
    setPhone('')
    setEditId(null)
  }

  // Search and course filtering
  const filteredStudents = students.filter((student) => {
    const matchesName = student.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCourse =
      courseFilter === 'All' || student.course === courseFilter

    return matchesName && matchesCourse
  })

  // Dashboard statistics
  const totalStudents = students.length

  const totalCourses = new Set(
    students.map((student) => student.course)
  ).size

  const activeStudents = students.length

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">StudentHub</h2>

        <nav>
          <a href="#dashboard" className="active">Dashboard</a>
          <a href="#student-form">Add Student</a>
          <a href="#student-list">Student Records</a>
        </nav>

        <div className="sidebar-footer">
          Student Management System
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to your Student Management System</p>
          </div>
        </header>

        {/* Error Message */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Dashboard Cards */}
        <section className="dashboard-cards" id="dashboard">

          <div className="stat-card">
            <div className="stat-icon">👨‍🎓</div>
            <h3>Total Students</h3>
            <h2>{totalStudents}</h2>
            <p>Registered students</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <h3>Total Courses</h3>
            <h2>{totalCourses}</h2>
            <p>Available courses</p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <h3>Active Students</h3>
            <h2>{activeStudents}</h2>
            <p>Currently registered</p>
          </div>

        </section>

        {/* Student Form */}
        <section className="content-card" id="student-form">

          <h2>{editId ? 'Update Student' : 'Add New Student'}</h2>

          <form
            onSubmit={editId ? updateStudent : addStudent}
            className="student-form"
          >

            <div className="form-group">
              <label>Student Name</label>
              <input
                type="text"
                placeholder="Enter student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Course</label>
              <input
                type="text"
                placeholder="Enter course name"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter 10-digit phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                pattern="[0-9]{10}"
                title="Enter a valid 10-digit phone number"
                required
              />
            </div>

            <div className="form-buttons">
              <button type="submit" className="primary-btn">
                {editId ? 'Update Student' : 'Add Student'}
              </button>

              {editId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>

          </form>
        </section>

        {/* Student Records */}
        <section className="content-card" id="student-list">

          <div className="section-heading">
            <div>
              <h2>Student Records</h2>
              <p>Manage all registered students</p>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="search-filter">

            <input
              type="text"
              placeholder="Search student by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
            >
              <option value="All">All Courses</option>

              {[...new Set(students.map((student) => student.course))]
                .map((courseName) => (
                  <option key={courseName} value={courseName}>
                    {courseName}
                  </option>
                ))}
            </select>

          </div>

          {loading ? (
            <p className="loading-message">Loading students...</p>
          ) : (
            <div className="table-container">

              <table>
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Email</th>
                    <th>Course</th>
                    <th>Phone</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student._id}>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>
                        <span className="course-badge">
                          {student.course}
                        </span>
                      </td>
                      <td>{student.phone}</td>
                      <td>
                        <div className="action-buttons">

                          <button
                            className="edit-btn"
                            onClick={() => editStudent(student)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => deleteStudent(student._id)}
                          >
                            Delete
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan="5" className="empty-message">
                        No matching student records found.
                      </td>
                    </tr>
                  )}

                </tbody>
              </table>

            </div>
          )}

        </section>

      </main>
    </div>
  )
}

export default App
