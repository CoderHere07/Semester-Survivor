# 🎓 Semester Survivor

Semester Survivor is a high-stakes, turn-based RPG game that simulates the chaotic life of a university student. Battle through 8 grueling semesters, face legendary professors, manage your stress levels, and maintain your GPA to reach graduation!

## 🚀 Features

- **8 Epic Semesters**: Each semester features a unique professor with distinct personality traits and attack patterns.
- **Dynamic Combat System**:
  - **Attacks**: On-Time Submissions, Extra Credit, Smart Questions.
  - **Defense/Heal**: Detailed Note-taking, Power Naps.
- **Resource Management**: Balance your **Energy** and **Stress** levels. Running out of energy or hitting max stress ends your academic career!
- **GPA Tracking**: Your performance determines your final GPA. Aim for the Dean's List!
- **Real-Time Activity Log**: Powered by Socket.io to track player actions and game events in real-time.
- **Leaderboard**: Compete against other "survivors" for the top spot.

## 🛠️ Tech Stack

### Frontend
- **React 19** with **Vite**
- **Redux Toolkit** (State Management)
- **Bootstrap 5** & **React-Bootstrap** (UI/UX)
- **Socket.io-client** (Real-time events)
- **Sass** (Modular styling)

### Backend
- **Node.js** & **Express**
- **MongoDB** with **Mongoose** (Database)
- **Socket.io** (WebSockets)
- **JWT & Bcryptjs** (Authentication)
- **Dotenv** (Environment management)

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (Running locally or on Atlas)

### Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/semester-survivor.git
   cd semester-survivor
   ```

2. **Server Setup**:
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5001
   MONGO_URI=mongodb://localhost:27017/semester-survivor
   JWT_SECRET=your_secret_key
   ```
   Start the server:
   ```bash
   npm run dev
   ```

3. **Client Setup**:
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

4. **Access the game**:
   Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🎮 How to Play

1. **Login/Register**: Create your student profile.
2. **Dashboard**: Check your current stats and progress.
3. **Battle Arena**: Engage in combat with professors. Choose your actions wisely based on your energy and stress levels.
4. **Graduation**: Survive all 8 semesters to win!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.
