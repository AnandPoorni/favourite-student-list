# Favourite Student List (React)

A beginner-friendly React project demonstrating:

- React Router (`Link`, `Routes`, `Route`)
- `createContext()` and `useContext()`
- `useState()` for global favourite-student state
- Arrays of objects
- `map()`, `some()`, and `filter()`
- Conditional rendering
- Basic responsive CSS

## Requirements

Install Node.js (LTS version) before running the project.

## Run the project

1. Extract the ZIP file.
2. Open the extracted `favourite-student-list` folder in VS Code.
3. Open the VS Code terminal.
4. Install the dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## How to test

1. Open **List of Students**.
2. Click **Add to Favourite** beside Bharath.
3. Open **Favourite Students**. Bharath should appear with a **Remove** button.
4. Click **Remove**.
5. Return to **List of Students**. Bharath should now show **Add to Favourite** again.
6. Try adding the same student twice. The app prevents duplicates.

## Important note

Favourite students are stored in React Context state. They remain available while navigating between pages, but they are not saved permanently. Refreshing the browser resets the favourites.

## Deploy to GitHub and Vercel

1. Create a **public** repository named `favourite-student-list` on GitHub. Leave it empty (do not add a README, license, or `.gitignore`).
2. From this project folder, push the project:

   ```bash
   git add .
   git commit -m "Initial project setup"
   git remote add origin https://github.com/<YOUR-USERNAME>/favourite-student-list.git
   git push -u origin main
   ```

3. In Vercel, choose **Add New Project**, import the GitHub repository, and deploy. Vercel detects Vite automatically; use `npm run build` as the build command and `dist` as the output directory.

The included `vercel.json` serves the React app for direct navigation to routes such as `/favourites`.
