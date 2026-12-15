# WeIntern – Week 2 Assignments

This repository contains my Week 2 web development internship assignment work at **WeIntern Pvt. Ltd.**

The Week 2 assignment focuses on developing a responsive company website using HTML, CSS, JavaScript, and Bootstrap. It demonstrates multi-page website development, reusable components, responsive layouts, navigation, and frontend form validation. It also includes a full-stack Employee Management System built with React, Node.js, Express.js, and MongoDB.

## Repository Structure

```text
WeIntern-Week-2/
│
├── screenshots/
│   ├── about-desktop.png
│   ├── about-mobile.png
│   ├── about-tablet.png
│   ├── contact-desktop.png
│   ├── contact-mobile.png
│   ├── contact-tablet.png
│   ├── home-desktop.png
│   ├── home-mobile.png
│   ├── home-tablet.png
│   ├── services-desktop.png
│   ├── services-mobile.png
│   ├── services-tablet.png
│   │
│   └── task-2/
│       ├── dashboard.png
│       ├── employee-list.png
│       ├── add-employee.png
│       ├── edit-employee.png
│       ├── employee-details.png
│       ├── delete-employee.png
│       ├── departments.png
│       ├── reports.png
│       ├── postman-get.png
│       ├── postman-post.png
│       ├── postman-put.png
│       ├── postman-delete.png
│       └── mongodb-database.png
│
├── Task-1-Company-Website/
│   ├── index.html
│   ├── about.html
│   ├── services.html
│   ├── contact.html
│   │
│   ├── assets/
│   │   ├── css/
│   │   │   ├── bootstrap.min.css
│   │   │   └── style.css
│   │   │
│   │   └── js/
│   │       ├── bootstrap.bundle.min.js
│   │       ├── components.js
│   │       └── script.js
│   │
│   └── components/
│       ├── navbar.html
│       └── footer.html
│
├── Task-2-Employee-Management/
│   ├── frontend/
│   │   ├── src/
│   │   ├── public/
│   │   └── package.json
│   │
│   └── backend/
│       ├── config/
│       │   └── db.js
│       ├── controllers/
│       │   └── employeeController.js
│       ├── models/
│       │   └── Employee.js
│       ├── routes/
│       │   └── employeeRoutes.js
│       ├── .env
│       ├── .gitignore
│       ├── package.json
│       └── server.js
│
├── postman/
│   └── collections/
│       └── Employify_Employee_Management_API/
│           ├── Create Employee.request.yaml
│           ├── Get All Employees.request.yaml
│           ├── Get Employee By Id.request.yaml
│           ├── Update Employee.request.yaml
│           └── Delete Employee.request.yaml
│
└── README.md
```

## Task 1 – Company Website

**Project Name: TechNova Solutions**

**Status: Completed and Deployed.**

TechNova Solutions is a modern and responsive company website designed to present company information, services, and contact details through a clean and user-friendly interface.

### Pages

- **Home (`index.html`)** – Introduces the company and highlights its key information.
- **About (`about.html`)** – Provides information about the company.
- **Services (`services.html`)** – Displays the services offered by the company.
- **Contact (`contact.html`)** – Provides contact information and a contact form.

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

## Task 2 – Employee Management System

**Project Name: Employify – Employee Management System**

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

The following screenshot paths are used for the Employee Management System. Add your actual screenshots to the `screenshots/task-2/` folder using these filenames.

**1. Employee Dashboard**

![Employee Dashboard](screenshots/task-2/dashboard.png)

**2. Employee List**

![Employee List](screenshots/task-2/employee-list.png)

**3. Add Employee**

![Add Employee](screenshots/task-2/add-employee.png)

**4. Edit Employee**

![Edit Employee](screenshots/task-2/edit-employee.png)

**5. Employee Details**

![Employee Details](screenshots/task-2/employee-details.png)

**6. Delete Employee**

![Delete Employee](screenshots/task-2/delete-employee.png)

**7. Departments**

![Departments](screenshots/task-2/departments.png)

**8. Reports**

![Reports](screenshots/task-2/reports.png)

**9. Postman API Testing**

**GET Request**

![Postman GET](screenshots/task-2/postman-get.png)

**POST Request**

![Postman POST](screenshots/task-2/postman-post.png)

**PUT Request**

![Postman PUT](screenshots/task-2/postman-put.png)

**DELETE Request**

![Postman DELETE](screenshots/task-2/postman-delete.png)

**10. MongoDB Database**

![MongoDB Database](screenshots/task-2/mongodb-database.png)

---

## How to Run Locally

Follow these steps to run the project on your computer.

### Task 1 – Company Website

**1. Clone the repository**

```bash
git clone https://github.com/Taksh1213/week2-assignments.git
```

**2.** Open the `week2-assignments` folder in Visual Studio Code.

**3.** Open the `Task-1-Company-Website` folder.

**4.** Use the VS Code **Live Server** extension.

**5.** Right-click on `index.html` and select **Open with Live Server**.

**6.** The website will open in your browser.

**Important:** Run the project through Live Server because the shared navbar and footer are loaded using JavaScript `fetch()`. Opening HTML files directly through `file://` may prevent these components from loading.

### Task 2 – Employee Management System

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

### Task 1 – TechNova Solutions

- **Live Website:** https://technova-innovation.netlify.app/
- **Project Folder:** `Task-1-Company-Website/`
- **Hosting Platform:** Netlify

### Task 2 – Employify Employee Management System

- **Project Name:** Employify Employee Management System
- **Project Folder:** `Task-2-Employee-Management/`
- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Database:** MongoDB Atlas
- **API Testing:** Postman

### GitHub Repository

- **Repository:** https://github.com/Taksh1213/week2-assignments
- **GitHub Profile:** https://github.com/Taksh1213

---

## Author

**Taksh Renuka**

- **GitHub:** https://github.com/Taksh1213
- **MERN Stack Portfolio:** https://taksh-dev.vercel.app

---

## Internship Information

- **Organization:** WeIntern Pvt. Ltd.
- **Program:** Full Stack Web Developer Internship
- **Assignment:** Week 2 – Task 1: Company Website and Task 2: Employee Management System
- **Internship Start Date:** 1 December 2026

---

This repository documents my practical learning, frontend and backend development skills, and project work during Week 2 of the WeIntern internship.

**Learn. Build. Experience. Grow.**
