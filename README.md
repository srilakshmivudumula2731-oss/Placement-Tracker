# Campus Placement Tracker (PlaceTrack)

A full-stack **MERN (MongoDB, Express.js, React.js, Node.js)** web application designed to help college students track their campus placement applications, company details, assessment and interview schedules, compensation packages, and selection status in one clean SaaS-style dashboard.

---

## Table of Contents

1. [Project Description](#project-description)
2. [Problem Statement](#problem-statement)
3. [Features](#features)
4. [Technologies Used](#technologies-used)
5. [Architecture & Project Structure](#architecture--project-structure)
6. [Installation Steps](#installation-steps)
7. [Environment Configuration](#environment-configuration)
8. [How to Run Frontend and Backend](#how-to-run-frontend-and-backend)
9. [API Endpoints](#api-endpoints)
10. [Testing Instructions](#testing-instructions)
11. [Screenshots](#screenshots)
12. [Known Limitations](#known-limitations)

---

## Project Description

During campus placement seasons, final-year and pre-final-year students simultaneously apply to dozens of companies across multiple job types (Full-Time, Internship, PPO). Each company has different assessment dates, interview rounds, compensation packages (LPA), and preparation notes.

**Campus Placement Tracker** centralizes this workflow into a responsive web application backed by **MongoDB** and **Express.js**, providing real-time analytics, stage-by-stage pipeline tracking, search and filtering, and full CRUD management.

---

## Problem Statement

Students commonly rely on scattered spreadsheets, sticky notes, or browser bookmarks to track placement drives. This leads to:

- Missed online assessment (OA) or interview dates.
- Confusion over which round a company is currently in (`Applied`, `Aptitude Cleared`, `Technical Round`, `HR Round`, `Selected`, or `Rejected`).
- Difficulty calculating overall progress, selection rates, and package statistics.
- No structured place to store company-specific preparation notes and feedback.

This project solves those problems with a dedicated, persistent, database-driven placement dashboard.

---

## Features

### Dashboard & Analytics
- **Summary Metric Cards:** Total applications (with unique company count), Applied companies, Technical rounds, Selected companies (with selection rate), and Rejected applications.
- **Application Statistics:** Stage-by-stage progress bars across all 6 placement statuses, average package (LPA), highest package (LPA), and active pipeline count.
- **Upcoming Schedule Widget:** Chronological list of upcoming Online Assessments and Interviews.
- **Recent Applications:** Quick-access table of the latest company submissions.

### Application Management (Full CRUD)
- **Add Application:** Modal form capturing Company Name, Job Role, Application Date, Job Type, Package (LPA), Assessment Date, Interview Date, Application Status, and Notes.
- **Table & Card Views:** Switch seamlessly between a structured SaaS data table and a responsive card grid layout.
- **Search & Filter:** Real-time debounced search by company name or job role, status filter chips, job type filter, and multi-criteria sorting (newest, oldest, highest/lowest package, alphabetical).
- **Edit & Quick Details:** View complete application details and update round progress or notes anytime.
- **Delete with Confirmation:** Accessible confirmation dialog before permanently removing a record from MongoDB.
- **UX Polish:** Loading skeletons, helpful empty states, toast notifications for success/error feedback, and API connection status indicator.

---

## Technologies Used

### Frontend
- **React.js (v18)** with Vite
- **Axios** for REST API communication and normalized error handling
- **Lucide React** for crisp UI icons
- **CSS3** (custom responsive SaaS design system with CSS variables, Flexbox, and Grid)

### Backend
- **Node.js** runtime environment
- **Express.js** REST API framework
- **Mongoose** ODM for schema modeling, validation, and MongoDB persistence
- **CORS** and **dotenv** for cross-origin security and environment configuration

### Database & Testing
- **MongoDB** (local MongoDB Community Server or MongoDB Atlas)
- **Node Test Runner (`node --test`)**, **Supertest**, and **MongoDB Memory Server** for automated API & persistence testing

---

## Architecture & Project Structure

The application follows a decoupled **Client–Server (MERN)** architecture:

```text
React Frontend (Vite :5173)
        │
        │  Axios HTTP Requests (/api/applications, /api/health)
        ▼
Express.js REST API (:5000)
  ├── Validation Middleware (validateApplicationInput, validateObjectId)
  ├── Route Handlers (applicationRoutes.js)
  ├── Controllers (applicationController.js)
  ├── Error Handling Middleware (notFound, errorHandler)
  └── Mongoose ODM (Application Model)
        │
        ▼
MongoDB Database (campus_placement_tracker)
```

### Folder Layout

```text
Campus Placement Tracker/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplicationCards.jsx       # Card layout view for applications
│   │   │   ├── ApplicationDetailModal.jsx # Full read-only detail modal
│   │   │   ├── ApplicationModal.jsx       # Add/Edit form modal with validation
│   │   │   ├── ApplicationsToolbar.jsx    # Search, status chips, sort, view toggle
│   │   │   ├── ApplicationTable.jsx       # Responsive data table
│   │   │   ├── ConfirmDeleteModal.jsx     # Confirmation dialog for deletion
│   │   │   ├── EmptyState.jsx             # Empty / no-filter-match state
│   │   │   ├── LoadingState.jsx           # Loading skeletons
│   │   │   ├── PipelineStats.jsx          # Stage breakdown & package KPIs
│   │   │   ├── Sidebar.jsx                # Responsive sidebar navigation
│   │   │   ├── StatsCards.jsx             # Top 5 dashboard metric cards
│   │   │   ├── ToastContainer.jsx         # Success & error toast notifications
│   │   │   ├── TopHeader.jsx              # Sticky page header & primary CTA
│   │   │   └── UpcomingRounds.jsx         # Upcoming OA & interview list
│   │   ├── pages/
│   │   │   ├── ApplicationsPage.jsx       # Full application management page
│   │   │   ├── DashboardPage.jsx          # Overview analytics & recent apps
│   │   │   └── SchedulePage.jsx           # Upcoming & past rounds timeline
│   │   ├── services/
│   │   │   └── api.js                     # Axios client & API functions
│   │   ├── utils/
│   │   │   ├── constants.js               # Statuses, job types, sort options
│   │   │   └── formatters.js              # Date, LPA, initials, form validation
│   │   ├── App.jsx                        # Main application state & layout
│   │   ├── index.css                      # Responsive SaaS stylesheet
│   │   └── main.jsx                       # React entry point
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js                     # Vite config with /api proxy to :5000
├── server/
│   ├── config/
│   │   └── db.js                          # Mongoose MongoDB connection helper
│   ├── controllers/
│   │   └── applicationController.js       # CRUD + MongoDB aggregation stats
│   ├── middleware/
│   │   ├── errorHandler.js                # 404 and centralized error handler
│   │   └── validateApplication.js         # ObjectId & payload validation
│   ├── models/
│   │   └── Application.js                 # Mongoose schema & enum constants
│   ├── routes/
│   │   └── applicationRoutes.js           # Express router for /api/applications
│   ├── tests/
│   │   └── applications.test.js           # Automated API & CRUD integration tests
│   ├── .env.example
│   ├── package.json
│   └── server.js                          # Express app setup & server entry point
├── .gitignore
└── README.md
```

---

## Installation Steps

### Prerequisites
- **Node.js** (v18 or higher recommended) and **npm**
- **MongoDB** (either [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally on port `27017`, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster URI)

### 1. Clone or Open the Repository
```bash
cd "Campus Placement Tracker"
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../client
npm install
```

---

## Environment Configuration

### Backend (`server/.env`)
Copy `server/.env.example` to `server/.env` and update values as needed:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/campus_placement_tracker
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

- If using **MongoDB Atlas**, replace `MONGODB_URI` with your Atlas connection string (e.g., `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/campus_placement_tracker`).

### Frontend (`client/.env`, optional)
By default, Vite proxies `/api` requests to `http://localhost:5000` (configured in `client/vite.config.js`). If deploying separately, create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## How to Run Frontend and Backend

### 1. Ensure MongoDB is Running
If using local MongoDB on Windows/macOS/Linux, start the `mongod` service before starting the backend.

### 2. Start the Backend Server
```bash
cd server
npm run dev
```
The Express server starts at `http://localhost:5000`. You should see:
```text
MongoDB connected: 127.0.0.1 (campus_placement_tracker)
Server running on http://localhost:5000
```

### 3. Start the Frontend Development Server
Open a second terminal:
```bash
cd client
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Check API & MongoDB connection state | `200` |
| `POST` | `/applications` | Create a new placement application | `201`, `400` |
| `GET` | `/applications` | Retrieve all applications (supports `search`, `status`, `jobType`, `sortBy`, `order`) | `200` |
| `GET` | `/applications/stats` | Retrieve aggregated dashboard statistics & breakdown | `200` |
| `GET` | `/applications/:id` | Retrieve a single application by MongoDB ID | `200`, `400`, `404` |
| `PUT` | `/applications/:id` | Update an existing application by ID | `200`, `400`, `404` |
| `DELETE` | `/applications/:id` | Delete an application by ID | `200`, `400`, `404` |

### Sample `POST /api/applications` Request Body
```json
{
  "companyName": "Atlassian",
  "jobRole": "Software Engineer",
  "applicationDate": "2026-09-10",
  "jobType": "Full-Time",
  "packageLPA": 28.5,
  "assessmentDate": "2026-09-15",
  "interviewDate": "2026-09-22",
  "status": "Technical Round",
  "notes": "Cleared HackerRank OA; preparing system design and DSA."
}
```

### Allowed Enum Values
- **`status`**: `Applied`, `Aptitude Cleared`, `Technical Round`, `HR Round`, `Selected`, `Rejected`
- **`jobType`**: `Full-Time`, `Internship`, `PPO`, `Internship + Full-Time`, `Contract`

---

## Testing Instructions

### Automated Backend Integration Tests
The backend includes an automated test suite (`server/tests/applications.test.js`) using **Node's built-in test runner**, **Supertest**, and an in-memory **MongoDB** instance (`mongodb-memory-server`) so you can verify all CRUD operations, validation rules, search, filters, and statistics without altering your live database:

```bash
cd server
npm test
```

### Frontend Production Build Check
Verify the React bundle compiles without errors:

```bash
cd client
npm run build
```

### Manual End-to-End Verification Checklist
1. **Create:** Click **Add Application**, submit an empty form to verify validation messages, then fill valid details and save.
2. **Persistence:** Refresh the browser page and verify the record remains loaded from MongoDB.
3. **Search & Filter:** Search by company name, click status filter chips (`Technical Round`, `Selected`, etc.), and switch between **Table** and **Card** views.
4. **Update:** Click **Edit**, change status to `Selected`, update interview date/notes, and verify dashboard statistics update immediately.
5. **Delete:** Click **Delete**, confirm in the dialog, and verify the record is removed.
6. **API Failure Handling:** Stop the backend server temporarily and click **Refresh** to verify the error banner and toast notification appear cleanly without crashing the UI.

---

## Screenshots

> Add screenshots of your running application to a `docs/screenshots/` folder after launching locally:
>
> - **Dashboard Overview:** '<img width="1920" height="1080" alt="Screenshot (3)" src="https://github.com/user-attachments/assets/07b4d560-14ba-4113-8553-39a0a1314297" />'

> - **Applications Table & Card Views:** `<img width="1920" height="1080" alt="Screenshot (10)" src="https://github.com/user-attachments/assets/cfb5e676-3eb5-4899-857c-8b4b15171cee" />'

> - **Add / Edit Application Modal:** `<img width="1920" height="1080" alt="Screenshot (11)" src="https://github.com/user-attachments/assets/9c7db721-f3c4-42e7-9b70-1e783e5ba566" />'
> - **Add /  Application Modal:**'<img width="1920" height="1080" alt="Screenshot (4)" src="https://github.com/user-attachments/assets/6282c098-306f-4dd0-9394-77558ce9bfe2" />'

## Demonstration
[watch demo video]
(Screen Recording 2026-12-18 173832.mp4)
---

## Known Limitations

- **Single-User Workspace:** Designed as a personal student placement tracker without user authentication/JWT login; adding multi-user authentication is a straightforward future extension.
- **No Email/Push Reminders:** Upcoming assessment and interview dates are highlighted in the dashboard and schedule views, but automated email or browser push reminders are not yet implemented.
- **Manual Data Entry:** Applications are entered manually rather than scraped automatically from college placement portals.
