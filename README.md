# 🚀 CodeForge – AI-Powered Code Debugging Platform

CodeForge is a full-stack web application designed to help developers identify and understand errors in their source code. Users can write or paste code into an online code editor, select the programming language, and submit it for analysis. The backend executes and analyzes the submitted code and provides meaningful debugging feedback, helping users understand what went wrong and how they can improve their code.

Unlike a traditional online compiler that mainly focuses on compiling and displaying the output, **CodeForge focuses on debugging and explaining errors**, making it useful for students and developers who are learning programming.

---

## ✨ Key Features

* 🧑‍💻 Online code editor using Monaco Editor
* 🔍 Code error detection and debugging
* 🤖 AI-powered debugging assistance
* ⚡ Real-time communication between frontend and backend
* 🌐 REST API-based architecture
* 🛠️ Supports multiple programming languages
* 📋 Displays compilation and execution errors
* 💡 Provides understandable debugging suggestions
* 🎨 Clean and responsive user interface

### Supported Languages

* ☕ Java
* 🐍 Python
* ⚙️ C
* 🔧 C++
* 🟨 JavaScript

---

## 🔄 How CodeForge Works

The application follows a simple **Frontend → Backend → Code Execution/AI Analysis → Response** flow.

1. The user opens CodeForge and writes or pastes their program into the online editor.
2. The user selects the programming language.
3. The frontend sends the code and selected language to the backend through a REST API.
4. The Java Spring Boot backend receives the request and processes the submitted code.
5. The code is compiled and executed in a temporary environment where applicable.
6. Compilation errors, runtime errors, or program output are captured.
7. The debugging service analyzes the result and prepares useful feedback.
8. AI assistance can further explain the error and provide debugging guidance.
9. The backend sends the debugging response back to the React frontend.
10. The user can view the error, output, and debugging explanation directly in CodeForge.

---

## 🆚 CodeForge vs Traditional Online Compilers

Traditional online compilers mainly provide **code compilation and program output**. If an error occurs, they generally display the compiler's error message and leave the user to understand it.

**CodeForge goes a step further by focusing on debugging.** It analyzes the submitted code and error information and presents the problem in a more understandable way. With AI-assisted analysis, CodeForge can also help explain why an error occurred and guide the user toward fixing it.

---

# 🖥️ Frontend

The frontend is responsible for the user interface, code editor, language selection, sending requests to the backend, and displaying debugging results.

### Technologies Used

* **React.js** – Building the user interface
* **React Router DOM** – Page navigation and routing
* **Monaco Editor** – Online code editor
* **React Icons** – Icons used throughout the application
* **Vite** – Frontend development and build tool
* **JavaScript** – Application logic

---

# ⚙️ Backend

The backend is developed using **Java and Spring Boot**. It acts as the main processing layer between the frontend, code execution system, and AI service.

### Technologies Used

* **Java**
* **Spring Boot**
* **Maven**
* **REST APIs**
* **Java Process / Runtime execution**
* **Groq API**
* **JSON**

### Backend Responsibilities

The backend:

* Receives source code from the frontend
* Identifies the selected programming language
* Creates temporary files for code execution
* Compiles supported compiled languages
* Executes the submitted program
* Captures compilation errors
* Captures runtime errors
* Captures program output
* Sends the result back to the frontend
* Uses AI analysis to provide additional debugging explanations

---

# 🤖 AI Integration – Groq API

CodeForge uses the **Groq API** to provide AI-assisted code debugging and error explanation.

When a user submits code, the backend processes the code and its error information. The relevant details are then sent to the Groq API, where an AI model analyzes the problem and generates a human-readable debugging explanation.

The AI-assisted response can help users understand:

* 🔍 What caused the error
* 📍 Where the problem occurred
* 💡 Why the code is behaving incorrectly
* 🛠️ How the issue can be fixed
* 📖 How the corrected approach works

The **Groq API key is stored in the backend configuration** and should never be exposed in the frontend or committed to a public GitHub repository.

---

# 🛠️ Installation & Setup

## 1. Clone the Repository

```bash
git clone https://github.com/your-username/CodeForge.git
```

Move into the project directory:

```bash
cd CodeForge
```

---

## 2. Frontend Setup

Open a terminal inside the frontend folder:

```bash
cd code-debugger-frontend
```

Install the required dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

---

## 3. Backend Setup

Open another terminal and move to the backend directory:

```bash
cd code-debugger-backend
```

Make sure **Java JDK** and **Maven** are installed.

Run the Spring Boot application using:

```bash
./mvnw spring-boot:run
```

The backend will start on the configured Spring Boot port, commonly:

```text
http://localhost:8080
```

You can also run the backend directly from **VS Code, IntelliJ IDEA, or Spring Tool Suite** by running the main Spring Boot application class.

---

## 🔌 Groq API Configuration

CodeForge requires a Groq API key to enable AI-powered debugging.

Create/configure your API key in the backend configuration:

```properties
groq.api.key=YOUR_GROQ_API_KEY
```

Replace `YOUR_GROQ_API_KEY` with your actual Groq API key.

> ⚠️ **Security:** Never upload your actual API key to GitHub. Use environment variables or another secure configuration method for production.

---

# ▶️ Running the Complete Project

You need to run both the frontend and backend.

### Terminal 1 – Backend

```bash
cd code-debugger-backend
./mvnw spring-boot:run
```

### Terminal 2 – Frontend

```bash
cd code-debugger-frontend
npm install
npm run dev
```

Then open the frontend URL shown by Vite, usually:

```text
http://localhost:5173
```

---

# 🧪 Example

Suppose the user submits:

```java
public class Main {
    public static void main(String[] args) {
        int a = 10;
        int b = 0;

        System.out.println(a / b);
    }
}
```

CodeForge executes the program and identifies the runtime problem.

Instead of simply showing an error, the debugging system can explain that the program is attempting to divide a number by zero and guide the user toward correcting the logic.

---

# 🎯 Project Objective

The main objective of CodeForge is to make programming errors easier to understand.

Instead of forcing beginners to search through complex compiler messages, CodeForge provides a centralized platform where users can:

**Write Code → Run Code → Detect Errors → Understand Errors → Debug**

This makes CodeForge particularly useful for programming students, beginners, and developers who want quick assistance while debugging their programs.

---

# 🔮 Future Enhancements

Possible future improvements include:

* 👤 User authentication and profiles
* 🧠 More advanced AI debugging
* 🐳 Container-based secure code execution
* 📊 Code quality analysis
* 🔎 Static code analysis
* 🧪 Automated test-case execution
* 🌍 Deployment as a cloud-based platform
* 📈 User performance and learning statistics

---

# 👩‍💻 Technologies at a Glance

| Category       | Technology              |
| -------------- | ----------------------- |
| Frontend       | React.js                |
| Routing        | React Router DOM        |
| Code Editor    | Monaco Editor           |
| Icons          | React Icons             |
| Build Tool     | Vite                    |
| Backend        | Java                    |
| Framework      | Spring Boot             |
| Build Tool     | Maven                   |
| Communication  | REST API                |
| Code Execution | Java Process/Runtime    |
| AI             | Groq API                |
| Data Format    | JSON                    |
| Development    | VS Code ,Intellij       |

---

# 📌 Project Status

**CodeForge is a full-stack academic/project implementation focused on code execution, error detection, and AI-assisted debugging.**

---
