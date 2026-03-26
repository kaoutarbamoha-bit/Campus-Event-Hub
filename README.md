
# Campus Event Hub
The Campus Event & Activity Hub is a database-driven web application designed to manage campus activities such as academic lectures, sports competitions, and arts events. The system provides a centralized platform where students can browse and register for events, and organizers can publish and manage event information.

This project demonstrates the practical application of database design, backend development, and frontend implementation, fulfilling the requirements of the Database Application Development course.

2. System Architecture

The system adopts a three-tier architecture:

Frontend: React + Vite + Bootstrap + Custom CSS theme

Backend: Node.js + Express (RESTful API)

Database: SQLite (relational database)

Data Flow:
User → Frontend → Backend API → SQLite Database → Backend → Frontend

3. Technology Stack
Frontend

React

Vite

Bootstrap

Custom CSS Theme System

Backend

Node.js

Express

RESTful API

CORS middleware

Database

SQLite

DB Browser for SQLite (data inspection)

Development Tools

Visual Studio Code

npm (Node Package Manager)

Browser Developer Tools

4. How to Run the Project
4.1 Requirements

Node.js (v16 or later)

npm

Modern web browser

Windows OS (recommended)

4.2 Run Backend

Open terminal in VS Code

Navigate to backend folder:

cd backend


Install dependencies:

npm install


Start backend server:

npm start


Backend will run at:

http://localhost:5000

4.3 Run Frontend

Open a new terminal in VS Code

Navigate to frontend folder:

cd frontend


Install dependencies:

npm install


Start frontend development server:

npm run dev


Frontend will run at:

http://localhost:5173

5. Demo Accounts

Use the following test accounts:

Student Account

Username: student1

Password: 123456

Organizer Account

Username: organizer1

Password: 123456

8. Database Inspection

To view database data:

Open DB Browser for SQLite

Click Open Database

Select file:

backend/db.sqlite


Use Browse Data and Execute SQL to inspect tables and records

6. Project Structure
CampusEventHub/
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── db.sqlite
│   └── package.json
├── frontend/
│   ├── src/
│   ├── dist/
│   ├── package.json
│   └── vite.config.js
└── README.md

7. Conclusion

This project successfully demonstrates a complete database application that integrates frontend, backend, and database technologies. It fulfills the learning objectives of the Database Application Development course and provides a solid foundation for further extension and improvement.

