# Authentication System (React + Vite + Node.js + MongoDB)

This website allows users to sign up as Admins or Customers, with passwords securely hashed and stored in MongoDB. Users can then sign in, and the system validates their credentials and displays a message based on their role.

## How to Run

1. **Start MongoDB**

   - Make sure MongoDB is installed and running (`mongod`).

2. **Run the Backend**

   - Navigate to the backend folder:
     ```
     cd ../authentication-system_ai-backend
     npm install
     node server.js
     ```
   - The backend will run on http://localhost:5000

3. **Run the Frontend**

   - In a new terminal, navigate to the frontend folder:
     ```
     cd authentication-system-AI
     npm install
     npm run dev
     ```
   - The frontend will run on http://localhost:5173

4. **Usage**
   - Open http://localhost:5173 in your browser.
   - Use the SignUp and SignIn forms to register and log in as Admin or Customer.
   - After login, a message will display based on your role.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
