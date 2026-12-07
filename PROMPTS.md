AI Prompts – Employee Task Management System
Purpose: This document records the development prompts that can be used to describe and reproduce the Employee Task Management project.

Transparency note: These are reconstructed prompts based on the source code in this repository. The repository contains one Git commit (first commit) and does not contain an AI prompt history, so these should not be represented as the exact prompts originally entered during development.

1. Project summary
Build an Employee Task Management application called TaskFlow with separate Admin and Employee experiences.

The application uses:
- Frontend: React, Vite, React Router, Axios, Tailwind CSS and custom CSS.
- Backend: Node.js and Express.
- Database: MongoDB with Mongoose.
- Authentication: JWT and bcrypt.
- Icons: lucide-react.
Admins can view employees, create and assign tasks, review all tasks, change task details/status and delete tasks. Employees can view their own assigned tasks, see task statistics and update task status.
2. Main project creation prompt
Create a full-stack Employee Task Management System named TaskFlow.

Use React with Vite for the frontend and Node.js with Express for the backend. Use MongoDB and Mongoose for storing users and tasks. Use Axios for API requests, React Router for page navigation, JWT for authentication, and bcrypt for password hashing.

The application must have two roles: admin and employee.

Admin features:
- Admin dashboard with task statistics.
- View the list of registered employees.
- Create tasks and assign them to employees.
- View all tasks.
- Update task information and task status.
- Delete tasks.

Employee features:
- Employee dashboard with total, completed, pending and in-progress task counts.
- View only tasks assigned to the logged-in employee.
- Filter tasks by Pending, In Progress and Completed.
- Open a task details page.
- Update the status of an assigned task.

Create a clean, modern, responsive user interface. Organize the frontend into reusable components, pages, API service files and role-specific folders. Organize the backend into models, controllers, routes, middleware and database configuration.

Implement proper form validation, loading states, error messages, protected routes and role-based access control. Keep frontend API calls connected to the Express backend.
3. Backend development prompts
3.1 Set up the Express server and MongoDB connection
Set up the backend for the TaskFlow Employee Task Management System using Node.js and Express.

Create the server entry file, configure CORS and JSON request parsing, load environment variables with dotenv, and connect to MongoDB using Mongoose. Mount separate authentication routes under /api/auth and task routes under /api/tasks. Add a simple root route to verify that the backend is running.

Keep the database connection string and JWT secret in environment variables. Do not hardcode credentials.
3.2 Create the User model
Create a Mongoose User model with these fields:
- name: required string
- email: required unique string
- password: required string
- role: string restricted to admin or employee, defaulting to employee

Enable createdAt and updatedAt timestamps. Export the model for use in authentication and employee-management controllers.
3.3 Create the Task model
Create a Mongoose Task model for the task management application.

Include:
- title: required string
- description: required string
- priority: Low, Medium or High; default Medium
- status: Pending, In Progress or Completed; default Pending
- assignedTo: reference to a User document
- createdBy: reference to a User document

Enable timestamps and export the model.
3.4 Implement registration and login
Create authentication controller functions for employee registration and login.

For registration, accept name, email and password. Validate required fields, check whether the email is already registered, hash the password using bcrypt and create the user with the employee role by default. Return a suitable success or error response without exposing the hashed password.

For login, find the user by email, compare the submitted password with the stored bcrypt hash, and return a JWT token containing the user's ID and role. Set a token expiry and return the user's basic profile details with the token.

Use appropriate HTTP status codes and meaningful error messages.
3.5 Add JWT authentication middleware
Create Express authentication middleware that reads the Bearer token from the Authorization request header.

Verify the token using the JWT secret stored in environment variables. If the token is missing or invalid, return an unauthorized response. If valid, attach the decoded user information to req.user and continue to the next middleware/controller.
3.6 Implement task APIs and role permissions
Create task controller functions and Express routes for creating, reading, updating and deleting tasks, plus dashboard statistics.

