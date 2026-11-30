# Software Development Skills: Fullstack

Full-stack course repository for LUT University Software Development Skills(Fullstack)

- **Student:** Ngang Serge Ndonku
- **Final Project:** SpendWise App : A Personal Expense & Budget Tracker
- **Demo Video:** [Watch SpendWise Running](https://drive.google.com/file/d/1SYpYqLxl-j7Px7HjHtNeJv_4SxZLllKQ/view?usp=sharing)

---

## Repository Contents

- **`Coursework/`** : Contains my completed weekly modules (`01-NodeJS`, `02-Express`, `03-MongoDB`, `04-React`, `05-MERN-Stack`)
- **`Project/`** :Contains my  final MERN stack web application (**SpendWise App**)
- **`Docs/LearningDiary.docx`** : Contains my course learning diary

---

## Final Project: SpendWise

**SpendWise** is a fullstack personal expense and budget tracking application built with **MongoDB, Express.js, React, and Node.js**.

### Features
- **JWT User Authentication:** Register, login, and protected API routes using `bcryptjs` and `jsonwebtoken`.
- **Transaction CRUD & Filtering:** Create, filter (`All`, `Income`, `Expense`), and delete user-owned income and expense records in MongoDB Atlas.
- **Live Balance Summary:** Automatically calculates **Total Balance**, **Total Income**, and **Total Expenses** in real time.

---

## How to Run the Project Locally

Detailed project-level notes are also available in [`Project/README.md`]

1. **Install dependencies** (from the repository root):
   ```bash
   cd Project
   npm install
   npm install --prefix frontend
   npm run dev
