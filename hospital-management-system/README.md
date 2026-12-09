# 🏥 Hospital Management System

A full-stack college mini project developed using **Java, Spring Boot, Spring Data JPA, MySQL, Bootstrap 5 and JavaScript** to manage patient records and hospital operations efficiently.

## Live Application

**Deployment Status:** Successfully Deployed for Demonstration

**[🌐 Click Here to Access Hospital Management System](https://obscure-spork-5vqvvqwvv4r5hvv4v-8081.app.github.dev/)**

**Hosting Platform:** GitHub Codespaces

**Application Port:** 8081

> Note: The application is accessible while the GitHub Codespace and Spring Boot server are running and port 8081 is public.

---

## 📸 Project Screenshots

### Screenshot 1 – Dashboard

The dashboard provides an overview of hospital operations, including total patients, assigned doctors, average patient age, monthly admissions and recent patient admissions. It also provides quick navigation buttons.

![Hospital Dashboard](dashboard_hospital.webp)

### Screenshot 2 – Patient Management

The patient management page allows users to add, view, edit, delete and search patient records. It includes real-time name validation, gender radio buttons, ailment dropdown and assigned doctor dropdown in the patient form.

![Patient Management](Patients.webp)

### Screenshot 3 – Patient Reports

The reports page allows users to generate patient reports based on admission date ranges, ailment keywords and assigned doctors. Matching patient records are displayed in a structured table.

![Patient Reports](Report_Hospital.webp)

### Screenshot 4 – Patients per Doctor

This page displays the number of patients assigned to each doctor, percentage distribution and an option to view individual doctor-wise patient records.

![Patients per Doctor](Patients_per_doctor.webp)

---

## 1. Introduction

The Hospital Management System is a web-based application designed to simplify hospital patient record management. It allows users to add, view, update, delete and search patient records.

The system provides a dashboard displaying patient statistics, admission details, assigned doctors and reports based on ailments, admission dates and doctors.

The application uses a responsive frontend connected to a Spring Boot backend with a MySQL database. It is deployed using GitHub Codespaces to enable remote access through a public HTTPS URL.

## 2. Objectives

- Automate hospital patient record management.
- Reduce manual paperwork.
- Implement layered Spring Boot architecture.
- Perform CRUD operations using REST APIs.
- Store patient information in a MySQL database.
- Generate patient admission and doctor-wise reports.
- Implement real-time patient name validation using JavaScript.
- Provide radio buttons and dropdown lists for consistent data entry.
- Develop a responsive and user-friendly dashboard.
- Deploy the application using cloud hosting.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Java 17 | Backend programming and compilation target |
| Java 21 | Cloud runtime environment |
| Spring Boot 3.3.5 | Application development |
| Spring Data JPA | Database operations |
| Hibernate | Object-relational mapping |
| MySQL 8.4 | Database management |
| HTML5 | Webpage structure |
| CSS3 | Webpage styling |
| Bootstrap 5.3.3 | Responsive frontend |
| JavaScript | Frontend functionality and validation |
| Lombok | Reducing Java boilerplate code |
| Jakarta Validation | Backend input validation |
| Maven | Dependency management |
| Eclipse IDE | Project development |
| Postman | REST API testing |
| Git and GitHub | Version control |
| Docker | Database containerization |
| GitHub Codespaces | Cloud deployment |
| Apache Tomcat | Application server |

## 4. System Architecture

The application follows a layered architecture.

```text
Frontend (HTML, CSS, JavaScript)
              |
              v
       REST Controller
              |
              v
        Service Layer
              |
              v
       Repository Layer
              |
              v
        MySQL Database
```

- **Frontend Layer:** Provides the user interface and performs client-side validation.
- **Controller Layer:** Handles HTTP requests and responses.
- **Service Layer:** Implements application logic and patient management operations.
- **Repository Layer:** Performs database operations using Spring Data JPA.
- **Database Layer:** Stores and manages patient records.

## 5. Project Features

### Dashboard

- Total patient count.
- Number of assigned doctors.
- Average patient age.
- Current month's admission count.
- Recent patient admission details.
- Quick navigation buttons.

### Patient Management

- Add new patients.
- View patient information.
- Update existing patient details.
- Delete patient records.
- Search patient records.
- Assign doctors to patients.
- Select patient ailments.
- Real-time patient name validation.
- Gender selection using radio buttons.
- Confirmation messages for patient management operations.

### Patient Reports

- Filter patients by admission date range.
- Filter patients by ailment.
- Filter patients by assigned doctor.
- Display matching patient records.
- Generate doctor-wise patient reports.

### Patients per Doctor

- Display doctor names.
- Display the number of patients assigned to each doctor.
- Display patient percentage distribution.
- View patients assigned to individual doctors.

## 6. Database Design

**Database Name:** `hospital_db`

Patient data fields:

| Field | Description |
|---|---|
| patientId | Unique patient identification number |
| patientName | Full name of the patient |
| age | Age of the patient |
| gender | Gender of the patient |
| admissionDate | Date of hospital admission |
| ailment | Patient's illness or medical condition |
| assignedDoctor | Doctor assigned to the patient |

Each patient is identified using a unique patient ID.

## 7. Entity and Repository

The Patient entity represents patient information stored in the MySQL database.

Spring Data JPA and Hibernate are used to perform database operations such as:

- Inserting patient records.
- Retrieving patient information.
- Updating patient details.
- Deleting patient records.
- Searching by admission date.
- Searching by ailment.
- Searching by assigned doctor.
- Counting patients assigned to each doctor.

### Main Backend Components

| Class | Purpose |
|---|---|
| HospitalManagementApplication.java | Main Spring Boot application |
| PatientController.java | Handles REST API requests |
| PatientDTO.java | Transfers and validates patient data |
| Patient.java | Represents the patient database entity |
| PatientRepository.java | Performs database operations |
| PatientService.java | Defines patient management operations |
| PatientServiceImpl.java | Implements application logic |
| GlobalExceptionHandler.java | Handles application exceptions |
| ResourceNotFoundException.java | Handles missing patient records |

## 8. Input Validations

### Patient Name Validation

Patient name validation is implemented using JavaScript's `addEventListener()` method.

The patient name field:

- Accepts uppercase alphabetic characters.
- Accepts lowercase alphabetic characters.
- Allows spaces between names.
- Restricts numerical characters immediately.
- Restricts special characters immediately.
- Supports a maximum of 100 characters.
- Performs validation while typing instead of waiting for form submission.

### JavaScript Implementation

The following example illustrates the real-time validation technique used in the patient form.

```javascript
const nameInput = document.getElementById('patientName');

nameInput.addEventListener('beforeinput', function(event) {
    if (event.data && /[^A-Za-z ]/.test(event.data)) {
        event.preventDefault();
    }
});

nameInput.addEventListener('input', function() {
    this.value = this.value.replace(/[^A-Za-z ]/g, '');
});
```

The `beforeinput` event prevents invalid characters from entering the input field. The `input` event removes invalid characters introduced through other input methods.

### Patient Name Validation Test Cases

| Input | Expected Result |
|---|---|
| Koushik | Accepted |
| KOUSHIK | Accepted |
| Koushik Kumar | Accepted |
| Koushik123 | Numbers restricted |
| Koushik@ | Special character restricted |
| 12345 | Rejected |
| @#$% | Rejected |

### Gender Selection

Gender selection is implemented using radio buttons instead of a dropdown list.

Available options:

- Male
- Female
- Other

Only one option can be selected at a time.

### Ailment Selection

Ailment selection is implemented using a dropdown list.

Available options include:

- Fever
- Diabetes
- Heart Disease
- Asthma
- Malaria
- Dengue
- Other

### Assigned Doctor Selection

Assigned doctor selection is implemented using a dropdown list.

Available sample doctors include:

- Dr. Sharma
- Dr. Rahul
- Dr. Priya
- Dr. Kumar
- Dr. Anjali
- Dr. Arjun
- Dr. Mehta

### Additional Validations

- Patient name is mandatory.
- Age must be between 0 and 120.
- Gender selection is mandatory.
- Admission date is mandatory.
- Ailment selection is mandatory.
- Assigned doctor selection is mandatory.
- Backend validation handles missing or invalid patient data.

## 9. REST API Endpoints

**Base URL:** `/api/v1/patients`

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Add Patient | POST | `/api/v1/patients` |
| View All Patients | GET | `/api/v1/patients` |
| View Patient by ID | GET | `/api/v1/patients/{patientId}` |
| Update Patient | PUT | `/api/v1/patients/{patientId}` |
| Delete Patient | DELETE | `/api/v1/patients/{patientId}` |
| Admission Date Report | GET | `/api/v1/patients/reports/admissions?start=2026-01-01&end=2026-12-31` |
| Ailment Report | GET | `/api/v1/patients/reports/ailment?ailment=Fever` |
| Doctor Report | GET | `/api/v1/patients/reports/doctor?doctor=Dr.%20Sharma` |
| Doctor Summary | GET | `/api/v1/patients/reports/summary` |

### Sample JSON Request

```json
{
    "patientName": "Ramesh Kumar",
    "age": 35,
    "gender": "Male",
    "admissionDate": "2026-12-09",
    "ailment": "Fever",
    "assignedDoctor": "Dr. Sharma"
}
```

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 OK | Request completed successfully |
| 201 Created | Patient record created successfully |
| 204 No Content | Patient record deleted without response content |
| 400 Bad Request | Invalid input or validation failure |
| 404 Not Found | Patient record not found |
| 500 Internal Server Error | Unexpected server error |

## 10. Configure MySQL Database

Open MySQL Workbench and execute the following SQL commands:

```sql
CREATE DATABASE IF NOT EXISTS hospital_db;

USE hospital_db;
```

Open the configuration file:

```text
src/main/resources/application.properties
```

Configure the database connection:

```properties
spring.application.name=hospital-management-system

# Server Configuration
server.port=${PORT:8080}

# MySQL Database Configuration
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/hospital_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC}

spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD}

# Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.hibernate.naming.physical-strategy=org.hibernate.boot.model.naming.PhysicalNamingStrategyStandardImpl
spring.jpa.open-in-view=false
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

Set the `DB_PASSWORD` environment variable with the MySQL password before starting the application.

Hibernate automatically creates or updates the database tables according to the entity configuration.

Database credentials are managed using environment variables to avoid exposing sensitive information in the GitHub repository.

## 11. Clone the Repository

```bash
git clone https://github.com/Koushik-U-S/HOSPITAL_MANAGEMENT_SYSTEM.git
```

Navigate to the project directory:

```bash
cd HOSPITAL_MANAGEMENT_SYSTEM
```

## 12. Import Project into Eclipse

1. Open Eclipse IDE.
2. Select File → Import.
3. Select Maven → Existing Maven Projects.
4. Browse and select the project folder.
5. Click Finish.
6. Allow Maven to download the required dependencies.
7. Configure JDK 17 or a compatible JDK.
8. Configure the MySQL database.
9. Set database environment variables in the run configuration.

## 13. Run the Application Locally

### Using Eclipse IDE

1. Open `HospitalManagementApplication.java`.
2. Right-click the Java file.
3. Select Run As → Spring Boot App or Java Application.
4. Allow the Spring Boot server to start.

### Using PowerShell

If Maven is installed and configured, execute:

```powershell
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "YOUR_MYSQL_PASSWORD"

mvn spring-boot:run
```

### Build the Project

```bash
mvn clean package -DskipTests
```

After successfully starting the application, open:

```text
http://localhost:8080
```

### Application Pages

| Page | URL |
|---|---|
| Dashboard | `http://localhost:8080/index.html` |
| Patient Management | `http://localhost:8080/patients.html` |
| Patient Reports | `http://localhost:8080/reports.html` |
| Patients per Doctor | `http://localhost:8080/doctors.html` |

## 14. Test Using Postman

The REST APIs can be tested using Postman.

- POST – Create a new patient.
- GET – Retrieve patient information.
- PUT – Update patient details.
- DELETE – Delete patient records.
- GET – Generate admission date reports.
- GET – Generate ailment reports.
- GET – Generate doctor-wise reports.
- GET – Retrieve doctor-wise patient counts.

Use the appropriate API endpoints and JSON request bodies.

## 15. Project Folder Structure

```text
HOSPITAL_MANAGEMENT_SYSTEM/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/hospital/
│       │       ├── HospitalManagementApplication.java
│       │       │
│       │       ├── controller/
│       │       │   └── PatientController.java
│       │       │
│       │       ├── dto/
│       │       │   └── PatientDTO.java
│       │       │
│       │       ├── entity/
│       │       │   └── Patient.java
│       │       │
│       │       ├── exception/
│       │       │   ├── GlobalExceptionHandler.java
│       │       │   └── ResourceNotFoundException.java
│       │       │
│       │       ├── repository/
│       │       │   └── PatientRepository.java
│       │       │
│       │       └── service/
│       │           ├── PatientService.java
│       │           └── impl/
│       │               └── PatientServiceImpl.java
│       │
│       └── resources/
│           ├── application.properties
│           │
│           └── static/
│               ├── index.html
│               ├── patients.html
│               ├── reports.html
│               ├── doctors.html
│               │
│               ├── css/
│               │   └── style.css
│               │
│               └── js/
│                   ├── app.js
│                   ├── common.js
│                   ├── dashboard.js
│                   ├── patients.js
│                   ├── reports.js
│                   └── doctors.js
│
├── dashboard_hospital.webp
├── Patients.webp
├── Report_Hospital.webp
├── Patients_per_doctor.webp
├── pom.xml
└── README.md
```

## 16. Exception Handling

The application uses centralized exception handling to manage errors and provide meaningful responses.

### GlobalExceptionHandler

Handles application exceptions and input validation errors.

### ResourceNotFoundException

Handles requests for patient records that do not exist in the database.

Exception handling improves application reliability and provides appropriate error messages to users.

## 17. Common Errors and Solutions

| Error | Solution |
|---|---|
| Access denied for user root | Verify MySQL username and password |
| Communications link failure | Start the MySQL server |
| Unknown database | Create the hospital_db database |
| Port 8080 already in use | Stop the conflicting application or use port 8081 |
| Maven not recognized | Install Maven or use the Codespaces terminal |
| Maven dependency error | Update the Maven project |
| Java 25 compatibility error | Switch to Java 21 |
| Lombok getter or setter errors | Use a compatible JDK and enable annotation processing |
| Patient not found | Verify the patient ID |
| Frontend changes not visible | Refresh the browser using Ctrl + F5 |
| Public URL not accessible | Start Codespace and verify port visibility |

## 18. Future Enhancements

- Administrator login and authentication.
- Role-based access control.
- Doctor registration and management.
- Appointment booking.
- Hospital room management.
- Patient billing system.
- Pharmacy management.
- Medical history management.
- Export patient reports to PDF and Excel.
- Email and SMS notifications.
- Enhanced backend input validation.
- Permanent cloud hosting.

## 19. Live Project Link and Deployment

The Hospital Management System has been successfully deployed for demonstration using GitHub Codespaces with a Docker-based MySQL database.

### Deployment Details

| Configuration | Details |
|---|---|
| Hosting Platform | GitHub Codespaces |
| Backend Framework | Spring Boot 3.3.5 |
| Java Runtime | OpenJDK 21 |
| Database | MySQL 8.4 |
| Database Name | hospital_db |
| Database Container | Docker |
| Container Name | hospital-mysql |
| Application Server | Apache Tomcat |
| Application Port | 8081 |
| Database Port | 3306 |
| Protocol | HTTPS |
| Maven Build Status | BUILD SUCCESS |
| Deployment Status | Successfully Deployed for Demonstration |
| Hosting Type | Temporary Cloud Hosting |

### Access the Live Application

**[🌐 Launch Hospital Management System](https://obscure-spork-5vqvvqwvv4r5hvv4v-8081.app.github.dev/)**

### Source Code Repository

**[GitHub – Hospital Management System](https://github.com/Koushik-U-S/HOSPITAL_MANAGEMENT_SYSTEM)**

The application can be accessed from another computer, laptop or mobile device while the cloud server is running and the application port is public.

### Cloud Deployment Architecture

```text
         User / Web Browser
                  |
                  v
          Public HTTPS URL
                  |
                  v
           GitHub Codespaces
                  |
                  v
       Spring Boot Application
             (Port 8081)
                  |
                  v
        Docker MySQL Container
             (Port 3306)
                  |
                  v
              hospital_db
```

### Cloud Deployment Process

1. Upload the project source code to GitHub.
2. Configure database credentials using environment variables.
3. Create a GitHub Codespace.
4. Configure Java 21 to resolve Lombok compatibility issues.
5. Create a MySQL database using Docker.
6. Build the project using Maven.
7. Start the Spring Boot application on port 8081.
8. Make port 8081 public.
9. Generate and access the public HTTPS URL.

### Restart the Cloud Application

Open the existing Hospital Management System Codespace.

Verify the Java version:

```bash
java -version
```

If necessary, switch to the installed Java 21 version:

```bash
sdk use java 21.0.13.0+2-ms
```

Start the existing MySQL container:

```bash
docker start hospital-mysql
```

Configure database environment variables:

```bash
export DB_USERNAME=hospital_user

export DB_PASSWORD="$(docker exec hospital-mysql printenv MYSQL_PASSWORD)"

export DB_URL='jdbc:mysql://localhost:3306/hospital_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC'
```

Start the application:

```bash
PORT=8081 mvn spring-boot:run
```

Make port 8081 public using the Ports tab and access the existing public URL.

### Deployment Limitations

- GitHub Codespaces provides temporary cloud hosting.
- The application is available only while the Codespace and Spring Boot server are running.
- The application must be restarted after automatic shutdown.
- Only fictional patient records should be used for public academic demonstrations.
- MySQL port 3306 must remain private.
- Database passwords and access tokens must not be uploaded to GitHub.

## 20. Developer

**Koushik U S**

**Course:** B.Tech

**Department:** Computer Science and Engineering

**Project Type:** Java Full-Stack Mini Project

**GitHub Profile:** [Koushik-U-S](https://github.com/Koushik-U-S)

## 21. Conclusion

The Hospital Management System demonstrates full-stack web application development using Java, Spring Boot, MySQL and JavaScript.

The application provides an efficient solution for managing patient records, assigning doctors and generating hospital reports.

Real-time patient name validation, gender radio buttons and dropdown-based selection improve the accuracy and consistency of patient data entry.

The project demonstrates practical knowledge of REST API development, database integration, layered architecture, exception handling, frontend validation, Docker containerization and cloud deployment.

The application has also been successfully deployed using GitHub Codespaces, enabling remote access through a public HTTPS URL while the cloud server is running.

---

**Developed by Koushik U S | Hospital Management System | Academic Mini Project**
