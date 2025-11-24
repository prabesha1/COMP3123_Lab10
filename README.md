# COMP3123 Lab Exercise 10 — React Redux + JWT Demo

## Objective
This lab demonstrates:
- React Redux (Redux Toolkit) for global state management
- JWT authentication for protecting backend API routes

## Tech Stack
- Frontend: React (Vite), Redux Toolkit, React-Redux
- Backend: Node.js, Express, jsonwebtoken, cors

## Features
1. User logs in using demo credentials
2. Backend returns a JWT token
3. Frontend stores JWT + user in Redux
4. Protected Notes API can only be accessed with valid JWT
5. Notes are stored and displayed using Redux state

## Redux Concepts Used
- **State:** Stored in Redux slices (`auth`, `notes`)
- **Store:** `configureStore` combines reducers
- **Reducer:** Slice reducers update state
- **Action:** Auto-generated actions from slices
- **Dispatch:** Components dispatch actions with `useDispatch()`
- **Subscribe:** Components read state with `useSelector()`

## How to Run

### 1. Backend
```bash
cd backend
npm install
npm run dev


Backend runs on: http://localhost:5000
```