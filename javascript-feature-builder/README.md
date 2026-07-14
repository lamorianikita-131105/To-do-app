# JavaScript Feature Builder

A complete responsive JavaScript project containing:

- To-Do Application
- Search and Filter System
- Shopping Cart System
- Async Data Handling using Fetch API
- LocalStorage persistence
- Dark/Light theme
- Responsive mobile design

## How to Run

1. Extract the ZIP folder.
2. Open the project folder in VS Code.
3. Open `index.html` using **Live Server**.

You may also double-click `index.html`, but Live Server is recommended because the product section fetches data from an API.

## Main Files

- `index.html` — page structure
- `style.css` — complete responsive styling
- `script.js` — all JavaScript functionality

## Async API

The application tries to load products from:

`https://fakestoreapi.com/products`

If the internet or API is unavailable, it automatically displays built-in fallback products.

## Features Demonstrated

### To-Do Application
- Add tasks
- Set priority
- Complete and delete tasks
- Search and filter tasks
- Clear completed tasks
- Save tasks in localStorage
- Live task statistics

### Search and Filter
- Search by product name
- Filter by category
- Sort by price, rating, and name

### Cart System
- Add products
- Increase/decrease quantity
- Remove products
- Clear cart
- Automatic subtotal, tax, shipping, and total
- Save cart in localStorage
- Demo checkout modal

### Async Data Handling
- `async/await`
- `fetch()`
- loading skeletons
- error handling
- fallback data
