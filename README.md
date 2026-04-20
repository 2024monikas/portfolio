# Monika S — Full-Stack Portfolio

A full-stack personal portfolio built with **HTML/CSS/JS** (frontend), **Node.js + Express** (backend), and **MongoDB** (database). Deployable on Vercel.

---

## Project Structure

```
portfolio/
├── backend/
│   ├── models/
│   │   ├── Project.js        # MongoDB Project schema
│   │   └── Contact.js        # MongoDB Contact/message schema
│   ├── routes/
│   │   ├── projects.js       # GET/POST/PUT/DELETE /api/projects
│   │   └── contact.js        # POST /api/contact
│   ├── server.js             # Express entry point
│   ├── seed.js               # Pre-populate DB with your projects
│   ├── .env.example          # Copy to .env and fill in values
│   └── package.json
├── frontend/
│   └── public/
│       ├── index.html        # Main portfolio page
│       ├── css/style.css     # All styles
│       └── js/main.js        # API calls + interactivity
├── vercel.json               # Vercel routing config
├── package.json              # Root package for Vercel
└── README.md
```

---

## Local Setup

### 1. Clone / download this project

### 2. Set up MongoDB Atlas (free)
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) → Create free account
2. Create a cluster → Click **Connect** → Copy the connection string
3. It looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/`

### 3. Configure environment variables
```bash
cd backend
cp .env.example .env
```
Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

### 4. Install dependencies & run
```bash
# From the root portfolio/ folder
npm install

# Seed the database with your projects
cd backend
node seed.js

# Start the server
node server.js
```

Open [http://localhost:5000](http://localhost:5000) — your portfolio is live!

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/:id` | Get one project |
| POST | `/api/projects` | Add a new project |
| PUT | `/api/projects/:id` | Update a project |
| DELETE | `/api/projects/:id` | Delete a project |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contact` | Get all messages |
| GET | `/api/health` | Health check |

---

## Deploy to Vercel

### Step 1 — Push to GitHub
1. Create a new repo on [github.com](https://github.com)
2. In your project folder:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) → Sign in with GitHub
2. Click **New Project** → Import your GitHub repo
3. In **Environment Variables**, add:
   - `MONGO_URI` = your MongoDB Atlas connection string
4. Click **Deploy** — done! 🎉

Your portfolio will be live at `https://your-project.vercel.app`

---

## Add a New Project (via API)

```bash
curl -X POST https://your-project.vercel.app/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Project",
    "category": "Web App",
    "description": "Description here",
    "techStack": ["React", "Node.js"],
    "githubLink": "https://github.com/...",
    "liveLink": "https://...",
    "featured": true,
    "order": 5
  }'
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB (via Mongoose) |
| Hosting | Vercel |
