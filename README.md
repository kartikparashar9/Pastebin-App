# Pastebin - Text Sharing Application

A simple and responsive Pastebin-like application that allows users to store and share text using unique URLs. Users can optionally configure expiration time and maximum view limits for their pastes.

## Features

- Create and share text pastes using unique URLs.
- Optional time-based expiration (TTL).
- Optional maximum view limits.
- Automatic paste expiration.
- View counter for each paste.
- Copy paste content and shareable links.
- Responsive user interface.
- Input validation and centralized error handling.
- REST API architecture.

## Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
- React Hot Toast

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Zod
- Helmet
- Express Rate Limit

## Project Structure

```text
pastebin-app/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       ├── validators/
│       ├── app.js
│       └── server.js
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or local MongoDB

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd pastebin-app
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint          | Description      |
| ------ | ----------------- | ---------------- |
| GET    | `/api/health`     | Check API health |
| POST   | `/api/pastes`     | Create a paste   |
| GET    | `/api/pastes/:id` | Retrieve a paste |

### Create Paste

**POST** `/api/pastes`

Request body:

```json
{
  "content": "Hello Pastebin!",
  "ttl": 3600,
  "maxViews": 5
}
```

`ttl` and `maxViews` are optional.

### Retrieve Paste

**GET** `/api/pastes/:id`

Returns paste content, view count, maximum views, expiration date, and creation date.

## Expiration and View Limits

- A paste without TTL does not expire based on time.
- A paste with TTL expires after the configured number of seconds.
- A paste without a maximum view limit can be viewed without a configured count limit.
- A paste with a maximum view limit becomes unavailable once that limit is reached.
- Expiration and view-limit checks are enforced by the backend.

## Error Handling

The API uses consistent JSON error responses with appropriate HTTP status codes, including:

- `400` - Invalid input
- `404` - Paste not found
- `410` - Paste expired or view limit exceeded
- `500` - Internal server error

## License

This project was developed as part of a technical assignment.
