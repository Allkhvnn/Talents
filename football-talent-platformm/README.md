# Football Talent Platform — Backend MVP

A REST API platform connecting football players with scouts and clubs. Players create profiles, scouts and clubs discover and contact them.

## Tech Stack

- **Java 21**
- **Spring Boot 3.x**
- **PostgreSQL**
- **Spring Security + JWT** (jjwt 0.12.6)
- **MapStruct** — entity/DTO mapping
- **Flyway** — database migrations
- **Lombok**
- **Gradle (Groovy DSL)**

## Prerequisites

- Java 21
- PostgreSQL running on `localhost:5432`
- Database `football_talent_db` (see setup below)

## Local Setup

### 1. Create the database

```bash
psql -U postgres -c "CREATE DATABASE football_talent_db;"
```

### 2. Configure credentials

Edit `src/main/resources/application.yml` if your PostgreSQL credentials differ:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/football_talent_db
    username: postgres
    password: postgres
```

### 3. Build and run

```bash
./gradlew bootRun
```

Flyway will automatically apply `V1__init.sql` on first start and create all tables.

The server starts on **http://localhost:8080**.

---

## API Endpoints

### Auth — `/api/auth`

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| `POST` | `/api/auth/register` | Register a new user | Public |
| `POST` | `/api/auth/login` | Login, returns JWT | Public |
| `POST` | `/api/auth/refresh` | Refresh access token | Public |

#### Register request body
```json
{
  "email": "player@example.com",
  "password": "secret123",
  "role": "PLAYER"
}
```
> Roles: `PLAYER`, `SCOUT`, `CLUB`, `ADMIN`

#### Login request body
```json
{
  "email": "player@example.com",
  "password": "secret123"
}
```

#### Auth response
```json
{
  "accessToken": "eyJ...",
  "refreshToken": "eyJ...",
  "tokenType": "Bearer",
  "userId": 1,
  "email": "player@example.com",
  "role": "PLAYER"
}
```

---

### Players — `/api/players`

| Method | Path | Description | Auth |
|--------|------|-------------|------|
| `GET` | `/api/players` | List players (filterable, paginated) | Public |
| `GET` | `/api/players/{id}` | Get player by ID | JWT |
| `GET` | `/api/players/me` | Get own profile | JWT (PLAYER) |
| `PUT` | `/api/players/profile` | Create / update own profile | JWT (PLAYER) |

#### Query parameters for `GET /api/players`

| Param | Type | Description |
|-------|------|-------------|
| `position` | `GOALKEEPER \| DEFENDER \| MIDFIELDER \| FORWARD` | Filter by position |
| `nationality` | `string` | Filter by nationality |
| `minAge` | `integer` | Minimum player age |
| `maxAge` | `integer` | Maximum player age |
| `isAvailable` | `boolean` | Filter by availability |
| `page` | `integer` | Page number (default 0) |
| `size` | `integer` | Page size (default 20) |
| `sort` | `string` | Sort field (default `createdAt`) |

#### Player profile update body
```json
{
  "firstName": "Cristiano",
  "lastName": "Ronaldo",
  "dateOfBirth": "1985-02-05",
  "nationality": "Portuguese",
  "position": "FORWARD",
  "preferredFoot": "RIGHT",
  "height": 187,
  "weight": 83,
  "currentClub": "Al-Nassr",
  "bio": "Professional footballer with 20+ years experience.",
  "videoUrl": "https://youtube.com/...",
  "photoUrl": "https://example.com/photo.jpg",
  "isAvailable": true
}
```

---

## Error Format

All errors follow this structure:

```json
{
  "timestamp": "2026-06-07T12:00:00",
  "status": 404,
  "message": "Player not found with id: 99",
  "path": "/api/players/99"
}
```

---

## Authentication

Include the JWT in the `Authorization` header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

Access tokens expire in **24 hours**. Use `/api/auth/refresh` with the refresh token (valid **7 days**) to get a new access token.

---

## Package Structure

```
com.footballtalent.football_talent_platformm/
├── config/          # SecurityConfig, CorsConfig
├── controller/      # AuthController, PlayerController
├── service/         # AuthService, PlayerService (interfaces + impl/)
├── repository/      # JPA repositories
├── entity/          # User, PlayerProfile, ScoutProfile, ClubProfile
├── dto/
│   ├── request/     # RegisterRequest, LoginRequest, PlayerProfileRequest, ...
│   └── response/    # AuthResponse, PlayerProfileResponse, ErrorResponse
├── security/        # JwtUtil, JwtAuthenticationFilter, UserDetailsServiceImpl
├── exception/       # GlobalExceptionHandler + custom exceptions
├── mapper/          # PlayerMapper (MapStruct)
└── enums/           # Role, Position, PreferredFoot
```
