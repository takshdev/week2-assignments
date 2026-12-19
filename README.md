# WeIntern ΓÇô Week 2 Assignments

This repository contains my Week 2 web development internship assignment work at **WeIntern Pvt. Ltd.**

The Week 2 assignment focuses on developing a responsive company website using HTML, CSS, JavaScript, and Bootstrap. It demonstrates multi-page website development, reusable components, responsive layouts, navigation, and frontend form validation. It also includes a full-stack Employee Management System built with React, Node.js, Express.js, and MongoDB.

## Repository Structure

```text
WeIntern-Week-2/
Γöé
Γö£ΓöÇΓöÇ screenshots/
Γöé   Γö£ΓöÇΓöÇ about-desktop.png
Γöé   Γö£ΓöÇΓöÇ about-mobile.png
Γöé   Γö£ΓöÇΓöÇ about-tablet.png
Γöé   Γö£ΓöÇΓöÇ contact-desktop.png
Γöé   Γö£ΓöÇΓöÇ contact-mobile.png
Γöé   Γö£ΓöÇΓöÇ contact-tablet.png
Γöé   Γö£ΓöÇΓöÇ home-desktop.png
Γöé   Γö£ΓöÇΓöÇ home-mobile.png
Γöé   Γö£ΓöÇΓöÇ home-tablet.png
Γöé   Γö£ΓöÇΓöÇ services-desktop.png
Γöé   Γö£ΓöÇΓöÇ services-mobile.png
Γöé   Γö£ΓöÇΓöÇ services-tablet.png
Γöé   Γöé
Γöé   Γö£ΓöÇΓöÇ 01_Dashboard.png
Γöé   Γö£ΓöÇΓöÇ 02_Employee List.png
Γöé   Γö£ΓöÇΓöÇ 03_Add Employee Form.png
Γöé   Γö£ΓöÇΓöÇ 04_Create Employee.png
Γöé   Γö£ΓöÇΓöÇ 05_Search Employee.png
Γöé   Γö£ΓöÇΓöÇ 06_Edit Employee.png
Γöé   Γö£ΓöÇΓöÇ 07_Updated Employee.png
Γöé   Γö£ΓöÇΓöÇ 08_Delete Confirmation.png
Γöé   ΓööΓöÇΓöÇ 09_Delete Employee.png
Γöé
Γö£ΓöÇΓöÇ Task-1-Company-Website/
Γöé   Γö£ΓöÇΓöÇ index.html
Γöé   Γö£ΓöÇΓöÇ about.html
Γöé   Γö£ΓöÇΓöÇ services.html
Γöé   Γö£ΓöÇΓöÇ contact.html
Γöé   Γöé
Γöé   Γö£ΓöÇΓöÇ assets/
Γöé   Γöé   Γö£ΓöÇΓöÇ css/
Γöé   Γöé   Γöé   Γö£ΓöÇΓöÇ bootstrap.min.css
Γöé   Γöé   Γöé   ΓööΓöÇΓöÇ style.css
Γöé   Γöé   Γöé
Γöé   Γöé   ΓööΓöÇΓöÇ js/
Γöé   Γöé       Γö£ΓöÇΓöÇ bootstrap.bundle.min.js
Γöé   Γöé       Γö£ΓöÇΓöÇ components.js
Γöé   Γöé       ΓööΓöÇΓöÇ script.js
Γöé   Γöé
Γöé   ΓööΓöÇΓöÇ components/
Γöé       Γö£ΓöÇΓöÇ navbar.html
Γöé       ΓööΓöÇΓöÇ footer.html
Γöé
Γö£ΓöÇΓöÇ Task-2-Employee-Management/
Γöé   Γö£ΓöÇΓöÇ frontend/
Γöé   Γöé   Γö£ΓöÇΓöÇ src/
Γöé   Γöé   Γö£ΓöÇΓöÇ public/
Γöé   Γöé   ΓööΓöÇΓöÇ package.json
Γöé   Γöé
Γöé   ΓööΓöÇΓöÇ backend/
Γöé       Γö£ΓöÇΓöÇ config/
Γöé       Γöé   ΓööΓöÇΓöÇ db.js
Γöé       Γö£ΓöÇΓöÇ controllers/
Γöé       Γöé   ΓööΓöÇΓöÇ employeeController.js
Γöé       Γö£ΓöÇΓöÇ models/
Γöé       Γöé   ΓööΓöÇΓöÇ Employee.js
Γöé       Γö£ΓöÇΓöÇ routes/
Γöé       Γöé   ΓööΓöÇΓöÇ employeeRoutes.js
Γöé       Γö£ΓöÇΓöÇ .env
Γöé       Γö£ΓöÇΓöÇ .gitignore
Γöé       Γö£ΓöÇΓöÇ package.json
Γöé       ΓööΓöÇΓöÇ server.js
Γöé
Γö£ΓöÇΓöÇ postman/
Γöé   ΓööΓöÇΓöÇ collections/
Γöé       ΓööΓöÇΓöÇ Employify_Employee_Management_API/
Γöé           Γö£ΓöÇΓöÇ Create Employee.request.yaml
Γöé           Γö£ΓöÇΓöÇ Get All Employees.request.yaml
Γöé           Γö£ΓöÇΓöÇ Get Employee By Id.request.yaml
Γöé           Γö£ΓöÇΓöÇ Update Employee.request.yaml
Γöé           ΓööΓöÇΓöÇ Delete Employee.request.yaml
Γöé
ΓööΓöÇΓöÇ README.md
```

