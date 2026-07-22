# 🏢 HR Management System - Full Stack Enterprise Application

A comprehensive, secure, and modern **HR Management System** built with Next.js, Prisma, PostgreSQL, and JSON Web Token (JWT) Authentication. This system manages corporate branches, departments, designations, employees, projects, and salary payroll structures with robust role-based access control and security guards.

---

## ✨ Features & Modules

* **🔒 Secure Authentication & Authorization:**
  * User Signup with input validation (Email regex & password length constraints).
  * Password hashing using `bcryptjs` (Plain-text passwords are never stored).
  * JSON Web Token (JWT) generation upon successful login with minimal secure claims (`userId`, `email`, `role`).
  * Protected API endpoints via a reusable authentication middleware guard (`verifyAuth`).
  * Automatic `401 Unauthorized` handling with redirection to the login screen.
* **👥 Employee Management:** Track profiles, company mappings, and job designations.
* **🏢 Company & Branch Management:** Organize business branches and administrative units.
* **📁 Designation & Department Control:** Manage organizational hierarchies.
* **📊 Project Tracking:** Assign employees to projects with timeline and status controls.
* **💰 Payroll & Salary Calculator:** Automated net salary calculations (Basic + Allowances + Bonus - Deductions).

---

## 🛠️ Tech Stack

* **Frontend & Backend:** Next.js (App Router, Server Actions, API Routes)
* **Database & ORM:** PostgreSQL, Prisma ORM
* **Security & Auth:** `bcryptjs`, `jsonwebtoken`
* **Styling & Icons:** Tailwind CSS, Lucide React

---

## 🚀 Getting Started & Installation

