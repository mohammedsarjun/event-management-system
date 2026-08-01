# Event Management System

A timezone-aware event management platform that allows administrators to create and manage events for multiple participants, automatically displaying event times in each participant's selected timezone while maintaining a complete modification history.

---

## Stack at a Glance

| Layer            | Choice                              |
| ---------------- | ----------------------------------- |
| Frontend         | React.js, Redux Toolkit, Axios, CSS |
| Backend          | Node.js, Express.js                 |
| Database         | MongoDB + Mongoose                  |
| State Management | Redux Toolkit                       |
| Date & Time      | Luxon                               |
| Unit Testing     | Mocha + Chai                        |

---

# Features

- Create events with multiple participants
- Assign participants to events
- Timezone-aware scheduling
- Automatic timezone conversion for every participant
- Edit existing events
- Track complete event modification history
- View event activity logs
- Responsive user interface
- RESTful API architecture

---

# Getting Started

## Prerequisites

| Requirement | Version                         |
| ----------- | ------------------------------- |
| Node.js     | 20.x or later                   |
| MongoDB     | Local instance or MongoDB Atlas |
| npm         | 10.x or later                   |

---

## Installation

```bash
git clone https://github.com/mohammedsarjun/event-management-system.git

cd event-management-system

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

---

## Environment Variables

Before running the project:

- Create a `.env` file in the `backend` directory using the provided `.env.example` file.
- Create a `.env.local` file in the `frontend` directory using the provided `.env.example` file.

---

# Core Workflow

1. Administrator creates an event.
2. Multiple participants are assigned.
3. Event time is stored in UTC.
4. Participants view the event converted to their selected timezone.
5. Administrator can update the event details.
6. Every modification is recorded in an event log for auditing.


---

# Key Highlights

- 🌍 Timezone-aware event scheduling
- 👥 Multi-participant event assignment
- ✏️ Event editing support
- 📝 Complete modification history
- ⚡ Redux-powered state management
- 📦 RESTful backend architecture
- 🎯 Clean and scalable project structure

---

# License

This project is licensed under the MIT License.
