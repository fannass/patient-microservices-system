You are a professional full-stack developer.

I want you to build a simple frontend UI using Node.js (Express + EJS) for a microservices-based patient management system.

The UI must use a **black and white minimalist design** with clean layout and no unnecessary styling.

The goal is to demonstrate system functionality (gRPC and RabbitMQ), not visual aesthetics.

---

## 🎨 DESIGN REQUIREMENTS (IMPORTANT)

* Use ONLY black, white, and gray colors
* No bright colors
* Clean layout with clear sections
* Use borders and spacing instead of colors
* Use simple font (default system font)
* Keep everything readable and structured

---

## 🎯 UI GOAL

The UI must clearly demonstrate:

1. Patient registration (triggers RabbitMQ event)
2. Viewing patient list (Service A)
3. Viewing patient details
4. Checking medical record via gRPC
5. Showing asynchronous processing result (RabbitMQ)

---

## 🧩 REQUIRED UI FEATURES

### 1. Patient Registration Form

* Fields:

  * name
  * birth_date
  * address
* Submit button

After submit:

* Show message:

  * "Patient successfully created"
  * "Event sent to queue"

---

### 2. Patient List Section

Display table:

* ID | Name | Birth Date | Action

Action:

* Button: "View Detail"

---

### 3. Patient Detail Page

Display:

* Patient ID
* Name
* Birth Date

Use simple box layout with border

---

### 4. Medical Record Section (IMPORTANT)

Display:

* "Medical Record Status: EXISTS / NOT FOUND"

Button:

* "Check Medical Record"

This must:

* call Service A
* which calls Service B via gRPC

---

### 5. RabbitMQ Status Section

Display:

* "Event sent to queue"

Add:

* Button: "Check Medical Record Status"

After click:

* show:

  * "Medical record created successfully"

This proves asynchronous processing

---

## 📦 TECH REQUIREMENTS

* Node.js
* Express.js
* EJS templating
* No frontend frameworks (no React, no Vue)

---

## 📁 PROJECT STRUCTURE

frontend/
├── views/
│   ├── index.ejs
│   └── detail.ejs
├── routes/
│   └── web.js
├── public/
│   └── style.css
├── app.js
├── package.json

---

## 🎨 CSS STYLE GUIDE

Use minimal CSS like:

* white background
* black text
* gray borders
* padding and margin for spacing

Example style:

* border: 1px solid #ccc
* background: #fff
* text color: #000

---

## 🔌 ROUTES

* GET /
* POST /register
* GET /patient/:id
* GET /patient/:id/medical

---

## ⚠️ IMPORTANT RULES

* UI must communicate ONLY with Service A
* No direct call to Service B
* Do not mock or fake data
* Use real API responses

---

## 🎯 OUTPUT EXPECTATION

* Complete Express app
* Clean EJS templates
* Minimal CSS file
* Fully working UI

---

Start with:

1. app.js
2. routes
3. views
4. CSS styling
