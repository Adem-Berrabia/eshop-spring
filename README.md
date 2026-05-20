# E-Shop

Monorepo for the e-commerce application.

## Project structure

```
eshop/
├── backend/     # Spring Boot API (Java 17, Maven)
├── frontend/    # Angular client
└── README.md
```

## Backend

Spring Boot REST API on port **8081** (MySQL via XAMPP).

```bash
cd backend
./mvnw spring-boot:run
```

On Windows:

```bash
cd backend
mvnw.cmd spring-boot:run
```

## Frontend

Angular app on port **4200**, talks to `http://localhost:8081/api`.

```bash
cd frontend
npm install
npm start
```

Run the backend before starting the frontend so product data loads correctly.
