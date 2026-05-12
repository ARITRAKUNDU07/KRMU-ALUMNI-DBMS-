# KRMU Alumni Platform

Welcome to the **KRMU Alumni Platform**, a comprehensive web application designed to connect alumni, manage events, share news, and foster professional networking through job listings and a centralized directory.

## 🚀 Features

The platform offers a suite of features tailored for an engaged alumni community:

- **Dashboard**: A central hub providing an overview of recent activities, upcoming events, and quick actions.
- **Alumni Directory**: A searchable database of alumni profiles to facilitate networking and connections.
- **Jobs Portal**: A dedicated space to post and find career opportunities within the alumni network.
- **Events Management**: Keep track of upcoming reunions, webinars, and other university events.
- **News & Announcements**: Stay updated with the latest university news and alumni achievements.
- **Notifications**: Real-time alerts for new messages, connection requests, and event updates.
- **Authentication**: Secure login system integrated with Firebase.

## 🛠️ Tech Stack

This project is built using modern web technologies to ensure a fast, responsive, and maintainable application:

- **Frontend Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Backend/Database**: [Firebase](https://firebase.google.com/) (Authentication, Firestore, Realtime Database)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS (with modern, responsive design principles)

## 📁 Project Structure

```
├── backend/                  # Backend services and configurations
├── dist/                     # Production build output
├── functions/                # Firebase Cloud Functions
├── public/                   # Static assets
├── src/                      # React source code
│   ├── assets/               # Images and icons
│   ├── components/           # Reusable UI components (Layout, etc.)
│   ├── data/                 # Mock data and constants
│   ├── pages/                # Page components (Dashboard, Directory, Events, Jobs, etc.)
│   ├── App.jsx               # Main application routing
│   ├── main.jsx              # React entry point
│   ├── index.css             # Global styles
│   └── firebaseConfig.js     # Firebase client configuration
├── .firebaserc               # Firebase project aliases
├── firebase.json             # Firebase deployment configuration
├── package.json              # Project dependencies and scripts
└── vite.config.js            # Vite configuration
```

## ⚙️ Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd "new alumni"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Firebase Environment Variables**:
   Ensure your `firebaseConfig.js` is correctly populated with your Firebase project credentials. You may need to create a `.env` file based on your setup.

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to `http://localhost:5173` to view the application.

## 📜 Scripts

- `npm run dev` - Starts the Vite development server.
- `npm run build` - Builds the app for production to the `dist` folder.
- `npm run preview` - Locally preview the production build.
- `npm run lint` - Runs ESLint to find and fix problems in your code.

## 🚀 Deployment

The project is configured for deployment using Firebase Hosting.
To deploy, ensure you have the Firebase CLI installed and authenticated, then run:

```bash
firebase deploy
```

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
