# final-project Documentation

## Project structure, initialization, and dependencies 

The project will be split into 2 main folders, frontend and backend, both in one repository. 

Frontend dependencies:

- vite and react
```npm create vite@latest . -- --template react```

- react router
```npm install react-router-dom```

Backend dependencies:

```npm install express cors dotenv```

```npm install jsonwebtoken bcryptjs```

Required environmental variables:
1. backend/.env.example
SUPABASE_URL=
SUPABASE_SECRET_KEY=
JWT_SECRET=

2. frontend/.env.example
VITE_API_URL=

## Implementation decisions

After the planning was complete, it was decided to add additional features to implement authentication and authorization.

1. New user: Departments
Departments in the University of Rio Grande that can create, edit, and delete events. 

User story: As a Department representative, I want to be able to create, edit, and delete events so that the students of the University of Rio Grande can stay informed about the events of my department.

2. Additional routes
- Department login page

    localhost:5173/home/login

Departments will be able to sign in with username and password. For now, these will be predetermined and a stretch goal can be allowing an Departments to change their passwords.

- Department page (exactly like the normal homepage with the addition of the create event, edit event, and delete events button)

    localhost:5173/home/department

In this page, the events list, date selector, and filter functionality will be exactly like the students home page. The create event button will bring a pop up allowing for an event to be added. The edit button will bring a pop up with a list of the events tied to that department, for the department to click on the event they want to edit and be able to edit it. The delete event button will bring a pop up with a list of the events tied to that department for in addition to a trash icon on the event card for the department to delete an event.

Then finally, there will be a button for logging out.

3. Additions to Database 

| Table                 | Events      |
| :---                  |    :---:    |
| Primary Key           | EventID     |
| Foreign Key           | DepartmentID |
| Foreing Key           | CategoryID  |
| Text Field            | Name        |
| Date Field            | Date        |
| Time Field            | Time        |
| Short text Field      | Location    |


| Table                 | Department         |
| :---                  |    :---:           |
| Primary Key           | DepartmentID       |
| Short text            | Username           |
| Hash                  | PasswordHash       |

| Table                 | Categories         |
| :---                  |    :---:           |
| Primary Key           | CategoryID         |
| Foreign Key           | DepartmentID       |
| Short text            | Category Name      |

In implementation, I decided to go with POSTGREsql given that I need to upload our project to the cloud.

4. Additional API endpoints

Possible options:
- POST /api/auth/login
- POST /api/events
- PUT /api/events/:id
- DELETE /api/events/:id

## Development order
### Frontend
1. Build the student homepage components.
2. Builfing student homepage
3. Build the department login page.
4. Build the department dashboard using reusable components.
5. Implement React Router and connect the pages.
6. Add functionality.

### Backedn
1. Express server setup.
2. Supabase database setup.
3. Create the Events database table.
4. GET endpoint — retrieve events.
5. POST endpoint — create events.
6. PUT endpoint — edit events.
7. DELETE endpoint — delete events.
8. Connect React to the API.
9. Authentication and authorization.
10. Deployment.

## Currnt issues to be fixed 
**Month Navigation Date Overflow:**

The calendar's month navigation currently uses JavaScript's `Date.setMonth()` method. This method preserves the selected day of the month when navigating between months.

However, months have different numbers of days. When navigating from a date such as January 31 to February, the selected date may overflow into March because February does not have 31 days.

This issue has been identified but is not currently prioritized for the MVP.

**Filter Functionality – Current Limitations**

- Users can select only one event category at a time. Multiple category selections are not currently supported.
- The Athletics Department is currently the only department included in the MVP. Therefore, selecting "All Athletics Events" does not display a red "FILTER ON" indicator.
- When additional departments are introduced, selecting "All Athletics Events" will technically represent an active department filter, even though the current interface does not display the "FILTER ON" indicator for this selection.