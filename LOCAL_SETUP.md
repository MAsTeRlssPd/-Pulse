# 🛠 SevaPulse Local Setup Guide

The SevaPulse platform requires a robust environment to handle AI-driven civic engagement and geospatial data.

## 🐳 Option 1: Docker Desktop (Recommended)

This is the easiest way to run the entire stack. Everything is pre-configured.

1.  **Download & Install**: [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/).
2.  **Start Docker**: Ensure the Docker Engine is running.
3.  **Run the App**:
    ```bash
    npm run dev
    ```
    *(This runs `docker-compose up --build`)*

---

## 💻 Option 2: Native Setup (Manual)

Use this if you prefer to run services directly on your Windows OS.

### 1. Install Databases
- **PostgreSQL**: Download from [postgresql.org](https://www.postgresql.org/download/windows/).
  - *Note: You MUST install the **PostGIS** extension during or after setup.*
- **Redis**: Download "Redis for Windows" from [GitHub (tporadowski)](https://github.com/tporadowski/redis/releases).

### 2. Backend Setup
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 🔧 Environment Variables

Configuration is handled through `.env` files. Ensure you have the following keys (do not share these!):

- `CLAUDE_API_KEY`: For AI classification.
- `TWILIO_ACCOUNT_SID`: For automated escalation.
- `DATABASE_URL`: Connection string for PostgreSQL.

*(Note: Never commit `.env` files to GitHub. They are ignored by `.gitignore` in this project.)*