Rules:
- Only admins can create and delete tasks.
- Admins can view all tasks.
- Employees can view only tasks assigned to their own user ID.
- Employees can update only the status of tasks assigned to them.
- Admins can update task title, description, priority, status and assigned employee.
- Validate task priority and status against the allowed values.
- Populate assigned employee and task creator details when retrieving tasks.
- Sort tasks by newest first.
- Return appropriate errors for missing tasks, invalid data and unauthorized actions.

Add an endpoint that returns total, completed, pending and in-progress task counts. For employees, calculate counts only for their assigned tasks.
4. Frontend development prompts
4.1 Set up React routing and protected pages
Create the React application routing using React Router.

Add routes for login and registration, admin dashboard, admin task list, create task, employee list, employee dashboard, employee task list and employee task details.

Create a reusable ProtectedRoute component. Check the token and user information stored in sessionStorage. Redirect unauthenticated users to the login page. Restrict admin routes to admin users and employee routes to employee users. If a logged-in user tries to open a route for another role, redirect them to their own dashboard.
4.2 Build registration and login pages
Create modern and responsive login and registration pages for TaskFlow using React.

The login form should accept email and password. The registration form should accept name, email and password. Add required-field validation, password length validation for registration, loading states and readable error messages.

Add a show/hide password control using lucide-react icons. Connect the forms to the authentication API service. After successful login, store the JWT and user profile in sessionStorage and redirect admins to /admin and employees to /employee. After successful registration, redirect the user to the login page.

Use a polished two-column authentication card with a branded visual panel and a clean form section. Include links between login and registration.
4.3 Create the API service layer
Create a reusable Axios service layer for the React frontend.

Create API functions for:
- Registering a user.
- Logging in.
- Fetching employees.
- Creating a task.
- Fetching tasks.
- Updating a task.
- Deleting a task.
- Fetching dashboard statistics.

Keep API request logic separate from page components. Use a shared Axios configuration and attach the stored JWT as a Bearer token to authenticated requests.
4.4 Build the Admin dashboard
Create an Admin Dashboard page for TaskFlow.

Show a welcome section and summary cards for task statistics such as total tasks, completed tasks, pending tasks and in-progress tasks. Add navigation links to manage tasks, create a task and view employees. Fetch dashboard data from the backend API and display loading and error states.

Use a clean responsive dashboard layout with consistent spacing, cards, typography and icons.
4.5 Build the employee management page
Create an Employees page for the admin area.

Fetch registered employees from the backend and display their names and email addresses in a responsive card/grid layout. Show a loading message while fetching and a useful empty state when there are no employees. Include navigation back to the admin dashboard.
4.6 Build the Create Task page
Create an Admin Create Task page.

The form should contain:
- Task title.
- Task description.
- Priority selection with Low, Medium and High options.
- Employee selection populated from the employees API.

Validate that the title, description and employee are provided. Show API errors in the page and a loading state while submitting. On successful task creation, navigate to the All Tasks page. Use the existing admin navigation and footer components and keep the page responsive.
4.7 Build the All Tasks page
Create an Admin All Tasks page that fetches and displays every task.

Display task title, description, assigned employee, priority and status. Add status controls for Pending, In Progress and Completed so an admin can update a task. Add a delete action for each task and a link to the Create Task page.

Include loading and empty states, refresh the task list after updates or deletion, and use a responsive table/card layout consistent with the rest of the application.
4.8 Build the Employee dashboard
Create an Employee Dashboard page for TaskFlow.

Read the logged-in user's profile from sessionStorage and show a personalized welcome message. Fetch dashboard statistics and the employee's tasks from the backend. Display total tasks, completed tasks, pending tasks and in-progress tasks in summary cards.

Calculate the task completion percentage from completed tasks divided by total tasks, safely handling the case where there are no tasks. Display a recent-task section and provide a link to the employee's task list. Include loading and error states and use a responsive dashboard design.
4.9 Build the employee task list
Create a My Tasks page for employees.

