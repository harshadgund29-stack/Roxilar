# Store Rating Web Application

A full-stack **Store Rating Web Application** built with **Java 17, Spring Boot, Spring Security (JWT), Spring Data JPA, MySQL, React.js (Vite), and Axios** based on the Rocxiler Systems Pvt. Ltd. assignment.

## Project Structure

```text
Store-Rating-Application/
├── backend/                  # Spring Boot REST API (Maven, Java 17)
├── frontend/                 # React + Vite frontend (Bootstrap 5 + Axios)
├── database/                 # MySQL schema script (database.sql)
├── documentation/            # Full architecture, ER diagram & API docs
├── postman/                  # Postman API collection JSON
├── README.md                 # Setup and run instructions
└── INTERVIEW_PREPARATION.md  # Fresher-friendly interview guide
```

## Prerequisites
- **Java 17** (JDK)
- **Maven 3.8+**
- **Node.js 18+** and **npm**
- **MySQL 8+**

## 1. Database Setup
1. Start your MySQL server.
2. Run the schema script:
   ```bash
   mysql -u root -p < database/database.sql
   ```
   *(Spring Boot also has `createDatabaseIfNotExist=true` and `spring.jpa.hibernate.ddl-auto=update`, so it can create tables automatically if `store_rating_db` is empty.)*
3. Update `backend/src/main/resources/application.properties` if your MySQL username or password is not `root` / `root`.

## 2. Run the Backend
```bash
cd backend
mvn test
mvn spring-boot:run
```
- The backend starts at **`http://localhost:8080`**.
- On first startup with an empty database, `DataInitializer.java` automatically seeds sample accounts, stores, and ratings with valid BCrypt password hashes.

## 3. Run the Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
- The frontend starts at **`http://localhost:5173`**.
- Production build command: `npm run build`.

## Demo Login Accounts

| Role | Email | Password |
| :--- | :--- | :--- |
| `SYSTEM_ADMIN` | `admin@storerating.com` | `Admin@123` |
| `STORE_OWNER` | `owner1@storerating.com` | `Owner@123` |
| `STORE_OWNER` | `owner2@storerating.com` | `Owner@123` |
| `NORMAL_USER` | `user1@storerating.com` | `User@123` |
| `NORMAL_USER` | `user2@storerating.com` | `User@123` |
