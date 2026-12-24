\# PlacementIQ – College Placement Management Portal



PlacementIQ is a full-stack web application designed to simplify and manage the college placement process. It provides separate interfaces for students and placement coordinators to manage placement opportunities, applications, and mock interviews.



\## Features



\### Student

\- Secure registration and login.

\- View available companies and placement opportunities.

\- Explore company and job details.

\- Apply for placement opportunities.

\- Track application status.

\- View profile information.

\- View scheduled mock interviews.



\### Placement Coordinator

\- Secure coordinator login.

\- View placement dashboard statistics.

\- Add, edit, and delete company opportunities.

\- View applicants for individual companies.

\- Update application statuses.

\- Schedule mock interviews.



\### Authentication and Security

\- JWT-based authentication.

\- Password hashing using bcrypt.

\- Role-based access control.

\- Protected frontend routes.



\## Tech Stack



| Layer | Technologies |

|---|---|

| Frontend | React, Vite, JavaScript, CSS |

| Backend | Node.js, Express.js |

| Database | MySQL |

| Authentication | JWT, bcrypt |

| API Communication | Axios |

| Routing | React Router |



\## Project Structure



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

│   ├── utils/

│   ├── app.js

│   └── server.js

│

├── .env

├── .gitignore

├── package.json

└── package-lock.json

```



\## Getting Started



\### Prerequisites



\- Node.js and npm

\- MySQL Server

\- Git



\### 1. Clone the repository



```bash

git clone https://github.com/shristychhetri/PlacementIQ.git

cd PlacementIQ

```



\### 2. Backend setup



Install backend dependencies:



```bash

npm install

```



Create a `.env` file in the project root:



```env

PORT=5000

DB\_HOST=localhost

DB\_USER=your\_mysql\_username

DB\_PASSWORD=your\_mysql\_password

DB\_NAME=placementiq

```



Replace the example credentials with your local MySQL configuration.



\### 3. Database setup



Create a MySQL database:



```sql

CREATE DATABASE placementiq;

```



Create the required application tables using the project's database schema.



\*\*Note:\*\* A database schema or SQL initialization file is not currently included in this repository.



\### 4. Frontend setup



Open another terminal and navigate to the frontend directory:



```bash

cd frontend

npm install

```



\### 5. Run the application



Start the backend from the project root:



```bash

npm run dev

```



Start the frontend from the `frontend` directory:



```bash

npm run dev

```



The application will be available at:



\- Frontend: `http://localhost:5173`

\- Backend: `http://localhost:5000`



\## Environment Variables



| Variable | Description |

|---|---|

| PORT | Backend server port |

| DB\_HOST | MySQL host |

| DB\_USER | MySQL username |

| DB\_PASSWORD | MySQL password |

| DB\_NAME | Database name |



\## Future Enhancements



\- Email notifications for application updates.

\- Advanced placement analytics.

\- Resume upload and management.

\- Automated eligibility checking.

\- Application deployment.



\## Author



\*\*Shristy Chhetri\*\*



GitHub: \[@shristychhetri](https://github.com/shristychhetri)



\---



\*PlacementIQ – Making campus placements more organized and accessible.\*

