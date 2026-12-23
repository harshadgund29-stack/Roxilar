# Store Rating Web Application — Documentation

## 1. Project Introduction
The Store Rating Web Application is a full-stack web app developed as part of the Rocxiler Systems Pvt. Ltd. coding assignment. It lets users register, browse registered stores, and submit or update 1-to-5 star ratings. Administrators manage users and stores, while Store Owners track customer ratings and rating statistics for their own stores.

## 2. Project Objectives
- Provide a single login page with role-based redirection (`SYSTEM_ADMIN`, `NORMAL_USER`, `STORE_OWNER`).
- Enforce secure password storage using BCrypt and stateless authentication using JWT.
- Ensure each normal user can submit only one rating per store (with update support).
- Keep the codebase clean, modular, and easy to understand using simple controller–service–repository layering.
- Protect private data so store owners only view ratings belonging to their own stores.

## 3. Technologies Used
- **Backend:** Java 17, Spring Boot 3.2.5, Spring Security 6, JJWT 0.11.5, Spring Data JPA, Hibernate, Bean Validation, Maven.
- **Frontend:** React 18, Vite 5, JavaScript, React Router DOM 6, Axios, Bootstrap 5, custom CSS.
- **Database:** MySQL 8+.
- **Testing:** JUnit 5, Mockito, Postman.

## 4. Database Design
The application uses three relational tables in `store_rating_db`:

- **`users`**: Stores all accounts (`id`, `name`, `email` unique, `password` BCrypt hash, `address`, `role`, `created_at`).
- **`stores`**: Stores registered shops (`id`, `name`, `email` unique, `address`, `owner_id` FK referencing `users.id`, `created_at`).
- **`ratings`**: Stores customer reviews (`id`, `rating_value` 1–5, `comment`, `user_id` FK referencing `users.id`, `store_id` FK referencing `stores.id`, `created_at`, `updated_at`). A unique constraint `uk_user_store_rating (user_id, store_id)` prevents duplicate ratings by the same user for the same store.

## 5. ER Diagram

```mermaid
erDiagram
    USERS ||--o{ STORES : "owns (owner_id)"
    USERS ||--o{ RATINGS : "submits (user_id)"
    STORES ||--o{ RATINGS : "receives (store_id)"

    USERS {
        bigint id PK
        varchar name
        varchar email UK
        varchar password
        varchar address
        varchar role
        datetime created_at
    }

    STORES {
        bigint id PK
        varchar name
        varchar email UK
        varchar address
        bigint owner_id FK
        datetime created_at
    }

    RATINGS {
        bigint id PK
        int rating_value
        varchar comment
        bigint user_id FK
        bigint store_id FK
        datetime created_at
        datetime updated_at
    }
```

## 6. Backend Architecture
```text
backend/src/main/java/com/storerating/
├── StoreRatingApplication.java
├── config/       # SecurityConfig, JwtUtil, JwtAuthenticationFilter, CorsConfig, DataInitializer
├── controller/   # REST API endpoints (Auth, Admin, Store, User, Owner)
├── dto/          # Request and response objects (no passwords exposed)
├── entity/       # JPA entities: User, Store, Rating, Role enum
├── exception/    # GlobalExceptionHandler
├── repository/   # JpaRepository interfaces
└── service/      # Business logic using simple if-else and loops
```

## 7. API Endpoints

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new `NORMAL_USER` |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT |
| `PUT` | `/api/auth/change-password` | Authenticated | Update logged-in user's password |
| `GET` | `/api/admin/dashboard` | `SYSTEM_ADMIN` | Get total users, stores, ratings, and role counts |
| `GET` | `/api/admin/users` | `SYSTEM_ADMIN` | List users with optional `name`, `email`, `address`, `role` filters |
| `GET` | `/api/admin/users/{id}` | `SYSTEM_ADMIN` | View details of a single user |
| `POST` | `/api/admin/users` | `SYSTEM_ADMIN` | Add a new user, admin, or store owner |
| `DELETE` | `/api/admin/users/{id}` | `SYSTEM_ADMIN` | Delete a user |
| `GET` | `/api/admin/stores` | `SYSTEM_ADMIN` | List stores with optional filters and average ratings |
| `POST` | `/api/admin/stores` | `SYSTEM_ADMIN` | Add a new store (optionally assign a `STORE_OWNER`) |
| `DELETE` | `/api/admin/stores/{id}` | `SYSTEM_ADMIN` | Delete a store |
| `GET` | `/api/stores` | Authenticated | Browse and search stores |
| `GET` | `/api/stores/{id}` | Authenticated | View store details and caller's own rating |
| `GET` | `/api/stores/{id}/ratings` | Authenticated | View all ratings for a store |
| `POST` | `/api/user/stores/{storeId}/ratings` | `NORMAL_USER` | Submit a new 1–5 rating (updates if already exists) |
| `PUT` | `/api/user/stores/{storeId}/ratings` | `NORMAL_USER` | Update existing rating for a store |
| `DELETE` | `/api/user/stores/{storeId}/ratings` | `NORMAL_USER` | Delete own rating |
| `GET` | `/api/user/ratings` | `NORMAL_USER` | List logged-in user's submitted ratings |
| `GET` | `/api/owner/dashboard` | `STORE_OWNER` | View private stats, star distribution, and customer ratings |

## 8. Frontend Page Explanation
- **`Login.jsx`**: Common login form for all roles; stores JWT token and redirects based on role.
- **`Register.jsx`**: Signup form for new normal users.
- **`AdminDashboard.jsx`**: Summary cards for users, stores, and ratings plus quick links.
- **`ManageUsers.jsx`**: Create users/admins/owners, search/filter users, inspect details, delete users.
- **`ManageStores.jsx`**: Create stores, assign store owners, search/filter stores, view average ratings, delete stores.
- **`UserDashboard.jsx`**: Shows logged-in user's submitted ratings and a change-password form.
- **`StoreList.jsx`**: Searchable store directory showing average ratings and user's own rating badge.
- **`StoreDetails.jsx`**: Store details, customer reviews list, and interactive star rating form for `NORMAL_USER`.
- **`OwnerDashboard.jsx`**: Private dashboard showing the owner's stores, overall average rating, 1–5 star distribution bars, and customer reviews.

## 9. Authentication Flow
1. User submits email and password to `POST /api/auth/login`.
2. Backend checks the user record in MySQL and compares the password using `BCryptPasswordEncoder.matches()`.
3. On success, `JwtUtil` generates a signed HS256 JWT containing the user's email and role.
4. Frontend saves `token` and basic user details (no password) in `localStorage`.
5. Axios interceptor adds `Authorization: Bearer <token>` to every outgoing API request.
6. `JwtAuthenticationFilter` validates the token on each request and sets the user's role in Spring Security's context.
7. `SecurityConfig` checks URL rules (`hasRole("SYSTEM_ADMIN")`, `hasRole("STORE_OWNER")`, `hasRole("NORMAL_USER")`).

## 10. Instructions to Run the Project
See `README.md` in the project root for complete MySQL, backend (`mvn spring-boot:run`), and frontend (`npm install && npm run dev`) setup commands.