Fetch tasks for the logged-in employee. Add filter buttons for All, Pending, In Progress and Completed. Display each task in a card with its title, description, priority and current status.

Allow the employee to change the status using a select control with Pending, In Progress and Completed options. Send the update to the backend and refresh the displayed tasks. Add a link to open each task's details page. Include loading and empty states.
4.10 Build the task details page
Create an Employee Task Details page using the task ID from the route parameters.

Fetch the employee's tasks and find the task matching the route ID. Display the title, description, priority, assigned employee, creation date and current status. Allow the employee to update the task status only.

Handle loading, task-not-found and API error states. Add a link back to My Tasks and maintain the existing employee navigation and footer.
5. UI and styling prompts
5.1 Create consistent application styling
Improve the TaskFlow application styling to create a consistent, modern and professional interface.

Use a light background, indigo/blue accent colors, clear typography, rounded cards, subtle shadows, consistent form controls and readable status/priority badges. Make layouts responsive for desktop, tablet and mobile. Keep buttons, inputs, tables, cards and navigation visually consistent across admin and employee pages.
5.2 Improve navigation and reusable components
Create reusable navigation and footer components for the admin and employee sections.

Make navigation links clear and role-specific. Ensure the layout works on different screen sizes and that links navigate to the correct protected routes. Avoid duplicating the same navigation markup across pages.
6. Debugging and improvement prompts
The following are useful follow-up prompts for work based on the implemented features. They are suggested prompts, not a record of confirmed historical debugging requests.
6.1 Fix API authentication issues
Review the frontend Axios configuration and backend JWT middleware. Ensure that authenticated API requests include the token from sessionStorage in the Authorization header using the Bearer token format. Check that the frontend and backend use matching API paths and explain any authentication errors.
6.2 Fix role-based navigation
Review the ProtectedRoute component and login redirect logic. Ensure that users without a token are redirected to login, admins can access only admin routes, and employees can access only employee routes. Redirect users to the correct dashboard when they attempt to access a route for another role.
6.3 Improve form validation and error handling
Review the login, registration and create-task forms. Validate required fields before sending API requests, show useful backend error messages, prevent duplicate submissions while loading and keep the user on the form when a request fails.
6.4 Improve task status updates
Review task status updates for both admin and employee users. Ensure the frontend sends the task ID and selected status to the correct update endpoint, updates the UI after a successful response, and displays a useful error if the request fails. Preserve backend role restrictions so employees cannot edit task details other than status.
7. Final review prompt
Review the complete TaskFlow Employee Task Management System.

Check the React frontend, Express backend, MongoDB models, API routes, authentication middleware and role-based permissions. Verify that registration, login, task creation, task assignment, task listing, task status updates, task deletion and dashboard statistics work as intended.

Check frontend navigation, API integration, loading states, empty states, form validation, error handling and responsive styling. Identify bugs or missing functionality and suggest focused fixes without unnecessarily rewriting working parts of the project.
8. Feature checklist based on the repository
- [x] Employee registration and login.
- [x] Password hashing with bcrypt.
- [x] JWT-based authentication middleware.
- [x] Admin and employee roles.
- [x] Protected frontend routes.
- [x] Admin employee listing.
- [x] Admin task creation and employee assignment.
- [x] Admin task listing and deletion.
- [x] Task priority and status fields.
- [x] Employee-specific task listing.
- [x] Employee task status updates.
- [x] Employee task details page.
- [x] Dashboard task statistics.
- [x] React frontend connected to Express API services.
9. Important implementation notes
- The backend reads connectionString and JWT_SECRET from environment variables. Configure these in a local .env file; do not commit real secrets.
- The backend currently starts on port 3000.
- The frontend is a Vite application and uses npm run dev for local development.
- The repository source shows employee registration assigning the employee role by default. An admin account therefore needs to be provisioned through an appropriate secure process.
- This document describes prompts inferred from the implemented source code. It does not prove which AI tool was used or the exact wording, order or number of prompts used during the original development.