## Task 1 ΓÇô Company Website

**Project Name: TechNova Solutions**

**Status: Completed and Deployed.**

TechNova Solutions is a modern and responsive company website designed to present company information, services, and contact details through a clean and user-friendly interface.

### Pages

- **Home (`index.html`)** ΓÇô Introduces the company and highlights its key information.
- **About (`about.html`)** ΓÇô Provides information about the company.
- **Services (`services.html`)** ΓÇô Displays the services offered by the company.
- **Contact (`contact.html`)** ΓÇô Provides contact information and a contact form.

### Technologies Used

- HTML5
- CSS3
- JavaScript
- Bootstrap (Local/Offline Files)
- Bootstrap Grid System
- Responsive Media Queries
- DOM Manipulation
- Fetch API

### Features

- Responsive multi-page company website.
- Shared navigation bar across all pages.
- Shared footer across all pages.
- Mobile-friendly navigation menu.
- Active navigation link indication.
- Light and dark theme toggle.
- Responsive hero and service sections.
- Reusable navbar and footer components.
- Contact form with client-side validation.
- Consistent branding and layout across pages.
- Locally stored Bootstrap CSS and JavaScript files for offline use.

**Note:** The contact form currently performs frontend validation. A backend service is required to receive and store submitted messages.

### Design Approach

The website follows a clean, modern, and user-friendly design approach.

- **Color Scheme:** A consistent purple-based color palette is used to create a recognizable brand identity.
- **Typography:** Clear and readable text styling helps visitors understand the content easily.
- **Layout:** Bootstrap's grid system and custom CSS are used to organize content into responsive sections.
- **Responsive Design:** Media queries help the website adapt to desktop, tablet, and mobile screen sizes.
- **Navigation:** A reusable navigation bar provides consistent navigation across all pages, with a mobile-friendly menu.
- **Reusable Components:** The navbar and footer are maintained as separate HTML components and loaded using JavaScript Fetch API.
- **Theme Options:** A light/dark theme toggle gives visitors a choice of viewing appearance.
- **User Experience:** Consistent spacing, page structure, and clear content sections help make the website easy to navigate.

### Project Folder

`Task-1-Company-Website/`

---

## Screenshots

Screenshots of the TechNova Solutions website are organized into Desktop, Tablet, and Mobile views.

**Local Screenshots Folder:** `E:\WeIntern-Week-2\screenshots`

### 1. Desktop View

**Home Page**

![Home Desktop](screenshots/home-desktop.png)

**About Page**

![About Desktop](screenshots/about-desktop.png)

**Services Page**

![Services Desktop](screenshots/services-desktop.png)

**Contact Page**

![Contact Desktop](screenshots/contact-desktop.png)

### 2. Tablet View

**Home Page**

![Home Tablet](screenshots/home-tablet.png)

**About Page**

![About Tablet](screenshots/about-tablet.png)

**Services Page**

![Services Tablet](screenshots/services-tablet.png)

**Contact Page**

![Contact Tablet](screenshots/contact-tablet.png)

### 3. Mobile View

**Home Page**

![Home Mobile](screenshots/home-mobile.png)

**About Page**

![About Mobile](screenshots/about-mobile.png)

**Services Page**

![Services Mobile](screenshots/services-mobile.png)

**Contact Page**

![Contact Mobile](screenshots/contact-mobile.png)

---

## Task 2 ΓÇô Employee Management System

**Project Name: Employify ΓÇô Employee Management System**

**Status: Developed**

Employify is a full-stack Employee Management System designed to manage employee information efficiently. It allows users to add, view, update, and delete employee records through a responsive interface.

### Technologies Used

- React.js
- Vite
- Tailwind CSS
- JavaScript
- Axios
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman

### Features

