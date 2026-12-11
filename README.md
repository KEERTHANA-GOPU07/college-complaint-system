# College Complaint Management System

## 📌 Project Overview

The **College Complaint Management System** is a web-based application developed to help students submit complaints regarding various college-related issues and track their complaint status.

The system allows students to register complaints online and provides an admin dashboard to view, manage, resolve, and delete complaints efficiently.

## 🚀 Features

- **Home Page:** Provides an overview of the complaint management system.
- **Submit Complaint:** Students can submit complaints by entering their name, email, department, category, and complaint description.
- **Unique Complaint ID:** Generates a unique ID for every submitted complaint.
- **Track Complaint:** Students can track their complaint status using their complaint ID.
- **Admin Login:** Provides a separate login page for administrators.
- **Admin Dashboard:** Admin can view all submitted complaints.
- **Update Status:** Admin can mark complaints as Pending or Resolved.
- **Delete Complaint:** Admin can remove complaints from the system.
- **Database Storage:** Stores complaint information in MongoDB.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

## 📂 Project Structure

```text
college-complaint-system/
│
├── src/
│   ├── backend/
│   │   ├── models/
│   │   │   └── Complaint.js
│   │   ├── routes/
│   │   │   └── complaintRoutes.js
│   │   ├── server.js
│   │   └── package.json
│   │
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── SubmitComplaint.jsx
│   │   ├── TrackComplaint.jsx
│   │   ├── AdminLogin.jsx
│   │   ├── AdminPanel.jsx
│   │   └── ViewComplaints.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd college-complaint-system
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd src/backend
npm install
```

### 5. Start MongoDB

Make sure MongoDB is installed and running locally.

The project uses the following database:

```text
mongodb://127.0.0.1:27017/complaintsDB
```

### 6. Start the Backend Server

From the `src/backend` folder:

```bash
node server.js
```

Backend runs at:

```text
http://localhost:5000
```

### 7. Start the Frontend

Open another terminal and navigate to the project root folder.

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 🔐 Admin Login

The current project uses fixed admin credentials.

- **Username:** admin
- **Password:** admin123

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/complaints/add` | Submit a new complaint |
| GET | `/api/complaints` | Retrieve all complaints |
| PUT | `/api/complaints/:id` | Update complaint details/status |
| DELETE | `/api/complaints/:id` | Delete a complaint |

## 🎯 Project Objective

The main objective of this project is to simplify the college complaint-handling process by providing a centralized platform where students can submit complaints and administrators can manage and monitor their status.

## 🔮 Future Enhancements

- Email notifications for complaint updates.
- Secure admin authentication.
- Complaint priority management.
- Improved student privacy.
- Complaint analytics and reports.

## 👩‍💻 Developed By

**College Complaint Management System**

Developed as an academic web development project.
