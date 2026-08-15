# Library Management System

A simple Library Management System built using HTML, CSS, and JavaScript.

This project was developed as an individual practice project to improve my understanding of frontend web development, JavaScript, DOM manipulation, and browser localStorage.

## Features

-  Dynamic Dashboard
- Add new books
- Search books by title
- Delete books
- Issue books
- Return books
- Support for multiple copies of a book
- Automatic Available/Unavailable status
- Data persistence using localStorage
- Sidebar navigation
- Responsive layout

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser localStorage

## Data Storage

This project uses the browser's `localStorage` to store book information.

The following information is maintained for each book:

- Book ID
- Title
- Author
- Category
- Quantity
- Issued copies
- Availability status

The data remains available even after refreshing the browser.

## How It Works

The system maintains a list of books using JavaScript objects.

When a book is issued:

```text
Issued copies increase
        ↓
Available copies decrease
        ↓
Status is updated

When a book is returned:

Issued copies decrease
        ↓
Available copies increase
        ↓
Status is updated

If all copies of a book are issued, its status automatically changes to:
Unavailable

When a copy is returned, the status changes back to:
Available
