# Love Diary Backend — Day 1 starter

A Java 21 / Spring Boot starter for the private birthday diary project.

## Requirements
- JDK 21
- PostgreSQL
- Maven (or use the Maven Wrapper if generated locally)

## 1. Create the database

Run this in pgAdmin Query Tool or `psql`:

```sql
CREATE DATABASE lovediary_db;
```

## 2. Configure credentials

The default configuration expects:
- Host: `localhost`
- Port: `5432`
- Database: `lovediary_db`
- Username: `postgres`

Set your password as an environment variable rather than committing it.

Windows PowerShell:
```powershell
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="your_actual_password"
```

macOS/Linux:
```bash
export DB_USERNAME=postgres
export DB_PASSWORD='your_actual_password'
```

You can optionally set `DB_URL` to override the JDBC URL.

## 3. Run the application

From the project root:

```bash
mvn spring-boot:run
```

Or, if you add/use the Maven Wrapper:
```powershell
.\mvnw.cmd spring-boot:run
```

## 4. Test

Send a GET request:

`http://localhost:8080/api/health`

Expected JSON:
```json
{
  "application": "Love Diary Backend",
  "status": "UP",
  "message": "Backend is running successfully!"
}
```

## Important security note

`SecurityConfig` is intentionally permissive for Day 1 API testing. It is **not suitable for production or real diary data**. Before adding diary endpoints, replace it with proper authentication and authorization so each user can access only their own entries. Also replace `ddl-auto=update` with managed migrations before production.
