# Interview Preparation Guide (Fresher-Friendly)

Use this guide to confidently explain the **Store Rating Web Application** during a technical interview.

---

## 1. Quick 30-Second Project Summary
> "I built a full-stack Store Rating Web Application using **Java 17, Spring Boot, MySQL, and React**. It supports three roles: **Admin**, **Normal User**, and **Store Owner**. Everyone logs in through one common page, gets a **JWT token**, and is redirected to their role's dashboard. Normal users can search stores and give one 1-to-5 star rating per store (and update it later). Admins manage users and stores, and Store Owners see the average rating, star distribution, and customer reviews for their own stores only."

---

## 2. Why Spring Boot Was Used
- **Fast setup:** Auto-configuration handles Tomcat server, JSON conversion (Jackson), and database connection pools.
- **Layered structure:** Clear separation into `controller` (HTTP APIs), `service` (business logic), `repository` (database queries), and `entity` (tables).
- **Built-in security & JPA:** Spring Security integrates cleanly with JWT and BCrypt, and Spring Data JPA removes repetitive JDBC boilerplate.

## 3. Why React Was Used
- **Reusable components:** Components like `Navbar`, `Sidebar`, `Footer`, `RatingStars`, and `ProtectedRoute` are reused across multiple pages.
- **Simple state management:** Straightforward `useState` and `useEffect` hooks keep the code easy to read without heavy libraries like Redux.
- **Smooth navigation:** `React Router DOM` switches pages instantly in the browser without full page reloads.

## 4. How JWT Works in This Project
1. When a user logs in at `POST /api/auth/login`, `AuthService` checks the email and compares the password using `BCryptPasswordEncoder`.
2. If valid, `JwtUtil.generateToken(email, role)` creates a signed token with HS256 and a 24-hour expiry.
3. The React frontend saves the token in `localStorage`.
4. For every later API call, Axios adds the header: `Authorization: Bearer <token>`.
5. On the backend, `JwtAuthenticationFilter` runs before Spring Security's default filter, verifies the token, reads the email and role, and stores the authentication in `SecurityContextHolder`.
6. `SecurityConfig` checks the role (for example, `/api/admin/**` requires `ROLE_SYSTEM_ADMIN`).

**Why stateless?** The server does not store sessions in memory; the token itself proves who the user is.

## 5. How Entities Are Connected (JPA Relationships)
- **`User` to `Store` (`@OneToMany` / `@ManyToOne`):** One store owner (`User`) can own multiple stores (`Store`). The `stores` table holds the `owner_id` foreign key.
- **`User` to `Rating` (`@OneToMany` / `@ManyToOne`):** One user can submit many ratings (for different stores).
- **`Store` to `Rating` (`@OneToMany` / `@ManyToOne`):** One store can receive many ratings from different users.
- **Preventing duplicate ratings:** The `ratings` table has a unique constraint on `(user_id, store_id)`, and `UserService.submitOrUpdateRating()` checks `findByUserIdAndStoreId()` so a user updates their existing row instead of inserting a duplicate.

## 6. How Ratings Are Calculated
In `StoreService.calculateAverageFromList(List<Rating> ratings)`:
1. If the list is empty, return `0.0`.
2. Use a simple `for` loop to add up each `ratingValue`.
3. Divide the sum by `ratings.size()` using `(double)` casting so decimal precision is preserved.
4. Round to 2 decimal places using `Math.round(average * 100.0) / 100.0`.

## 7. How Axios Communicates with Spring Boot
- In `frontend/src/api/api.js`, we create one Axios instance with `baseURL: 'http://localhost:8080/api'`.
- An Axios request interceptor reads `localStorage.getItem('token')` and automatically adds the `Authorization` header.
- Pages call simple methods like `api.get('/stores')`, `api.post('/auth/login', payload)`, or `api.put('/user/stores/1/ratings', payload)`.
- Because React runs on port `5173` and Spring Boot on `8080`, `CorsConfig.java` allows cross-origin requests from `http://localhost:5173`.

## 8. How Role-Based Login & Protection Works
- **Backend security (real security):** `SecurityConfig.java` restricts `/api/admin/**` to `SYSTEM_ADMIN`, `/api/owner/**` to `STORE_OWNER`, and `/api/user/**` to `NORMAL_USER`.
- **Store owner privacy:** `OwnerService.getOwnerDashboard()` takes the email from `Authentication` (from the verified JWT), looks up that owner's ID, and calls `storeRepository.findByOwnerId(owner.getId())`. One owner can never pass another owner's ID in the URL to view private data.
- **Frontend routing (UX):** `ProtectedRoute.jsx` checks `localStorage` for a token and allowed roles before rendering a page, redirecting unauthorized users to their own dashboard.

## 9. Important Java & SQL Concepts Used
- **Java:** OOP (encapsulation with private fields + getters/setters), `enum` (`Role`), Collections (`List`, `ArrayList`, `Map`, `LinkedHashMap`), `Optional`, `for` loops, `if-else`, exception handling (`try-catch`, `@RestControllerAdvice`).
- **SQL:** Primary Key (`AUTO_INCREMENT`), Foreign Key (`REFERENCES`), Unique Constraint (`uk_users_email`, `uk_user_store_rating`), Check Constraint (`rating_value BETWEEN 1 AND 5`), `JOIN`, `ON DELETE CASCADE` / `SET NULL`.

## 10. Common Follow-Up Interview Questions
- **Why use DTOs instead of returning Entity classes directly?** To avoid exposing sensitive fields like `password` and to prevent infinite JSON loops caused by bidirectional `@OneToMany` / `@ManyToOne` relationships.
- **Why use BCrypt instead of plain text or MD5?** BCrypt is a slow, salted one-way hashing algorithm specifically designed for passwords, making brute-force attacks much harder.
- **What happens if a user tries to rate a store with value 6?** Both Bean Validation (`@Max(5)`) in `RatingRequest` and the `if` check in `UserService` reject it, and MySQL also has a `CHECK (rating_value BETWEEN 1 AND 5)` constraint.
