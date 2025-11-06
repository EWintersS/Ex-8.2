# jwt-protected-api

JWT-protected API with login and protected routes.

## Setup
```
npm install
npm start
```

## Routes
- POST /login  → returns JWT
- GET /public  → no token required
- GET /protected → requires Bearer token
