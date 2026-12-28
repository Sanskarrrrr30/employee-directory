# Employee Directory

A small full-stack app to view, search, add and edit employee records. Built with React, Node.js, Express and MongoDB as a practice project.

![Employee Directory with the add form, search box and employee cards](docs/screenshot.png)

## What it does

- Shows every employee as a card
- Searches by name or department as you type
- Adds a new employee, or edits an existing one
- Shows a clear message when something goes wrong, such as the server being off

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.19 or newer and [MongoDB](https://www.mongodb.com/try/download/community) running on your computer (or a free MongoDB Atlas database).

**1. Get the code**

```bash
git clone https://github.com/Sanskarrrrr30/employee-directory.git
cd employee-directory
```

**2. Start the backend**

```bash
cd backend
npm install
cp .env.example .env
npm start
```

If you use Atlas, put your own address in `.env` as `MONGO_URI`. The backend runs on http://localhost:5000. On a Mac, AirPlay may already use port 5000; change `PORT` in `.env` and set `REACT_APP_API_URL` for the frontend.

**3. Start the frontend** in a second terminal, from the project folder

```bash
cd frontend
npm install
npm start
```

Open http://localhost:3000.

## API

| Method | Address | What it does |
| --- | --- | --- |
| GET | `/api/employees` | List all employees |
| POST | `/api/employees` | Add an employee (`name`, `role`, `department`) |
| PUT | `/api/employees/:id` | Update an employee |

Missing fields or a wrong id return `400`, and an unknown employee returns `404`.

## Folders

```
backend/
  config/        database connection
  controllers/   what each API address does
  models/        the employee record
  routes/        API addresses
  server.js      starts the server and handles errors
frontend/src/
  components/    search box, form, cards and list
  pages/         the home page
  services/      calls to the API
```

## Limits

There is no login and no delete button, so run it only on your own computer.
