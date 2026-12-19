# WeIntern – Week 2 Assignments

This repository contains my Week 2 web development internship assignment work at **WeIntern Pvt. Ltd.**

The Week 2 assignment focuses on developing a responsive company website using HTML, CSS, JavaScript, and Bootstrap. It demonstrates multi-page website development, reusable components, responsive layouts, navigation, and frontend form validation.

## Repository Structure

text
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
│   └── services-tablet.png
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

## How to Run Locally

Follow these steps to run the project on your computer.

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

---

## Deployment

### Task 1 – TechNova Solutions

- **Live Website:** https://technova-innovation.netlify.app/
- **Project Folder:** `Task-1-Company-Website/`
- **Hosting Platform:** Netlify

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
- **Assignment:** Week 2 – Task 1: Company Website
- **Internship Start Date:** 1 December 2026

---

This repository documents my practical learning, frontend development skills, and project work during Week 2 of the WeIntern internship.

**Learn. Build. Experience. Grow.**


---

## Task 3 – Authentication System

**Project Name: Employify – Authentication System**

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


