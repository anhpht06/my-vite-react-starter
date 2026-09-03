---
name: 04-router
description: Guidelines for routing, navigation, and file structure using React Router DOM.
---

# Routing & Navigation with React Router DOM

This document defines the rules for working with the React Router system in our Vite project.

## 1. Route Name Management
- All routing strings (URL paths) **MUST** be centrally declared in the src/constants/routes.ts file.
- **Never hardcode URL strings directly within Components.**

## 2. React Router Directory Structure
- src/routes/: Contains router definitions using createBrowserRouter.
- src/routes/index.tsx: The main entry point where all routes and layouts are assembled.
- Layouts should use <Outlet /> to render child routes.
- src/pages/: Contains the actual Page Components.

## 3. Protected Routes & Auth Guards
- Authentication checks must be handled at the Router level.
- Create a ProtectedRoute component that wraps internal routes. It should check the Auth Store (Zustand) and redirect to login using <Navigate /> if the user is unauthorized.

## 4. Navigation
- Use <Link> from react-router-dom: For standard UI navigation.
- Use useNavigate(): Use **after completing an action** (e.g., after successful login).

## 5. Loading States
- For async page chunks (React.lazy), use <Suspense fallback={<SkeletonUI />}>.
