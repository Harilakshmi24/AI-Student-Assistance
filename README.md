# AI Student Assistance

## 📌 Project Overview

AI Student Assistance is a full-stack web application designed to help
students manage their academic activities through a centralized platform.

## 🚀 Features

- 📝 Notes Management
- 🗂️ Flashcard Management
- 📅 Study Planner
- 🧠 Quiz and Score Tracking
- 📊 Dashboard and Progress Tracking
- 🔐 Premium Account Interface
- 💾 Persistent data storage using MySQL

## 🛠️ Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs

### Database
- MySQL

## 🏗️ System Architecture

Frontend → REST API → Spring Boot → JPA/Hibernate → MySQL

## 📂 Project Structure

AI-Student-Assistance/
├── Frontend/
├── Backend/
├── database/
├── docs/
├── .gitignore
└── README.md

## ⚙️ How to Run

### Backend

1. Open the Spring Boot project in Eclipse.
2. Configure MySQL.
3. Set the `DB_PASSWORD` environment variable.
4. Run `AiStudentAssistanceApplication`.
5. Backend runs on:

http://localhost:8080

### Frontend

Open `Frontend/index.html` using a local web server.

## 🔌 API Endpoints

| Module | Endpoint |
|---|---|
| Notes | `/api/notes` |
| Flashcards | `/api/flashcards` |
| Planner | `/api/planner` |
| Quiz Scores | `/api/quiz-scores` |

## 💾 Database

Database name:

`ai_student_assistance`

The application uses MySQL for persistent storage.

## 📸 Screenshots

Add application screenshots here.

## 🔮 Future Enhancements

- Student-created subjects
- AI-powered study recommendations
- Personalized learning analytics
- User authentication
- Cloud deployment

## 👩‍💻 Author

Your Name

## 📄 License

This project is developed for educational and portfolio purposes.