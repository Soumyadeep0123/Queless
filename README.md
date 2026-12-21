# QueueLess – Online Queue Management System

QueueLess is a web-based queue management system designed to reduce physical waiting lines in places such as hospitals, banks, government offices, and service centres.

The application allows users to register for a queue online, receive an automatically generated queue number, and get an assigned time slot. It also provides email confirmation to improve the overall queue management experience.

## Features

- **Online Queue Registration:** Users can join a queue without physically standing in line.
- **Automatic Queue Number Generation:** Generates queue numbers automatically when users register.
- **Time Slot Allocation:** Assigns time slots based on queue numbers.
- **Database Management:** Stores customer and queue information in MongoDB.
- **Email Notifications:** Sends queue confirmation details through email.
- **User-Friendly Interface:** Simple and easy-to-use registration and confirmation pages.
- **SMS Service Module:** Includes a Fast2SMS service implementation for future notification integration.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime environment |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | Database modelling |
| EJS | Dynamic frontend rendering |
| HTML5 | Page structure |
| CSS3 | Styling and layout |
| JavaScript | Application functionality |
| Nodemailer | Email notifications |
| Fast2SMS | SMS service module |

## Project Structure

```text
QueueLess/
│
├── app.js
├── package.json
│
├── model/
│   └── Queue.js
│
├── routes/
│   └── queueroutes.js
│
├── services/
│   ├── emailService.js
│   ├── smsService.js
│   └── queueservices.js
│
├── views/
│   ├── index.ejs
│   └── success.ejs
│
└── README.md
```

## How It Works

1. The user visits the QueueLess application.
2. The user enters their name, phone number, email address, and office type.
3. The registration form submits the information to the Express.js backend.
4. The backend generates a queue number.
5. An appropriate time slot is assigned based on the queue number.
6. Customer and queue information are stored in MongoDB.
7. An email confirmation is attempted using Nodemailer.
8. The user is redirected to a success page displaying their queue details.

## Queue Allocation Logic

QueueLess uses an automatic queue allocation mechanism.

- Queue numbers are generated sequentially.
- Every 20 queue numbers are grouped into one time slot.
- Each time slot is separated by 30 minutes.
- The initial scheduling time is 9:00 AM.

Example:

| Queue Number | Assigned Time |
|---|---|
| 1–20 | 09:00 AM |
| 21–40 | 09:30 AM |
| 41–60 | 10:00 AM |
| 61–80 | 10:30 AM |

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd QueueLess
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string

EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password
```

Use your own credentials. Never upload your `.env` file to GitHub.

### 5. Start the Application

Use the start script defined in your `package.json`.

```bash
npm start
```

Open your browser and visit:

```text
http://localhost:5000
```

## Future Improvements

- Admin dashboard for queue management.
- Real-time queue status tracking.
- Separate queues for different service centres.
- Secure admin authentication.
- QR-code-based queue tickets.
- Live queue updates using Socket.IO.
- Improved waiting-time estimation.
- Complete SMS notification integration.
- Customer feedback and analytics.

## Learning Outcomes

Through this project, I gained practical experience in:

- Backend development using Node.js and Express.js.
- Database integration using MongoDB and Mongoose.
- Building and handling backend API routes.
- Implementing automated queue allocation logic.
- Integrating email notification services.
- Developing dynamic web pages using EJS.
- Understanding full-stack web application architecture.

## Author

**Soumyadeep Garai**

B.Tech – Computer Science and Engineering (AI & ML)

GitHub: Add your GitHub profile URL

LinkedIn: Add your LinkedIn profile URL

---

⭐ If you find this project interesting, consider giving it a star!