- Employee dashboard.
- View all employee records.
- Add new employees.
- Update employee details.
- Delete employee records.
- View individual employee details.
- Department management interface.
- Reports interface.
- REST API integration between frontend and backend.
- MongoDB database integration.
- API testing using Postman.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/:id` | Get employee by ID |
| POST | `/api/employees` | Create a new employee |
| PUT | `/api/employees/:id` | Update employee details |
| DELETE | `/api/employees/:id` | Delete an employee |

### Project Folder

`Task-2-Employee-Management/`

### Task 2 Screenshots

The Task 2 screenshots are saved directly in the main `screenshots` folder.

**Local Screenshots Folder:** `E:\\WeIntern-Week-2\\screenshots`

**1. Dashboard**

![Dashboard](screenshots/01_Dashboard.png)

**2. Employee List**

![Employee List](screenshots/02_Employee_List.png)

**3. Add Employee Form**

![Add Employee Form](screenshots/03_Add_Employee_Form.png)

**4. Create Employee**

![Create Employee](screenshots/04_Create_Employee.png)

**5. Search Employee**

![Search Employee](screenshots/05_Search_Employee.png)

**6. Edit Employee**

![Edit Employee](screenshots/06_Edit_Employee.png)

**7. Updated Employee**

![Updated Employee](screenshots/07_Updated_Employee.png)

**8. Delete Confirmation**

![Delete Confirmation](screenshots/08_Delete_Confirmation.png)

**9. Delete Employee**

![Delete Employee](screenshots/09_Delete_Employee.png)

## How to Run Locally

Follow these steps to run the project on your computer.

### Task 1 ΓÇô Company Website

**1. Clone the repository**

```bash
git clone https://github.com/takshdev/week2-assignments.git
```

**2.** Open the `week2-assignments` folder in Visual Studio Code.

**3.** Open the `Task-1-Company-Website` folder.

**4.** Use the VS Code **Live Server** extension.

**5.** Right-click on `index.html` and select **Open with Live Server**.

**6.** The website will open in your browser.

**Important:** Run the project through Live Server because the shared navbar and footer are loaded using JavaScript `fetch()`. Opening HTML files directly through `file://` may prevent these components from loading.

### Task 2 ΓÇô Employee Management System

**1.** Open the `Task-2-Employee-Management` folder in Visual Studio Code.

**2.** Open a terminal in the backend folder and install dependencies.

```bash
cd backend
npm install
```

**3.** Configure your backend `.env` file with your MongoDB connection string and port.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

**4.** Start the backend server.

```bash
npm run dev
```

**5.** Open another terminal in the frontend folder.

```bash
cd frontend
npm install
```

**6.** Start the frontend application.

```bash
npm run dev
```

**7.** Open the local URL displayed in the terminal to access the application.

**Important:** Keep your `.env` file and MongoDB credentials private. Do not upload sensitive credentials to GitHub.

---

## Deployment

### Task 1 ΓÇô TechNova Solutions

- **Live Website:** https://technova-innovation.netlify.app/
- **Project Folder:** `Task-1-Company-Website/`
- **Hosting Platform:** Netlify

### Task 2 ΓÇô Employify Employee Management System

- **Project Name:** Employify Employee Management System
- **Project Folder:** `Task-2-Employee-Management/`
- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Database:** MongoDB Atlas
- **API Testing:** Postman

### GitHub Repository

- **Repository:** https://github.com/takshdev/week2-assignments
- **GitHub Profile:** https://github.com/takshdev

---

## Author

**Taksh Renuka**

- **GitHub:** https://github.com/takshdev
- **MERN Stack Portfolio:** https://taksh-dev.vercel.app

---

## Internship Information

- **Organization:** WeIntern Pvt. Ltd.
- **Program:** Full Stack Web Developer Internship
- **Assignment:** Week 2 ΓÇô Task 1: Company Website and Task 2: Employee Management System
- **Internship Start Date:** 1 December 2026

---

This repository documents my practical learning, frontend and backend development skills, and project work during Week 2 of the WeIntern internship.

**Learn. Build. Experience. Grow.**


---

## Task 3 ΓÇô Authentication System

**Project Name: Employify ΓÇô Authentication System**

**Status: Implemented**

Task 3 adds user authentication to the Employify Employee Management System. Users can create an account, log in, access the protected dashboard, and log out.

### Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- JWT (JSON Web Token)
- bcrypt.js
- Axios

### Features

- User registration with email and username.
- User login and credential verification.
- Password hashing using bcrypt.
- JWT token generation and verification.
- Protected employee API routes.
- Session storage for the authentication token.
- Logout functionality.

### Authentication API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |
| GET | `/api/auth/profile` | Get the authenticated user's profile |

Employee endpoints are protected and require a valid Bearer token.

### Task 3 Screenshots

The Task 3 screenshots are stored in the repository's root `screenshots/` folder.

**1. Registration Page**

![Task 3 Registration](screenshots/task3-registration.png)

**2. Login Page**

![Task 3 Login](screenshots/task3-login.png)

**3. Authenticated Dashboard**

![Task 3 Dashboard](screenshots/task3-dashboard.png)

**4. Logout**

![Task 3 Logout](screenshots/task3-logout.png)


