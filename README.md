# Gabonetako Gutunak (Christmas Letters)

![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-Framework-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-Templates-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)

A full-stack web application developed in Basque (Euskera) that allows users to register, log in, and write their Christmas letters. The project focuses on implementing a secure authentication flow and RESTful routing using the Node.js/Express ecosystem.

## Core features

* **User Authentication:** Complete registration and login system with encrypted passwords using `bcryptjs` and session-based state management (`express-session`).
* **Letter Management:** Authenticated users can create letters indicating their behavior during the year (good, average, or mischievous) and view their historical submissions.
* **Input Validation:** Server-side validation middleware using `express-validator` to ensure data integrity (e.g., password complexity, email format, message length limits).
* **Dynamic Frontend:** Server-side rendering using EJS templates, featuring reusable partials and conditional UI elements based on the user's authentication state.

## Architecture and Technologies

The application follows a standard MVC-like architecture for Express applications:

1. **Routing & Controllers:** Routes are split into logical modules (`/auth` and `/letters`). Controllers handle the business logic, database queries, and view rendering.
2. **Middleware Pipeline:** Custom middleware is heavily utilized for route protection (`isAuthenticated`), template variable injection (`setLocals`), and request validation error handling.
3. **Data Models (Mongoose):** * `ChristmasUser`: Stores user credentials with pre-save hooks for password hashing.
   * `Letter`: Stores the letter content, behavior category, and references the `ChristmasUser` via a foreign key (ObjectId).
4. **Views (EJS):** Dynamic HTML generation with localized CSS styling to visually distinguish letters based on the user's reported behavior.

## What I learned

This project provided hands-on experience with core backend security concepts. I learned how to properly hash passwords before saving them to a database, how to manage stateful user sessions via cookies, and the importance of middleware ordering in an Express application lifecycle. Additionally, I practiced implementing strict server-side validation to prevent bad data from reaching the persistence layer.
