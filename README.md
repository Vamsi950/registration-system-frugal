# Intelligent Registration System - Frugal Testing Software Engineer Assignment

A modern, responsive, and fully automated registration system built with HTML, CSS, and JavaScript, following the formal requirements for the Software Engineer position at Frugal Testing.

## 🚀 Project Overview
This project demonstrates a high-quality registration workflow with sophisticated client-side validations and a comprehensive Selenium-based automation suite. It highlights a balance between modern frontend aesthetics (Glassmorphism) and rigorous automated testing.

---

## ✨ Features

### Part 1: Web Page Development
- **Split Name Fields**: Independent First Name and Last Name inputs.
- **Smart Validations**:
  - **Disposable Email Filter**: Automatically blocks addresses from domains like `@tempmail.com`, `@mailinator.com`, etc.
  - **Country-Aware Phone Validation**: Dynamically checks for correct country codes (e.g., +91 for India, +44 for UK, +1 for USA).
  - **Password Strength Meter**: A 3-level visual indicator (Weak, Medium, Strong) based on complexity requirements.
  - **Match Validation**: Real-time checking to ensure Password and Confirm Password fields are identical.
- **Improved UI/UX**:
  - **Glassmorphism Design**: High-end aesthetic with blurred backgrounds, gradients, and subtle animations.
  - **Real-time Feedback**: Inline error messages and a top-of-form error summary.
  - **Submit Button Logic**: Automatically enables/disables based on form validity.

### Part 2: Automation Testing (Selenium)
The test suite covers three critical automation flows:

- **Flow A (Negative Scenario)**: Verifies that skipping required fields (like Last Name) prevents submission and shows correct error messages.
- **Flow B (Positive Scenario)**: Fills all fields correctly, submits the form, validates the success alert, and ensures the form is reset.
- **Flow C (Logic Validation)**: Validates dependent dropdowns (Country → State → City) and intentional password mismatches.

---

## 🛠️ Technologies Used
- **Frontend**: HTML5, CSS3 (Vanilla), JavaScript (ES6+).
- **Fonts**: Google Fonts (Outfit).
- **Automation**: Node.js, Selenium WebDriver, ChromeDriver.

---

## 📦 Getting Started

### Prerequisites
- [Google Chrome](https://www.google.com/chrome/) browser.
- [Node.js](https://nodejs.org/) installed on your machine.

### Installation
1. Navigate to the project directory:
   ```bash
   cd frugal
   ```
2. Install the necessary automation dependencies:
   ```bash
   npm install
   ```

---

## 🏃 How to Run

### 1. View the Application
Open the `index.html` file directly in any modern web browser.

### 2. Run Automated Tests
Execute the Selenium script from your terminal:
```bash
node test_registration.js
```
The script will:
1. Open a Chrome browser window.
2. Execute the Negative, Positive, and Logic scenarios.
3. Log the results to the terminal.
4. Capture and save two screenshots: `error-state.png` and `success-state.png`.

---

## 📊 Automation Results & Proofs

### Console Output
```test
--- STARTING AUTOMATION FLOWS ---
- Flow A: Negative Scenario -
Page URL: file:///C:/Users/palas/Downloads/frugal/index.html
Page Title: Intelligent Registration System
Error Message for missing Last Name: Last name is required

- Flow C: Logic Validation -
Error for mismatched passwords: Passwords do not match

- Flow B: Positive Scenario -
Alert Message: ✅ Registration Successful!
Form reset check: Reset successful
--- AUTOMATION COMPLETED ---
```

### Flow Screenshots
| Error State (Flow A) | Success State (Flow B) |
| :---: | :---: |
| ![Error State](error-state.png) | ![Success State](success-state.png) |

---

## 📂 Project Structure
- `index.html`: Functional and accessible registration form.
- `style.css`: Modern glassmorphic styling and animations.
- `script.js`: Complex validation and dynamic logic.
- `test_registration.js`: Detailed Selenium automation script.
- `package.json`: Project dependencies and configuration.

---

**Developed by Antigravity AI for Frugal Testing Software Engineer Assignment.**
