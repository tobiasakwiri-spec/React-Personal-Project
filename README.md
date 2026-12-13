### Coffee R Us

A single-page-React e-commerce and inventory management application for browsing, searching, filtering, and managing specialty coffees with full CRUD functionality

## Live Demo

** Frontend (Vercel): https://react-personal-project-coffee.vercel.app
** Backend API (Render): https://react-personal-project.onrender.com

## Features

** Client-Side Routing: Seamless navigation across Home(/), Shop(/shop), and Admin Portal(/admin) using React Router without page reloads.
** Shop & Dynamic Filtering: Real-time search by coffee name or description combined with multi-select origin filtering(e.g., Colombia, Kenya, Ethiopia, Vietnam).

** Full CRUD Inventory Management:
     * Read ( GET ): Fetches store details and coffee inventory from json-server.
     * Create ( POST ): Add new coffee products via the Admin Portal form.
     * Update ( PATCH ): Edit coffee prices inline with automatic persistence on blur.
     * Delete ( DELETE ): Remove items from inventory with instant UI updates.

** Custom Hook Architecture: Encapsulates data fetching, state management, and API mutations inside a reusable useCoffeeData custom hook.

** Automated Testing: End-to-end feature tests built with Vitest and React Testing Library.

## Tech Stack
* Frontend: React, Vite, React Router, CSS3
* Backend: JSON Server ( db.json).
* Testing: Vitest, React Testing Library, jsdom.
* Deployment: Vercel ( Frontend ) & Render ( Backend ).

## Local Setup & Installation
1. Clone the repository:
    bash
    git clone https://github.com/tobiasakwiri-spec/react-personal-project-coffee.git
    cd React-Personal-Project

2. Installation:
    bash
    npm install

3. Start the JSON Server backend (port 3001):
    bash
    npx json-server --watch db.json --port 3001

4. Start the Vite development server (in a separate terminal):
    bash
    npm run dev

5. Run the test suite:
   bash
   npm test -- --run

## Environment Variables
To connect the frontend to a deployed backend instead of http://localhost:3001, configure the following variables in .env or your hosting provider:

   env
   VITE_API_URL=https://react-personal-project.onrender.com