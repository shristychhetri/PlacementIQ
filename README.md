# PlacementIQ – College Placement Management Portal

PlacementIQ is a full-stack web application designed to simplify and manage the college placement process. It provides separate interfaces for students and placement coordinators to manage placement opportunities, applications, mock interviews, and resume analysis.

The platform also integrates **Google Gemini AI** to analyze student resumes, evaluate skills, provide improvement suggestions, and recommend suitable entry-level job roles.

## Features

### Student Module
- Secure registration and login.
- View available companies and placement opportunities.
- Explore company and job details.
- Apply for placement opportunities.
- Track application status.
- View and manage profile information.
- View scheduled mock interviews.

### Placement Coordinator Module
- Secure coordinator login.
- View placement dashboard statistics.
- Add, edit, and delete company opportunities.
- View applicants for individual companies.
- Update application statuses.
- Schedule mock interviews.

### AI Resume Analyzer
- Upload resumes in PDF format (maximum 5 MB).
- Extract resume text using PDF parsing.
- Analyze resumes using Google Gemini AI.
- Generate an overall resume score.
- Identify technical skills and strengths.
- Highlight missing skills and improvement areas.
- Recommend suitable entry-level job roles.
- Save previous analyses in MySQL.
- View resume analysis history and detailed results.

### Authentication and Security
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Protected frontend routes.
- Resume file type and size validation.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Authentication | JWT, bcrypt |
| AI Integration | Google Gemini API |
| PDF Processing | pdf-parse |
| File Upload | Multer |
| API Communication | Axios |
| Routing | React Router |

## Project Structure

```text
PlacementIQ/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── ...
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

## Getting Started

### Prerequisites

- Node.js and npm
- MySQL Server
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/shristychhetri/PlacementIQ.git
cd PlacementIQ
```

### 2. Backend Setup

Install backend dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=placementiq
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder values with your local database credentials and Gemini API key.

### 3. Database Setup

Create the MySQL database:

```sql
CREATE DATABASE placementiq;
```

Create the required application tables using the project's database schema.

**Note:** A database schema or SQL initialization file is not currently included in this repository.

### 4. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

### 5. Run the Application

Start the backend from the project root:

```bash
npm run dev
```

Start the frontend from the `frontend` directory:

```bash
npm run dev
```

The application will be available at:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| DB_HOST | MySQL host |
| DB_USER | MySQL username |
| DB_PASSWORD | MySQL password |
| DB_NAME | Database name |
| GEMINI_API_KEY | Google Gemini API key |

**Security:** Never commit your `.env` file or expose your API keys publicly.

## Future Enhancements

- Email notifications for application updates.
- Advanced placement analytics and reporting.
- Automated placement eligibility checking.
- Deployment and cloud hosting.
- Improved resume evaluation and career recommendations.

## Author

**Shristy Chhetri**

GitHub: [@shristychhetri](https://github.com/shristychhetri)

---

*PlacementIQ – Making campus placements more organized and accessible.*