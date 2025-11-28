```markdown
# 📱 Safe Chat App

A secure and modern chat application built with Flutter & Node.js, featuring real-time messaging and Google authentication.

![Flutter](https://img.shields.io/badge/Flutter-3.19-blue?logo=flutter)
![Dart](https://img.shields.io/badge/Dart-3.2-blue?logo=dart)
![Node.js](https://img.shields.io/badge/Node.js-20+-green?logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue?logo=postgresql)

## ✨ Features

- 🔐 **Secure Google Authentication**
- 💬 **Real-time Messaging**
- ✏️ **Edit & Delete Messages**
- 🎨 **Modern Material Design 3**
- 🌙 **Dark/Light Theme Support**
- 📱 **Responsive Design**
- 🔄 **Live Message Updates**

## 🏗️ Architecture

```mermaid
sequenceDiagram
    participant User as 📱 Flutter App
    participant Server as ⚙️ Node.js API
    participant DB as 🗄️ PostgreSQL
    participant Socket as 🔌 Socket.io
    participant Google as 🌐 Google Auth

    Note over User, Google: Authentication Process
    User->>Google: 1. Request Sign-In
    Google-->>User: 2. Return ID Token
    User->>Server: 3. Send ID Token (POST /login)
    Server->>Google: 4. Verify Token Integrity
    Google-->>Server: 5. Token Valid
    Server->>DB: 6. Find or Create User
    Server-->>User: 7. Return App JWT Token

    Note over User, Socket: Real-time Chat Process
    User->>Socket: 8. Connect (with JWT)
    User->>Server: 9. Send Message (POST /api/messages)
    Server->>DB: 10. Save Message
    DB-->>Server: 11. Saved Successfully
    Server->>Socket: 12. Broadcast 'new_message' event
    Socket-->>User: 13. Receive Message & Update UI
```

## 🗄️ Database Schema

```mermaid
erDiagram
    USERS ||--o{ MESSAGES : "writes"

    USERS {
        uuid id PK
        string google_id UK
        string email
        string name
        string avatar
        timestamp created_at
    }

    MESSAGES {
        uuid id PK
        text content
        uuid user_id FK
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at "Soft Delete"
    }
```

## 🚀 Getting Started

### Prerequisites

- Flutter SDK 3.19+
- Dart 3.2+
- Node.js 20+
- PostgreSQL 15+

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Amran-Algaafari/safe-chat-app.git
cd safe-chat-app
```

2. **Frontend Setup (Flutter)**
```bash
cd frontend
flutter pub get
flutter run
```

3. **Backend Setup (Node.js)**
```bash
cd backend
npm install
cp .env.example .env
# Configure your environment variables
npm start
```

### Environment Variables

**Frontend (.env)**
```env
GOOGLE_CLIENT_ID=your_google_client_id
API_BASE_URL=http://localhost:3000
```

**Backend (.env)**
```env
DATABASE_URL=postgresql://user:password@localhost:5432/safe_chat
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

## 📸 Screenshots

| Login Screen | Chat Interface | Message Actions |
| :---: | :---: | :---: |
| <img src="screenshots/login_screen.png" width="200"> | <img src="screenshots/chat_screen.png" width="200"> | <img src="screenshots/action_menu.png" width="200"> |

## 🎨 UI Features

- **Material Design 3** components
- **Custom color scheme** with brand identity
- **Responsive layout** for all screen sizes
- **Smooth animations** and transitions
- **Accessibility** support

## 🧪 Testing

We maintain high code quality with comprehensive testing:

- **> 80% Test Coverage**
- **Unit Tests** for business logic
- **Widget Tests** for UI components
- **Integration Tests** for critical flows

![Test Coverage](screenshots/test_coverage.png)

## 📁 Project Structure

```
safe-chat-app/
├── frontend/                 # Flutter Application
│   ├── lib/
│   │   ├── models/          # Data models
│   │   ├── providers/       # State management
│   │   ├── screens/         # App screens
│   │   ├── theme/           # App theme & colors
│   │   └── widgets/         # Reusable widgets
│   ├── assets/
│   │   └── logo.png         # App logo
│   └── pubspec.yaml
├── backend/                  # Node.js Server
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   └── middleware/      # Custom middleware
│   └── package.json
└── README.md
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Amran Al-gaafari**
- GitHub: [@amran29](https://github.com/amran29)

## 🙏 Acknowledgments

- Flutter team for the amazing framework
- Google for authentication services
- Material Design for UI components

---

⭐ Star this repo if you found it helpful!
```