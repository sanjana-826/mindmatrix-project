# 🧠 MindMatrix — Student Productivity Platform

A complete full-stack web application where students can Study (Quiz, Debug, DSA) and Relax (Chat) — all in one place.

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | HTML, CSS, JavaScript (no frameworks) |
| **Backend** | Java Spring Boot 3.2.5 |
| **Database** | H2 (embedded — no separate install needed) |
| **Build Tool** | Maven |

---

## 📁 Project Structure

```
mindmatrix/
├── frontend/          ← Open these HTML files in browser
│   ├── index.html     (Login/Signup)
│   ├── dashboard.html (4 module cards)
│   ├── quiz.html      (Quiz Arena)
│   ├── debug.html     (Debug Lab)
│   ├── dsa.html       (DSA Practice)
│   ├── chat.html      (Student Lounge)
│   ├── css/style.css
│   └── js/ (8 files)
│
├── backend/           ← Spring Boot API server
│   ├── pom.xml
│   └── src/main/java/com/mindmatrix/
│       ├── MindMatrixApplication.java
│       ├── config/    (CORS)
│       ├── model/     (5 JPA entities)
│       ├── repository/ (5 interfaces)
│       ├── service/   (5 services)
│       ├── controller/ (5 REST controllers)
│       └── seed/      (DataSeeder — auto-populates DB)
│
└── README.md
```

---

## 🚀 STEP-BY-STEP SETUP GUIDE

### Step 1: Install Java 17

1. Go to: https://adoptium.net/
2. Download **Temurin 17 LTS** for Windows (x64, .msi installer)
3. Run the installer → click **Next** through everything
4. **IMPORTANT**: Check the box that says **"Set JAVA_HOME variable"**
5. Click Install → Finish

**Verify it worked:**
Open a NEW PowerShell/Command Prompt and type:
```
java -version
```
You should see something like: `openjdk version "17.0.x"`

### Step 2: Install Maven

1. Go to: https://maven.apache.org/download.cgi
2. Download the **Binary zip archive** (apache-maven-3.9.x-bin.zip)
3. Extract it to `C:\maven` (so you have `C:\maven\bin\mvn.cmd`)
4. **Add Maven to PATH:**
   - Press `Win + S` → Search "Environment Variables"
   - Click "Edit the system environment variables"
   - Click "Environment Variables" button
   - Under "System variables", find **Path** → Click Edit
   - Click **New** → Add: `C:\maven\bin`
   - Click OK on all dialogs

**Verify it worked:**
Open a NEW PowerShell/Command Prompt and type:
```
mvn -version
```
You should see Maven version info.

### Step 3: Start the Backend

Open PowerShell/Command Prompt and navigate to the backend folder:

```powershell
cd C:\Users\admin\Desktop\mindmatrix\backend
```

Run the Spring Boot application:

```powershell
mvn spring-boot:run
```

**First time will take 2-5 minutes** (it downloads dependencies).

When you see this output, the backend is ready:
```
============================================
  MindMatrix Backend is RUNNING!
  API:        http://localhost:8080/api
  H2 Console: http://localhost:8080/h2-console
============================================
```

**⚠️ Keep this terminal OPEN while using the app!**

### Step 4: Open the Frontend

1. Open File Explorer
2. Navigate to: `C:\Users\admin\Desktop\mindmatrix\frontend\`
3. Double-click **index.html** (it opens in your browser)
4. You'll see the login page

### Step 5: Use the App

1. **Register**: Click "Sign Up" → Enter name, email, password → Create Account
2. **Dashboard**: You'll see 4 cards — click any to start
3. **Quiz Arena**: Answer questions, see score
4. **Debug Lab**: Read buggy code, click "Reveal Answer"
5. **DSA Practice**: Solve problems, type output, click "Run & Check"
6. **Student Lounge**: Chat in real-time!

---

## 🗄️ View Your Database

While the backend is running:
1. Open browser: http://localhost:8080/h2-console
2. Enter these settings:
   - **JDBC URL**: `jdbc:h2:file:./mindmatrix-db`
   - **User Name**: `sa`
   - **Password**: (leave empty)
3. Click **Connect**
4. You can browse all tables: USERS, QUIZ_QUESTIONS, DEBUG_PROBLEMS, DSA_PROBLEMS, MESSAGES

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/quiz/questions` | Get all quiz questions |
| POST | `/api/quiz/check` | Check quiz answer |
| GET | `/api/debug/problems` | Get all debug problems |
| GET | `/api/dsa/problems` | Get all DSA problems |
| POST | `/api/dsa/evaluate` | Evaluate DSA answer |
| GET | `/api/chat/messages` | Get chat messages |
| POST | `/api/chat/messages` | Send chat message |

---

## ❓ Troubleshooting

| Problem | Solution |
|---------|----------|
| `java` not recognized | Reinstall Java 17 with JAVA_HOME checked. Open a NEW terminal. |
| `mvn` not recognized | Add Maven's `bin` folder to your system PATH. Open a NEW terminal. |
| Frontend says "Failed to connect" | Make sure the backend terminal is running and shows "RUNNING!" |
| CORS errors in console | The backend already has CORS configured. Make sure you're on port 8080. |
| Chat messages not showing | Make sure you registered and logged in first. |
| H2 console won't connect | Use JDBC URL: `jdbc:h2:file:./mindmatrix-db` (not `mem`) |

---

## 📝 Sample Data (Auto-Seeded)

The database is automatically populated on first run:
- **10 Quiz Questions** (Java, SQL, CS fundamentals)
- **5 Debug Problems** (ArrayIndexOutOfBounds, NullPointer, InfiniteLoop, etc.)
- **5 DSA Problems** (Reverse Array, Max Element, Palindrome, Two Sum, FizzBuzz)

---

Built with ❤️ for students, by MindMatrix.
