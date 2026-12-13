# Events At Rio

## 1. Project Overview

**Events At Rio** is a web application designed to help students at the University of Rio Grande stay informed about campus events in one centralized location.

The initial version focuses on athletics events. Students can browse events by date and filter them by athletic category. The Athletics Department can log in to manage events through a dedicated dashboard.

The application uses a React frontend, an Express backend, and a Supabase PostgreSQL database.

## 2. Features

### Student Features
- View scheduled athletics events.
- Navigate between calendar dates and months.
- Filter events by athletic category.
- View event information, including name, date, time, location, and category.
- Receive a message when no events match the selected date and category.

### Department Features
- Secure department login.
- Dedicated department dashboard.
- Create new athletics events.
- Edit existing events.
- Delete events.
- Filter events by category.
- Log out of the department account.

### Authentication and Authorization
- Department passwords are stored as bcrypt hashes.
- Successful login generates a JSON Web Token (JWT).
- JWT tokens are used to authenticate protected API requests.
- Creating, editing, and deleting events require authentication.
- Students can view events without logging in.

## 3. Technologies Used

### Frontend
- React
- JavaScript
- Vite
- React Router
- CSS

### Backend
- Node.js
- Express.js
- CORS
- dotenv
- JSON Web Token (jsonwebtoken)
- bcryptjs
- Supabase JavaScript Client

### Database
- Supabase
- PostgreSQL

### Development and Testing
- Visual Studio Code
- Git and GitHub
- Postman

## 4. Project Structure

The application is organized into two main folders within one repository.

```text
final-project/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── .env.example
│   ├── server.js
│   ├── supabaseClient.js
│   └── package.json
│
├── .gitignore
└── README.md
```

The frontend handles the user interface and communicates with the backend through HTTP requests.

The backend handles API requests, authentication, authorization, and communication with the database.

## 5. Database Structure

The application uses Supabase PostgreSQL for persistent data storage.

### Events Table

| Column | Description |
|---|---|
| id | Primary key |
| name | Event name |
| category | Athletics category |
| date | Event date |
| time | Event time |
| location | Event location |
| created_at | Record creation timestamp |

### Departments Table

| Column | Description |
|---|---|
| id | Primary key |
| name | Department name |
| username | Department login username |
| password_hash | Bcrypt password hash |
| created_at | Record creation timestamp |

### Athletics Categories

The initial application supports the following categories:

1. Men's Soccer
2. Men's Soccer JV
3. Women's Soccer
4. Women's Basketball
5. Women's Basketball JV
6. Men's Basketball
7. Men's Basketball JV
8. Softball
9. Baseball
10. Volleyball
11. Rugby
12. Football

Categories are currently stored directly in the Events table.

## 6. API Documentation

The Express backend runs locally on port 5000.

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks whether the backend is running. |

### Authentication

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/login` | Authenticates a department and returns a JWT. | Not required |

### Events

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/api/events` | Retrieves events. | Not required |
| POST | `/api/events` | Creates an event. | Required |
| PUT | `/api/events/:id` | Updates an existing event. | Required |
| DELETE | `/api/events/:id` | Deletes an existing event. | Required |

Protected endpoints require a valid JWT in the Authorization header:

```text
Authorization: Bearer YOUR_TOKEN
```

## 7. Authentication and Authorization

Department representatives authenticate through the department login page.

When valid credentials are submitted:

1. The backend retrieves the department account from Supabase.
2. bcrypt compares the submitted password against the stored password hash.
3. If authentication succeeds, the backend generates a JWT.
4. The frontend stores the token in sessionStorage.
5. Protected requests include the token in the Authorization header.
6. The backend verifies the token before allowing protected operations.

The department dashboard is also protected through a React route guard.

The backend performs the actual authorization checks, so hiding dashboard functionality in the frontend alone does not provide security.

## 8. Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/yaseenaskar-git/final-project.git
cd final-project
```

### Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### Configure Environment Variables

Create a `.env` file inside the backend folder using `.env.example` as a template.

Backend `.env`:

```env
SUPABASE_URL=
SUPABASE_SECRET_KEY=
JWT_SECRET=
```

Create another `.env` file inside the frontend folder.

Frontend `.env`:

```env
VITE_API_URL=http://localhost:5000
```

Replace the empty values with the appropriate configuration.

**Important:** Never commit actual `.env` files or secret keys to GitHub.

The `.env.example` files are templates and should not contain real credentials.

## 9. Running the Application

Both the frontend and backend must be running simultaneously.

### Start the Backend

From the backend folder:

```bash
npm run dev
```

The backend runs locally at:

```text
http://localhost:5000
```

### Start the Frontend

From the frontend folder:

```bash
npm run dev
```

The frontend runs locally at:

```text
http://localhost:5173
```

Open the frontend address in your browser to access the application.

## 10. Application Routes

The frontend uses React Router to navigate between pages.

| Route | Page | Access |
|---|---|---|
| `/` | Student Homepage | Public |
| `/login` | Department Login | Public |
| `/deptdashboard` | Department Dashboard | Protected |

Unauthenticated users attempting to access the department dashboard are redirected to the login page.

## 11. Future Improvements

Potential future improvements include:

- Support for additional university departments.
- Multiple category filtering.
- Search events by name or keywords.
- Department password management.
- Event notifications.
- Ticket purchasing.
- Additional event details.

These features are outside the scope of the initial MVP.

## 12. Project Goals

The primary goal of Events At Rio is to provide University of Rio Grande students with a centralized location for campus event information.

The project also demonstrates full-stack web development concepts, including:

- React components and state management.
- Frontend routing.
- HTTP requests and REST API endpoints.
- Express backend development.
- PostgreSQL database integration.
- Authentication and authorization.
- CRUD operations.
- Persistent data storage.
- Environment variable management.