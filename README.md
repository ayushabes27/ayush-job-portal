# JobPortal — Full Stack MERN Job Portal

A full-stack recruitment and career management web application built with the **MERN Stack** (**MongoDB, Express.js, React.js, Node.js**) and a modern, responsive enterprise UI powered exclusively by **Ant Design (`antd`)**.

> **University Project Presentation**  
> **Submitted by:** Ayush  
> **Tech Stack:** MongoDB · Express.js · React.js · Node.js · Ant Design

---

## Project Overview

JobPortal bridges the gap between **Job Seekers** and **Employers** through role-based authentication, structured job discovery, and streamlined application tracking. The frontend is built entirely with **Ant Design** components (`Layout`, `ConfigProvider`, `Table`, `Form`, `Card`, `Drawer`, `Statistic`, `Tag`, `Segmented`, `Select`, `DatePicker`, etc.) to ensure accessibility, consistency, and responsiveness across desktop and mobile devices.

---

## Key Features

### For Job Seekers
- **Browse & Filter Jobs:** Search by title, skills, or company, and filter by location, job type, category, and experience level.
- **Job Details & One-Click Apply:** View complete job descriptions, salary range, required skills, and company overview, and submit applications with a cover letter.
- **Application Dashboard:** Track real-time application statuses (`Pending`, `Reviewed`, `Shortlisted`, `Rejected`, `Hired`) with summary statistics.
- **Profile Management:** Maintain personal details, education, experience, and technical skills.

### For Employers
- **Post Job Listings:** Create detailed job postings with salary range, required skills, deadlines, and role descriptions.
- **Employer Dashboard:** Monitor total jobs posted, active listings, and total applicants at a glance.
- **Applicant Management:** Review candidate profiles, skills, and cover letters in a slide-over drawer, and update application statuses in real time.
- **Company Profile:** Manage company name, website, and description.

### Security & Architecture
- **JWT & Google OAuth 2.0 Authentication:** Stateless JWT authentication with `bcryptjs` password hashing, plus **Google Sign-In / Sign-Up** for both **Job Seekers** and **Employers** (`@react-oauth/google` + `/api/auth/google` + interactive demo Google account picker when `REACT_APP_GOOGLE_CLIENT_ID` is not set).
- **Role-Based Access Control (RBAC):** Protected frontend routes and backend middleware separating `jobseeker` and `employer` capabilities.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend Framework** | React.js 18, React Router v6 |
| **UI Component Library** | Ant Design (`antd`) & `@ant-design/icons` |
| **HTTP Client** | Axios |
| **Backend Runtime** | Node.js, Express.js |
| **Database** | Supabase PostgreSQL (`portal_users`, `jobs`, `applications`) & MongoDB Atlas (Mongoose) |
| **Authentication** | JSON Web Tokens (JWT) & `bcryptjs` |

---

## Project Structure

```text
job-portal/
├── backend/
│   ├── middleware/
│   │   └── auth.js             # JWT verification & role authorization
│   ├── models/
│   │   ├── User.js             # User schema (Job Seeker & Employer)
│   │   ├── Job.js              # Job listing schema
│   │   └── Application.js      # Job application schema
│   ├── routes/
│   │   ├── auth.js             # Register, login, current user routes
│   │   ├── jobs.js             # CRUD & filtered job search routes
│   │   ├── applications.js     # Apply & status management routes
│   │   └── users.js            # Profile update routes
│   ├── package.json
│   └── server.js               # Express server entry point
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── common/
│   │   │       └── Navbar.js   # Ant Design responsive header & drawer
│   │   ├── context/
│   │   │   └── AuthContext.js  # Global authentication state
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Jobs.js
│   │   │   ├── JobDetail.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── JobSeekerDashboard.js
│   │   │   ├── EmployerDashboard.js
│   │   │   ├── PostJob.js
│   │   │   └── Profile.js
│   │   ├── App.js              # Ant Design ConfigProvider, Layout & Routing
│   │   └── index.js
│   └── package.json
└── README.md
```

---

## API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register a new Job Seeker or Employer |
| `POST` | `/api/auth/login` | Authenticate user and return JWT |
| `POST` | `/api/auth/google` | Sign in or register via Google OAuth (Job Seeker / Employer) |
| `GET` | `/api/auth/me` | Fetch currently authenticated user |

### Jobs (`/api/jobs`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/jobs` | Get all jobs with query filters |
| `GET` | `/api/jobs/:id` | Get single job details |
| `GET` | `/api/jobs/employer/myjobs` | Get jobs posted by logged-in employer |
| `POST` | `/api/jobs` | Create a new job listing (Employer) |
| `PUT` | `/api/jobs/:id` | Update a job listing (Employer) |
| `DELETE` | `/api/jobs/:id` | Delete a job listing (Employer) |

### Applications (`/api/applications`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/applications/:jobId` | Apply to a job (Job Seeker) |
| `GET` | `/api/applications/my/applications` | Get logged-in seeker's applications |
| `GET` | `/api/applications/job/:jobId` | Get applicants for a job (Employer) |
| `PUT` | `/api/applications/:id/status` | Update application status (Employer) |

### Users (`/api/users`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `PUT` | `/api/users/profile` | Update user or company profile |

---

## Setup & Installation

### Prerequisites
- **Node.js** (v16 or higher)
- **npm**
- **MongoDB** (local instance or MongoDB Atlas URI)

### 1. Clone the Repository
```bash
git clone https://github.com/ayushabes27/ayush-job-portal.git
cd ayush-job-portal
```

### 2. Configure & Start Backend
```bash
cd backend
npm install
```
Create a `.env` file in `backend/` with:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```
Start the backend server:
```bash
npm run dev
```

### 3. Start Frontend
```bash
cd ../frontend
npm install
npm start
```
*(Optional)* To enable live Google OAuth 2.0 popup in production or local dev, add `REACT_APP_GOOGLE_CLIENT_ID=your_google_oauth_client_id` to `frontend/.env` (or Vercel Environment Variables). Without it, the app automatically provides an interactive Google Account Picker for demo/presentation use.

### 4. Access the Application
- **Frontend:** `http://localhost:3000`
- **Backend API:** `http://localhost:5000`

---

## Sample Demo Credentials

- **Job Seeker:** `ayush.seeker@demo.com` / `demo123`
- **Employer:** `ayush.employer@demo.com` / `demo123`

*(Register these accounts in the app or seed them in MongoDB for live demonstration.)*

---

## Future Enhancements
- Resume PDF upload and preview
- Email notifications for application status updates
- Saved/bookmarked jobs for Job Seekers
- Pagination and sorting on job search results

---

## Author
**Ayush** — University Full-Stack Web Development Project  
Repository: [ayushabes27/ayush-job-portal](https://github.com/ayushabes27/ayush-job-portal)  
License: MIT
