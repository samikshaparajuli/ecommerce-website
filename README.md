# NOVAWEAR – E-Commerce Website

NOVAWEAR is a modern, responsive fashion e-commerce website developed using React and Tailwind CSS. The project provides an interactive online shopping experience where users can explore products, search and filter items, manage their shopping cart, create a wishlist, and place simulated orders.

## Project Overview

The main objective of NOVAWEAR is to develop a user-friendly e-commerce frontend that demonstrates the essential features and functionality of an online fashion shopping platform.

The website is designed with a clean interface, responsive layouts, reusable components, and browser-based data storage.

## Features

- **Home Page:** Displays the website introduction and featured fashion products.
- **Product Catalogue:** Browse available products.
- **Product Search:** Search for products by name or category.
- **Category Filtering:** Filter products according to their categories.
- **Product Sorting:** Sort products by price.
- **Product Details:** View individual product information.
- **Shopping Cart:** Add products, update quantities, and remove items.
- **Wishlist:** Save and manage favourite products.
- **User Registration and Login:** Frontend user registration and login functionality.
- **Checkout:** Enter checkout information and place simulated orders.
- **Order Confirmation and History:** View order confirmation and previously placed orders.
- **Product Reviews and Ratings:** Submit and view product reviews.
- **Recently Viewed Products:** Display recently viewed items.
- **Recently Searched Items:** Keep track of recent searches.
- **Product Comparison:** Compare selected products.
- **Coupon Functionality:** Apply available coupon codes.
- **Dark Mode:** Switch between light and dark themes.
- **Responsive Design:** Supports desktop, tablet, and mobile screen sizes.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Building user interfaces |
| Vite | Development server and build tool |
| JavaScript | Application functionality |
| Tailwind CSS | Styling and responsive design |
| React Router | Client-side navigation |
| Lucide React | Icons |
| LocalStorage | Browser-based data persistence |
| ESLint | Code quality and error checking |

## Project Structure

```text
ecommerce-project/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── data/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/samikshaparajuli/ecommerce-website.git
```

### 2. Navigate to the Project Folder

```bash
cd ecommerce-website
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the website.

## Production Build

To generate an optimized production build, run:

```bash
npm run build
```

To check the project using ESLint, run:

```bash
npm run lint
```

## Data Storage and Application Limitations

NOVAWEAR is a frontend-based e-commerce project. LocalStorage is used to maintain selected application data in the browser.

The current implementation does not include a backend server, centralized database, real payment gateway, or production-grade authentication system. Registration, login, checkout, and order-related functionality are frontend simulations intended for project demonstration.

## Project Repository

GitHub: https://github.com/samikshaparajuli/ecommerce-website

## Conclusion

NOVAWEAR demonstrates the development of a responsive e-commerce frontend using modern web technologies. It brings together essential shopping functionalities, reusable React components, client-side routing, and browser-based storage to provide an interactive shopping experience.
