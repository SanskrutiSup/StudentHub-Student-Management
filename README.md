
# StudentHub - Student Management System

A full-stack Student Management System built using the MERN stack (MongoDB, Express.js, React.js and Node.js).

StudentHub helps manage student records through a simple dashboard. Users can add, view, update, delete, search and filter student information.

## Features

- Dashboard displaying student statistics.
- Add new student records.
- View all registered students.
- Edit existing student information.
- Delete student records.
- Search students by name.
- Filter students by course.
- Store student information in MongoDB.
- Form validation and error handling.
- Responsive user interface.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- Mongoose
- REST API

### Database
- MongoDB Atlas

### Development Tools
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension (setup attempted; CLI installation issue to be resolved)

## Project Architecture

The application follows a client-server architecture.

```text
StudentManagement/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── models/
│   │   └── Student.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── .gitignore
```

## Application Workflow

1. The user interacts with the React frontend.
2. React sends HTTP requests to the Express REST API.
3. Express processes the requests.
4. Mongoose communicates with MongoDB.
5. MongoDB stores and retrieves student records.
6. The backend sends responses to the frontend.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
cd StudentManagement
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the server folder.

Add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 4. Start the Backend

```bash
npm run dev
```

The backend will run at:

http://localhost:5000

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieve all students |
| POST | /api/students | Add a student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Testing

The following workflows were tested manually:

- Adding student records.
- Retrieving records from MongoDB.
- Editing student information.
- Deleting student records.
- Searching by student name.
- Filtering by course.
- Refreshing the application to verify persistent storage.

## Known Limitations

- The application does not currently include user authentication.
- The dashboard's active student count currently reflects the total registered student count.
- The application is configured for local development.

## Screenshots

## Screenshots

### Dashboard
![StudentHub Dashboard](screenshots/dashboard.png)

### Student Records
![Student Records](screenshots/student-records.png)

## AI Development Experience
## AI Tool Usage – Code0

Code0 was installed as a Visual Studio Code extension and signed in successfully. However, its required GitHub Copilot CLI dependency could not be configured because the CLI download encountered a network connection error.

As a result, Code0-assisted development activities could not be completed during this project.

The application was developed and tested independently. All major features, including student creation, editing, deletion, search, filtering, and MongoDB persistence, were manually verified.

No Code0-assisted activities are claimed because the tool was not operational.

## Future Improvements

- User authentication and authorization.
- Student profile management.
- Export student records.
- Dashboard analytics and reports.

## Author

Sanskruti Supekar

GitHub: YOUR_GITHUB_PROFILE_LINK
