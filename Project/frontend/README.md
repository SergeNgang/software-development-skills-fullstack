# Here is SpendWise. It is my Personal Expense & Budget Tracker

A full-stack personal finance web application built with **MongoDB, Express.js, React, and Node.js** for the course *Software Development Skills: Fullstack* course project.

## Features

- **JWT User Authentication:** User has to Register and  login. It is  protected by API routes using `bcryptjs` and `jsonwebtoken`.
- **Transaction Management:** There is the possibility to Create, filter (`All`, `Income`, `Expense`), and delete user-owned income and expenses by using the entries stored in MongoDB Atlas.
- **Live Balance Summary:** The total balance can automatically be calculated same for total income, and total expenses all happening  in real time.

## Setup & Run Locally

1. Install backend and frontend dependencies:
   ```bash
   cd Project
   npm install
   npm install --prefix frontend
   ```
