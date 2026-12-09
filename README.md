# CANACINTRA Job Board

A full-stack job platform built for **CANACINTRA Ciudad Obregón** (National Chamber of the Manufacturing Industry, México). It replaced an informal, manual way of circulating vacancies with a public job board and a secured admin panel.

**Role:** Backend Developer · **Period:** 2023 – 2024 · **Delivery:** Scrum, 4 sprints, requirements gathered with the client

![Job board](docs/screenshots/board.webp)

---

## Highlights

- **REST API** in Java 17 and Spring Boot 3, on MySQL 8 with JPA / Hibernate 6.
- **Stateless security:** JWT (HS256) issued at login and checked by custom Spring Security filters. Passwords are hashed with BCrypt and admin routes require the `ADMIN` role.
- **Search:** keyword, salary range and category, in every combination. It runs on JPQL queries in a Spring Data repository, with server-side pagination for the admin tables.
- **Applications:** candidates apply to a vacancy without an account, and admins review and manage the applications for each vacancy.
- **Events:** admins upload event banners (multipart) that appear on the public site.
- **Frontend:** a responsive vanilla JS + Bootstrap client that talks to the API with `fetch`.

## Screenshots

| Public site | Admin panel |
|---|---|
| ![Home](docs/screenshots/home.webp) | ![Admin](docs/screenshots/admin.webp) |
| **Create vacancy** | **Applications** |
| ![New vacancy](docs/screenshots/new.webp) | ![Applications](docs/screenshots/requests.webp) |

## Architecture

```
frontend/  (HTML · CSS · JS · Bootstrap)
   │  fetch + Authorization: Bearer <JWT>
   ▼
backend/   Spring Boot 3 REST API
   ├── security/   JwtAuthenticationFilter · JwtAuthorizationFilter · JwtUtils · SecurityConfig
   ├── controlador/ controller/   REST endpoints
   ├── servicio/ service/         business logic
   ├── repositorio/ repositories/ Spring Data JPA + JPQL
   └── modelo/ models/            JPA entities (Vacante, Solicitud, Evento, User, Role)
   ▼
MySQL 8
```

### Main endpoints

| Method | Path | Access | Purpose |
|---|---|---|---|
| `POST` | `/authenticate` (or `/login`) | public | Authenticate and receive a JWT |
| `GET` | `/admin/obtenerDTO` | public | List published vacancies |
| `GET` | `/admin/buscarVacantes/{keyword}` and its salary/category variants | public | Search vacancies |
| `GET` | `/admin/obtenerCategorias` | public | Distinct categories |
| `POST` | `/solicitud/crear` | public | Apply to a vacancy |
| `POST` | `/admin/crear` · `/admin/actualizar/{id}` | ADMIN | Create / update a vacancy |
| `DELETE` | `/admin/eliminar/{id}` | ADMIN | Delete a vacancy |
| `GET` | `/admin/obtenerP?page=&size=` | ADMIN | Paginated vacancies |
| `GET` | `/admin/solicitudes/{id}?page=&size=` | ADMIN | Applications for a vacancy |
| `POST` | `/evento/upload` · `/evento/actualizarEvento/{id}` | ADMIN | Manage events |

## Tech stack

Java 17 · Spring Boot 3 · Spring Security · JWT (jjwt 0.11) · Spring Data JPA · Hibernate 6 · MySQL 8 · Bean Validation · Lombok · Maven · HTML/CSS/JavaScript · Bootstrap

## Run locally

**Requirements:** JDK 17+, MySQL 8, a static file server (or VS Code Live Server).

1. Create the database:
   ```sql
   CREATE DATABASE canacintra;
   ```
2. Set your configuration through environment variables. Use `.env.example` as the template; credentials are never stored in the repository.
   ```bash
   export DB_URL=jdbc:mysql://localhost:3306/canacintra
   export DB_USERNAME=root
   export DB_PASSWORD=your-password
   export JWT_SECRET=$(openssl rand -base64 32)
   ```
   On Windows PowerShell, use `$env:DB_PASSWORD="your-password"` and so on.
3. Start the API on port `8081`:
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```
4. Serve the `frontend/` folder and open `index.html`.

## Author

**Israel Parra Cámara**, Backend Software Engineer
[GitHub](https://github.com/israelparra) · [LinkedIn](https://www.linkedin.com/in/israelparracamara)
