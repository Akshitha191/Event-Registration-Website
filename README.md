# Event Registration Website

## Project Overview

The Event Registration Website is a responsive web application developed using HTML, CSS, Bootstrap, and TypeScript. It allows users to explore available workshops and register for their preferred workshops.

## Technologies Used

- HTML5
- CSS3
- Bootstrap
- TypeScript
- JavaScript

## Features

- Responsive website design.
- Displays four workshops dynamically.
- Workshop selection through workshop cards.
- Registration form with validation.
- Successful registration confirmation message.
- Registration count updates automatically.
- Prevents duplicate registration using the same email for the same workshop during the current session.
- Reset functionality to clear form fields and validation errors.

## Available Workshops

1. Java Programming
2. Angular Development
3. Python Programming
4. Data Analytics

## Project Structure

text
event-registration/
│
├── index.html
├── styles.css
├── README.md
│
└── src/
    ├── app.ts
    ├── app.js
    ├── models.ts
    └── models.js


## How to Run the Project

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click index.html.
5. Select *Open with Live Server*.

## TypeScript Compilation

Run the following command in the project terminal:

bash
tsc.cmd src/models.ts src/app.ts --target ES2020 --strict --outDir src


## Author

K. Akshitha