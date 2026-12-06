# Hospital Management System

Spring Boot REST API with a Bootstrap 5 + Vanilla JavaScript frontend, backed by MySQL.

## Prerequisites
- Java 17+
- Maven 3.9+
- MySQL 8.x

## Setup
1. Create the database (optional, the app can create it automatically):
   `mysql -u root -p < mysql/schema.sql`
2. Set credentials through environment variables if you don't want the defaults (root/root):
   - `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `SERVER_PORT`
3. Run the application:
   `mvn spring-boot:run`
4. Open http://localhost:8080 in a browser.

## REST API

| Operation        | Method | Path                                   | Success status |
|------------------|--------|----------------------------------------|----------------|
| Add patient      | POST   | /api/v1/patients                       | 201            |
| List patients    | GET    | /api/v1/patients                       | 200            |
| Get by ID        | GET    | /api/v1/patients/{patientId}           | 200            |
| Update patient   | PUT    | /api/v1/patients/{patientId}           | 200            |
| Delete patient   | DELETE | /api/v1/patients/{patientId}           | 204            |
| Admissions range | GET    | /api/v1/patients/reports/admissions?start=&end= | 200   |
| By ailment       | GET    | /api/v1/patients/reports/ailment?ailment=       | 200   |
| By doctor        | GET    | /api/v1/patients/reports/doctor?doctor=         | 200   |
| Doctor summary   | GET    | /api/v1/patients/reports/summary       | 200            |

Errors return JSON with `status`, `message`, and, for validation failures, an `errors` map of field to message. Not found returns 404, and invalid input returns 400.

## Sample request

```json
POST /api/v1/patients
{
  "patientName": "Asha Menon",
  "age": 34,
  "gender": "Female",
  "admissionDate": "2026-11-20",
  "ailment": "Dengue fever",
  "assignedDoctor": "Dr. Rao"
}
```
